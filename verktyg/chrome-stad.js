// chrome-stad.js – startar headless Chrome för verktygen och stänger den igen, också när verktyget avbryts eller får fel
// (Joachim 2026-12-09, KONVENTIONER.md: inga kvarlämnade processer).
//
// Varför: varje Chrome-profil lägger en atom "Chrome.<profilmapp>.Default" i Windows globala atomtabell (16 384 platser,
// töms bara vid omstart). Stängs Chrome med Browser.close tas atomen bort; dödas den (proc.kill()) blir den kvar. Med en
// ny slumpad profilmapp per körning fylldes tabellen, och då gick urklippet inte att skriva (0x80070008): Print Screen
// sparade bilden men lade den inte i urklippet (felsökt 2026-12-09). Därför:
//   - Chrome stängs med Browser.close och dödas bara om den inte avslutas själv inom tio sekunder;
//   - profilmappen heter <prefix><port>, så att ett verktyg som ändå får döda Chrome lämnar högst en atom per port;
//   - Ctrl+C (SIGINT/SIGTERM/SIGHUP) stänger alla verktygets Chrome innan processen avslutas, och vid exit dödas det
//     som ändå lever;
//   - en Chrome som blivit kvar från en tidigare körning med samma prefix, vars verktyg inte lever (verktyget dödades
//     utifrån, utan chans att städa), stängs när verktyget startar sin första Chrome.
//
//   const chromeStad = require('./chrome-stad');
//   const { proc, port, profil, stang } = await chromeStad.starta({ prefix: 'mitt-verktyg-', portBas: 9600,
//     portAntal: 90, flaggor: ['--headless=new', …], url: 'about:blank' });
//   …
//   await stang();   // i finally
//
// Urklippet rörs inte.
'use strict';
const { spawn, execFileSync } = require('child_process');
const http = require('http'), os = require('os'), path = require('path'), fs = require('fs');

const CHROME = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const vanta = ms => new Promise(r => setTimeout(r, ms));
const hamtaJson = u => new Promise((ok, fel) => {
  const q = http.get(u, r => { let d = ''; r.on('data', c => d += c); r.on('end', () => { try { ok(JSON.parse(d)); } catch (e) { fel(e); } }); });
  q.on('error', fel); q.setTimeout(3000, () => q.destroy(new Error('timeout')));
});
const lever = pid => { try { process.kill(pid, 0); return true; } catch (e) { return e.code === 'EPERM'; } };

// Browser.close via webbläsarens egen förbindelse (/json/version), oberoende av verktygets sidförbindelse
async function browserClose(port) {
  try {
    const v = await hamtaJson(`http://127.0.0.1:${port}/json/version`);
    const ws = new WebSocket(v.webSocketDebuggerUrl);
    await Promise.race([new Promise((ok, fel) => { ws.onopen = ok; ws.onerror = fel; }), vanta(3000)]);
    if (ws.readyState === 1) ws.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
    setTimeout(() => { try { ws.close(); } catch (e) { /* stängd */ } }, 500);
  } catch (e) { /* Chrome svarar inte – den dödas nedan */ }
}

const OPPNA = new Map();   // proc → stäng-funktion, för det som inte har stängts än

async function stangProc(proc, port) {
  const slut = () => proc.exitCode !== null || proc.signalCode !== null;
  const avslutad = ms => slut() ? Promise.resolve() : Promise.race([new Promise(r => proc.once('exit', r)), vanta(ms)]);
  if (!slut()) { await browserClose(port); await avslutad(10000); }
  if (!slut()) { try { proc.kill(); } catch (e) { /* redan borta */ } await avslutad(5000); }
}

// En Chrome med vår profil (<tmp>/<prefix>…) vars verktyg inte lever: stängs och dess profil tas bort.
const sopade = new Set();
async function sopa(prefix) {
  if (sopade.has(prefix)) return; sopade.add(prefix);
  let lista;
  try {
    lista = JSON.parse(execFileSync('powershell', ['-NoProfile', '-Command',
      "@(Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | Select-Object ProcessId, ParentProcessId, CommandLine) | ConvertTo-Json -Compress"],
      { encoding: 'utf8', timeout: 30000, windowsHide: true }) || '[]');
  } catch (e) { return; }
  if (!Array.isArray(lista)) lista = [lista];
  const tmp = path.join(os.tmpdir(), prefix).toLowerCase().replace(/\//g, '\\');
  for (const p of lista) {
    const cmd = p.CommandLine || '';
    if (/--type=/.test(cmd)) continue;                                   // bara huvudprocessen
    const m = /--user-data-dir="?([^"]+?)"?(?:\s|$)/.exec(cmd);
    if (!m || !m[1].toLowerCase().replace(/\//g, '\\').startsWith(tmp)) continue;
    if (lever(p.ParentProcessId)) continue;                              // verktyget lever: inte vår sak
    const port = (/--remote-debugging-port=(\d+)/.exec(cmd) || [])[1];
    if (port) await browserClose(port);
    for (let i = 0; i < 20 && lever(p.ProcessId); i++) await vanta(500);
    const dodad = lever(p.ProcessId);
    if (dodad) { try { execFileSync('taskkill', ['/PID', String(p.ProcessId), '/T', '/F'], { stdio: 'ignore' }); } catch (e) { /* borta */ } }
    await vanta(1000);   // barnprocesserna släpper profilen
    try { fs.rmSync(m[1], { recursive: true, force: true, maxRetries: 10, retryDelay: 300 }); } catch (e) { /* släpps senare */ }
    console.error(`chrome-stad: stängde en kvarlämnad Chrome (${path.basename(m[1])}, ${dodad ? 'dödad' : 'Browser.close'})`);
  }
}

async function starta({ prefix, portBas, portAntal, flaggor = ['--headless=new', '--disable-gpu', '--no-first-run'], url = 'about:blank', exe = CHROME, stdio = 'ignore' }) {
  await sopa(prefix);
  let port, profil;
  for (let i = 0; i < 20; i++) {
    port = portBas + Math.floor(Math.random() * portAntal); profil = path.join(os.tmpdir(), prefix + port);
    try { fs.rmSync(profil, { recursive: true, force: true }); fs.mkdirSync(profil); break; } catch (e) { profil = null; /* i bruk: en annan port */ }
  }
  if (!profil) throw new Error('chrome-stad: hittade ingen ledig profilmapp för ' + prefix);
  const proc = spawn(exe, [...flaggor, `--remote-debugging-port=${port}`, `--user-data-dir=${profil}`, url], { stdio });
  let stangd = null;
  const stang = () => stangd || (stangd = (async () => {
    await stangProc(proc, port);
    OPPNA.delete(proc);
    try { fs.rmSync(profil, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 }); } catch (e) { /* Windows släpper filen senare */ }
  })());
  OPPNA.set(proc, stang);
  proc.once('exit', () => { if (!stangd) OPPNA.delete(proc); });
  return { proc, port, profil, stang };
}

// Avbrott: stäng allt som är öppet (Browser.close), sedan avslutas processen. Vid exit: döda det som ändå lever.
let avbryter = false;
for (const sig of ['SIGINT', 'SIGTERM', 'SIGHUP']) {
  process.on(sig, async () => {
    if (avbryter) return; avbryter = true;
    await Promise.race([Promise.all([...OPPNA.values()].map(f => f().catch(() => {}))), vanta(20000)]);
    process.exit(130);
  });
}
process.on('exit', () => { for (const proc of OPPNA.keys()) { try { proc.kill(); } catch (e) { /* borta */ } } });

module.exports = { starta, sopa, CHROME };
