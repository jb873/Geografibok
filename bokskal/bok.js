/* Bokmotorn – ett delkapitels sida (hubben) och dess läsböcker. Fysik; pilot 2026-10-29, motorn fryst 2026-10-31.
 *
 * MOTORN ÄNDRAS INTE NÄR INNEHÅLL LÄGGS TILL. Ett delkapitel är en mapp med bara data (mall: Fysik/mall/delkapitel/):
 *
 *   index.html               mallen, ordagrant – laddar motorn och delkapitel.js
 *   delkapitel.js            Bok.delkapitel({...}): titel, nivåer och hjälpmedel
 *   innehall/<nivå>.js       Bok.niva('<nivå>', {avsnitt: [...]}): en självbärande bok per nivå
 *
 * En bok per text: med texter: [{id, titel}, …] i delkapitel.js är varje text (A, B …) en egen bok per nivå, i
 * innehall/<text>/<nivå>.js – samma Bok.niva(...) som ovan. Utan texter är texterna bokens numrerade avsnitt.
 *
 * Hubben är delkapitlets sida, byggd som plattformens avsnittssida (geografiboken): hero-banner, flikarna Föreläsning ·
 * Läs · Öva · Elevboken, och i Läs texterna (A, B …) och nivåerna (📗 Enkel · 📘 Standard · 📕 Fördjupning). Ett tryck
 * på en text öppnar boken där, på vald nivå, i helskärm. ✕ Stäng, Esc eller bakåt går tillbaka till hubben, och boken
 * minns läsplatsen. Boken läses och spelas inte: hela sidan visas direkt och eleven bläddrar själv.
 *
 * Texten flödar (2026-11-02): innehållet är en ström av block, och motorn bryter sidorna efter sidans mått (paginera).
 * Sidnumren beror på skärmen; läsplatsen är ett block och adressen pekar på en rubrik.
 *
 * Omslaget (2026-11-04), som i musikvideorna: med kapitel: '../kapitel.js' i delkapitel.js laddas kapitlets
 * Bok.kapitel({overrad, titel, illustration, upphov}), och varje bok får ett omslag före innehållsförteckningen
 * (sida 0, utanför brytningen; undertiteln är textens namn). Se omslaget nedan.
 *
 * Statusen härleds ur innehållet och skrivs aldrig för hand: en nivå utan avsnitt och ett hjälpmedel utan adress
 * syns, är märkta "kommer" och går inte att välja.
 *
 * Utbyggnad som inte är innehåll – görs i motorn, inte av den som skriver:
 *   Bok.blocktyp(namn, fn)   en ny sorts block, t.ex. en övning (fn(data, ctx) → element)
 *   Bok.figur(namn, fn)      en ny sorts figur (fn(data) → SVG-text eller {svg, beskrivning}), se figurer.js
 *   Bok.illustration(namn, fn)  ett kapitels omslagsmotiv (fn({hojd}) → SVG-text), se figurer.js
 *
 * Fungerar direkt från disken (file://), utan server. Se Fysik/README.md. */
(function () {
  'use strict';

  // Målskärmen är en Chromebook på 13–14 tum med 1366 × 768 (i webbläsaren ca 1366 × 633). Där är höjden det som
  // begränsar, så sidan får bli bredare än en vanlig boksida (upp till KVOT_MAX) när det finns plats i sidled.
  const KVOT = 0.8, KVOT_MIN = 0.72, KVOT_MAX = 0.92;   // sidans bredd / höjd: vanlig, smalast och bredast
  // Textstorleken. Uppmätt 2026-10-31 med Bok.matSidor i ?kontroll: den största text där alla sidor i Materia får plats
  // är 0,0329 × sidhöjden vid sidformatet 0,9 och följer (format / 0,9)^0,45 för smalare sidor (0,0292 vid 0,7).
  // 0,0322 ger 2 % marginal. Tätaste sidan styr: en tätare sida delas, textstorleken ändras inte för den.
  const TEXT_PER_HOJD = 0.0322, TEXT_BREDD_EXP = 0.45;
  const UPPSLAG_MIN_B = 760, UPPSLAG_MIN_H = 480, UPPSLAG_MIN_KVOT = 1.2;
  const MARGINAL = 88, PAD = 8;               // bredvid boken: pilarna och de tysta reglagen
  const MOBIL = '(max-width: 599px)';         // samma gräns som i bok.css
  // PILOT (Joachim 2026-12-04, bara Samhälles motorkopia): "Ladda ned PDF" – filerna i bokskal/pdf/, bredvid motorn
  const MOTOR_BAS = ((document.currentScript && document.currentScript.src) || '').replace(/[^/]*$/, '');
  // Kontrolläget mäter alltid målskärmen, oavsett vilken dator det körs på.
  const MALSKARMAR = [['Chromebook i fönstret', 1366, 633], ['Chromebook i helskärm', 1366, 768]];
  // Ett svep som börjar här bläddrar inte (fält och sådant som eleven drar i). Ett svep över en knapp bläddrar,
  // och klicket som följer på svepet tas bort.
  const INTERAKTIVT = 'input, textarea, select, [contenteditable], [data-ingen-svep]';
  // Plattformens nivåer och standardhjälpmedel. Delkapitlet kan lägga till en nivå och byta namn i data.
  // (Djupdykningar är ingen nivå: de är egna böcker på avsnittssidan, se djupdykningar.)
  const NIVAER = [{ id: 'enkel', namn: 'Enkel', ikon: '📗' }, { id: 'standard', namn: 'Standard', ikon: '📘' },
    { id: 'fordjupning', namn: 'Fördjupning', ikon: '📕' }];
  // Musikvideon (Joachims beslut 2026-11-11): plattformens nya hjälpmedel, i alla ämnen – en musikvideo per avsnitt.
  const HJALPMEDEL = [['forelasning', 'Föreläsning'], ['ova', 'Öva'], ['sjalvskattning', 'Självskattning'],
    ['begreppslista', 'Begreppslista'], ['elevbok', 'Elevbok']];
  // Delkapitelsidans flikar, som i plattformens andra böcker: [flik, namn, hjälpmedlet den visar]. Läs är boken.
  // Geografin har ingen flik för musikvideo (Fysik och Samhälle har det); inget annat skiljer i flikraden.
  const FLIKAR = [['forelasning', 'Föreläsning', 'forelasning'], ['laes', 'Läs', null], ['ova', 'Öva', 'ova'],
    ['elevboken', 'Elevboken', 'elevbok']];

  const blocktyper = {}, figurer = {}, illustrationer = {}, nivadata = {}, bocker = {}, problem = [];
  let kapitel = null;                          // kapitlets gemensamma data (kapitel.js): omslaget
  let info, textId = '', nivaId = null, sidor = [], nr = 1, uppslag = false, smal = false, oppen = false, kontroll = false;
  // aktuell: brytningen som visas (sidorna för bokens sidmått). plats: läsplatsen, ett block (post-id), 'innehall' eller
  // 'omslag'. nr: sidan som visas – 0 är omslaget.
  // flytt räknas upp när blockens element flyttas mellan sidor (en ny brytning), så att sidorna byggs om.
  let aktuell = null, plats = null, flytt = 0, typsnittKlara = false, provaRubrikSist = false, provaLangsam = false, provaRuta = null, provaExempelHelt = false, provaListaHel = false, provaVidare = false, provaTextlank = false;
  let tillbaka = null, vandning = 'blad', helskarm = true, reglage = 'alltid', vilaTimer = null;
  let fokusEfter = null, panelFran = null, senasteEsc = 0, bildNr = 0, bildFran = null;
  const ui = {};

  /* ---------- Hjälpfunktioner ---------- */

  function h(tag, attr, ...barn) {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attr || {})) {
      if (v == null || v === false) continue;
      if (k === 'html') e.innerHTML = v;
      else if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const b of barn.flat(Infinity)) {
      if (b != null && b !== false) e.append(b.nodeType ? b : document.createTextNode(String(b)));
    }
    return e;
  }

  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

  // Tal och enhet hålls ihop: mellanslaget mellan ett tal och en enhet efter det (10 N, 1 538 °C, 5 m/s) och
  // tusentalsmellanslaget (1 538) blir hårda (U+00A0) när texten ritas, så att raden aldrig bryts där. Källfilerna
  // skrivs med vanliga mellanslag.
  const ENHETER = ['km/h', 'm/s²', 'm/s', 'g/cm³', 'kg/m³', 'kg/dm³', 'kWh', 'cm³', 'dm³', 'm³', 'mm²', 'cm²', 'm²', '°C',
    'kPa', 'hPa', 'MPa', 'Pa', 'kHz', 'Hz', 'dB', 'kN', 'mN', 'N', 'kJ', 'MJ', 'J', 'kW', 'MW', 'W', 'kg', 'mg', 'g', 'ton',
    'km', 'dm', 'cm', 'mm', 'nm', 'm', 'min', 'ms', 'h', 's', 'dl', 'cl', 'ml', 'l', 'K', 'mA', 'A', 'kV', 'V', 'Ω', '%'];
  const TAL_ENHET = new RegExp(`(\\d) (?=(?:${ENHETER.join('|')})(?![\\p{L}\\p{N}]))`, 'gu');
  // …och ett intervall (80–90) bryts inte efter tankstrecket: ett ordskarvstecken (U+2060, syns inte) efter strecket
  // (2026-11-06, Joachims order: "80–" och "90" hamnade på var sin rad i III B Fördjupning)
  const bindTal = s => String(s == null ? '' : s).replace(/(\d) (?=\d{3}(?!\d))/g, '$1 ').replace(TAL_ENHET, '$1 ')
    .replace(/(\d)–(?=\d)/g, '$1–\u2060');

  // Rubriker, innehållsförteckningen, sidhuvudet och tabellhuvuden sätts i kapitäler (Marcellus SC, all-small-caps), och
  // där blev ett g ett G och kg KG. Bokstavssymboler (g, m, F, v, s, t) och enheter (N, kg, N/kg, m/s, °C, cm³ …) märks
  // där (span.sym) och står i vanlig stil: EB Garamond med rätt skiftläge (bok.css). Inte "min" och "ton", som också är
  // vanliga ord. (2026-11-04, Joachims order)
  const SYM_ORD = [...new Set([...ENHETER.filter(e => !['min', 'ton'].includes(e)), 'N/kg', 'g', 'm', 'F', 'v', 's', 't'])]
    .sort((a, b) => b.length - a.length).map(e => e.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  const SYM = new RegExp(`(?<![\\p{L}\\p{N}/])(?:${SYM_ORD.join('|')})(?![\\p{L}\\p{N}/²³])`, 'gu');
  const symboler = html => html.split(/(<[^>]*>)/).map((d, i) => i % 2 ? d : d.replace(SYM, x => `<span class="sym">${x}</span>`)).join('');
  const symText = s => h('span', { html: symboler(esc(s)) });

  const BOKLANK_INLINE = /\[([^\][]+)\]\(#([a-z0-9-]+)(?:\/([a-z0-9-]+))?\)/g;
  // Textens enda markering: *begrepp* (betonat, djupblått), *böjd form|grundform* när begreppet står böjt,
  // [[täljare|nämnare]] (bråk) och <sub>/<sup>. Har delkapitlet en begreppslista blir varje begrepp en länk dit.
  // Ett index skrivet med understreck (F_N, μ_vila, ρ_is – Nästa steg, arbetsorder 11) blir nedsänkt: F<sub>N</sub>.
  // (index = false: understrecket står kvar, som i en webbadress – uppgiftens källtexter, tabeller och källrader, se kallText)
  function inline(s, lankar = true, index = true) {
    const t = esc(bindTal(s)).replace(/&lt;(\/?)(sub|sup)&gt;/g, '<$1$2>');
    return (index ? t.replace(/(\p{L})_([\p{L}\p{N}]+)/gu, '$1<sub>$2</sub>') : t)
      .replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,
        '<span class="brak"><span class="brak-t">$1</span><span class="brak-n">$2</span></span>')
      // [text](#bok/ankare) – en länk i löptexten till en annan bok på avsnittssidan (2026-11-11: IV B → djupdykningen
      // om Galileo), som bokref; utan ankare öppnas boken där eleven var. Finns boken inte här blir det text.
      .replace(BOKLANK_INLINE, (_, text, t, ankare) => lankar && extraFor(t)
        ? `<a class="bok-lank" href="#${t}/${ankare || 'innehall'}" data-bok="${t}" data-ankare="${ankare || ''}">${text}</a>`
        : `<span class="bok-lank-text">${text}</span>`)
      .replace(/\*([^*|]+)(?:\|([^*]+))?\*/g, (_, text, grund) => {
        const url = lankar && hjalpmedelUrl('begreppslista', { begrepp: (grund || text).trim().toLowerCase() });
        return url ? `<a class="begrepp" href="${esc(url)}" data-hjalpmedel="begreppslista">${text}</a>`
          : `<strong class="begrepp">${text}</strong>`;
      });
  }
  const renText = s => String(s || '').replace(BOKLANK_INLINE, '$1').replace(/\*([^*|]+)(?:\|[^*]+)?\*/g, '$1').replace(/<\/?su[bp]>/g, '').replace(/(\p{L})_([\p{L}\p{N}]+)/gu, '$1$2');

  const lager = {
    hamta(k, standard) {
      try { const v = localStorage.getItem(k); return v === null ? standard : JSON.parse(v); } catch (e) { return standard; }
    },
    spara(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privat läge: inget sparas */ } }
  };
  const nyckel = k => `bok:${info.id}:${k}`;
  // En bok per text och nivå. Ett delkapitel utan texter har en enda text utan id (''), och då är nycklarna desamma
  // som förut – det eleven sparat ligger kvar.
  const texter = () => info.texter || [{ id: '', titel: info.titel, undertitel: info.undertitel }];
  // Djupdykningarna (djupdykningar i delkapitel.js) hör till avsnittssidan, inte till en text: var och en är en egen
  // bok med en enda nivå, öppnad från avsnittssidans fot. Internt är den en "text" med id djupdykning-<id>, så att
  // brytning, läsplats och adress fungerar som för texterna – men den står inte bland texterna och har ingen nivåväljare.
  // Fristående böcker (arbetsorder 11, 2026-11-07) fungerar likadant, i fem slag (repetitionsböckerna sedan 2026-11-22) – listorna i delkapitel.js:
  //   djupdykningar   "Vill du veta mer?" längst ned i Läs
  //   nastaSteg       Nästa steg (gymnasiets fysik): ett eget block under djupdykningarna
  //   ovningsbocker   i fliken Öva
  //   stodbocker      en stödbok (Matematiken i fysiken): ingen plats på avsnittssidan, bara länkmål – utan omslag
  //   repetitionsbocker  en repetitionsbok utan nivåer (Samhällskunskap, Inför slutprovet): kortet först i Läs, utan rubrik
  // Varje post: {id, titel, fil, kort?, boktitel?} (boktitel, Samhälle 2026-12-07: titeln i boken när kortets är en annan). kort: false = inget kort (boken finns bara som mål för länkar från en annan bok,
  // se bokref). Stödböckerna har inget kort om inte kort: true.
  const SLAG = [
    { lista: 'djupdykningar', prefix: 'djupdykning-', niva: { id: 'djupdykning', namn: 'Djupdykning' }, overrad: 'Djupdykning', omslag: true, kort: true },
    { lista: 'nastaSteg', prefix: 'nasta-', niva: { id: 'nasta-steg', namn: 'Nästa steg' }, overrad: 'Nästa steg', omslag: true, kort: true },
    { lista: 'ovningsbocker', prefix: 'ovning-', niva: { id: 'ovningsbok', namn: 'Övningsbok' }, overrad: 'Nästa steg', omslag: true, kort: true },
    { lista: 'stodbocker', prefix: 'stod-', niva: { id: 'stodbok', namn: 'Stödbok' }, overrad: null, omslag: false, kort: false },
    { lista: 'repetitionsbocker', prefix: 'repetition-', niva: { id: 'repetitionsbok', namn: 'Repetitionsbok' }, overrad: 'Repetition', omslag: true, kort: true }
  ];
  const DJUPDYKNING = SLAG[0].niva;
  let fristaendeLista = null;
  const fristaende = () => fristaendeLista || (fristaendeLista = SLAG.flatMap(s => (info[s.lista] || []).map(d =>
    Object.assign({}, d, { slag: s, t: s.prefix + d.id, kort: d.kort === undefined ? s.kort : !!d.kort }))));
  const djupdykningar = () => info.djupdykningar || [];
  const ddText = d => 'djupdykning-' + d.id;
  const extraFor = t => !!t && fristaende().find(d => d.t === t) || null;
  const ddFor = extraFor;                                   // (en fristående bok, av vilket slag som helst)
  const nivaerFor = t => extraFor(t) ? [extraFor(t).slag.niva] : info.nivaer;
  // Alla böcker: varje text på varje nivå, och varje fristående bok
  const allaBocker = () => (info.nivaer.length ? texter() : []).flatMap(t => info.nivaer.map(n => ({ t: t.id, n, titel: t.titel })))
    .concat(fristaende().map(d => ({ t: d.t, n: d.slag.niva, titel: d.titel, fil: d.fil })));
  // (Samhälle, Joachim 2026-12-07) boktitel: titeln i boken, när kortets titel är en annan (kortet "Läsa", boken temats namn)
  const textInfo = t => ddFor(t) ? { id: t, titel: ddFor(t).boktitel || ddFor(t).titel }
    : (t && info.texter && info.texter.find(x => x.id === t)) || { id: '', titel: info.titel, undertitel: info.undertitel };
  const bokNyckel = (t, n) => t ? `${t}/${n}` : n;
  // Läsplatsen per bok: ett block (post-id), så att den stämmer på alla sidmått. (Före 2026-11-02: ':sida', ett
  // sidnummer – den nyckeln läses inte längre.)
  const platsNyckel = (t, n) => nyckel(`${t ? t + ':' : ''}${n}:plats`);
  const minskadRorelse = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const anmal = text => { problem.push(text); console.warn('Bok:', text); };

  /* ---------- Hjälpmedlen: plattformens, länkade – aldrig byggda här ---------- */

  function hjalpmedel() {
    const data = info.hjalpmedel || {};
    const ids = HJALPMEDEL.map(([id]) => id).concat(Object.keys(data).filter(id => !HJALPMEDEL.some(([k]) => k === id)));
    return ids.map(id => ({
      id, namn: (data[id] && data[id].namn) || (HJALPMEDEL.find(([k]) => k === id) || [id, id])[1],
      href: (data[id] && data[id].href) || null
    }));
  }
  const hjalpmedelNamn = id => (hjalpmedel().find(x => x.id === id) || { namn: id }).namn;
  // {begrepp}, {avsnitt}, {niva} och {text} i adressen fylls i där länken står.
  // Ett hjälpmedel kan också höra till en text (2026-11-11: föreläsning och musikvideo per avsnitt):
  // texter: [{id, titel, hjalpmedel: {forelasning: {href}, musikvideo: {href}}}]. Textens adress går före
  // avsnittssidans; varden.text väljer texten (annars den text som är vald eller öppen).
  const textHjalpmedel = (t, id) => {
    const tx = info && info.texter && info.texter.find(x => x.id === t);
    return tx && tx.hjalpmedel && tx.hjalpmedel[id] && tx.hjalpmedel[id].href ? tx.hjalpmedel[id] : null;
  };
  // Har sidan hjälpmedlet alls – på avsnittssidan eller i någon text?
  const harHjalpmedel = id => !!(info && ((info.hjalpmedel && info.hjalpmedel[id] && info.hjalpmedel[id].href) ||
    (info.texter || []).some(t => textHjalpmedel(t.id, id))));
  function hjalpmedelUrl(id, varden = {}) {
    const v = Object.assign({ niva: nivaId, text: textId }, varden);
    const hm = textHjalpmedel(v.text, id) || (info && info.hjalpmedel && info.hjalpmedel[id]);
    if (!hm || !hm.href) return null;
    return hm.href.replace(/\{(\w+)\}/g, (_, k) => encodeURIComponent(v[k] == null ? '' : v[k]));
  }
  // Inifrån boken öppnas hjälpmedlet inbäddat (plattformens ?embed=1), så att eleven behåller sidan och helskärmen.
  function medEmbed(url) {
    const i = url.indexOf('#'), bas = i < 0 ? url : url.slice(0, i), hash = i < 0 ? '' : url.slice(i);
    return bas + (bas.includes('?') ? '&' : '?') + 'embed=1' + hash;
  }

  /* ---------- Blocktyper ---------- */

  // Ett formeluttrycks ungefärliga bredd i em (EB Garamond) – lite i överkant, så att det alltid ryms på en rad
  // (bok.css: .b-formel-rad). Index (_N, ₀) och exponenter (², ᵐ) är smala; grinden mäter att inget går utanför.
  function formelBredd(s) {
    let b = 0, index = false;
    for (const c of String(s).replace(/<\/?su[bp]>/g, '')) {
      if (c === '_') { index = true; continue; }
      if (index && !/[\p{L}\p{N}]/u.test(c)) index = false;
      const w = c === ' ' ? 0.26 : /[·.,:;'’]/.test(c) ? 0.26 : /[=+−\-≤≥≈<>×/]/.test(c) ? 0.58 : /[()[\]|]/.test(c) ? 0.33
        : /[₀-₉⁰-⁹ᵃ-ᶻ⁺⁻ⁿ¹²³]/u.test(c) ? 0.34 : /[√ΔΣ]/.test(c) ? 0.66 : /\d/.test(c) ? 0.5 : /\p{Lu}/u.test(c) ? 0.68 : 0.48;
      b += index ? w * 0.72 : w;
    }
    return (Math.ceil(b * 1.08 * 100) / 100 + 0.4).toFixed(2);
  }
  // En länk till en annan bok på samma avsnittssida (en fristående bok, se fristaende): öppnar den vid avsnittet.
  // Finns boken inte här står titeln som text (och kontrolläget säger till).
  function bokLank(t, ankare, text, pil = false) {
    const ex = t && extraFor(t), titel = text || (ex && ex.titel) || t || '';
    if (!ex) return h('span', { class: 'bok-lank-text', html: inline(titel, false) });
    return h('a', { class: 'bok-lank', href: '#' + t + '/' + (ankare || 'innehall'), 'data-bok': t, 'data-ankare': ankare || '' },
      h('span', { html: inline(titel, false) }), pil && h('span', { class: 'lank-pil', 'aria-hidden': 'true' }, ' →'));
  }

  const lista = p => h('ul', { class: 'b-punkter' }, p.map(x => h('li', { html: inline(x) })));

  blocktyper.text = d => h('p', { class: 'b-text', html: inline(d.text) });
  // rubrik: påståenderubriken (i innehållsförteckningen). underrubrik: en liten rubrik inne i texten.
  // (I det äldre sidformatet är sidans titel rubriken och {typ: 'rubrik'} en underrubrik – se normalisera.)
  blocktyper.rubrik = d => h('h2', { class: 'sidtitel', html: symboler(inline(d.text, false)) });
  blocktyper.underrubrik = d => h('h3', { class: 'b-rubrik', html: symboler(inline(d.text)) });
  blocktyper.punkter = d => lista(d.punkter);
  // fundera (Geografibok, order 15): en fråga att tänka på, kursiv och sist i rutan (bildguiden i Enkel)
  // en punkt ur en punktlista som brytningen får dela (normalisera): en egen lista med en punkt
  blocktyper.punktdel = d => h('ul', { class: 'b-punkter b-punktdel' + (d.sista ? ' pd-sista' : '') }, h('li', { html: inline(d.punkt) }));
  // en rad ur rader i följd (arbetsorder 21, normalisera): en egen b-rader med en rad – samma utseende och höjd som hela
  blocktyper.raddel = d => h('div', { class: 'b-rader b-raddel' + (d.sista ? ' rd-sista' : '') }, h('div', { class: 'b-rad', html: inline(d.text) }));
  blocktyper.ruta = d => h('aside', { class: 'b-ruta' + (d.stil ? ' b-ruta-' + d.stil : '') },
    d.rubrik && h('h4', { html: symboler(inline(d.rubrik)) }),
    d.text && h('p', { html: inline(d.text) }),
    d.punkter && lista(d.punkter),
    d.fundera && h('p', { class: 'b-ruta-fundera', html: inline(d.fundera) }));
  blocktyper.jamforelse = d => h('div', { class: 'b-jamforelse' },
    d.kolumner.map(k => h('section', null, h('h4', { html: symboler(inline(k.rubrik)) }), lista(k.punkter))));
  // formel: uttrycket stort och centrerat. forklaring som lista [[tecken, betydelse], …] står bredvid; som text
  // (Nästa steg: "[FORMEL: uttryck – förklaring]", arbetsorder 11) under, i mindre stil. Uttrycket bryts aldrig: det
  // står på en rad och krymper i stället när spalten är smal (--b: uttryckets ungefärliga bredd i em, se formelBredd).
  blocktyper.formel = d => typeof d.forklaring === 'string' || !d.forklaring
    ? h('div', { class: 'b-formel b-formel-rad' },
      h('div', { class: 'formel-uttryck', style: `--b: ${formelBredd(d.uttryck)}`, html: inline(d.uttryck) }),
      d.forklaring && h('p', { class: 'formel-forklaring', html: inline(d.forklaring) }))
    : h('div', { class: 'b-formel' },
      h('div', { class: 'formel-uttryck', html: inline(d.uttryck) }),
      h('dl', null, d.forklaring.map(([t, f]) => [h('dt', { html: inline(t) }), h('dd', { html: inline(f) })])));
  blocktyper.exempel = d => h('div', { class: 'b-exempel' },
    h('h4', null, symText(d.rubrik || 'Exempel')), d.rader.map(r => h('p', { html: inline(r) })));
  // kolumner (Geografibok, order 17): valfritt, en post per kolumn – {smal: true} gör kolumnen så smal som innehållet,
  // {mitt: true} centrerar den (t.ex. ett årtal: [{}, {smal: true, mitt: true}, {}])
  const kolKlass = (d, i) => { const k = d.kolumner && d.kolumner[i]; return k ? [k.smal && 'kol-smal', k.mitt && 'kol-mitt'].filter(Boolean).join(' ') || null : null; };
  // Rutorna EXEMPEL och PROVA (Nästa steg, arbetsorder 11) i rader: varje rad i källan är en egen post (normalisera),
  // så att ett exempel som är högre än sidan kan brytas mellan raderna. Den första raden bär rubriken. ny: en tom rad
  // före i källan (ett nytt stycke i rutan); utan den står raden tätt under den förra (ett mellanled).
  // I exemplen står orden Givet, Sökt, Lösning och Svar i fetstil.
  const EX_ORD = /(^|\. )(Givet|Sökt|Lösning|Svar):/g;
  blocktyper.rutarad = d => h('div', { class: `b-rutarad rr-${d.slag}` + (d.forsta ? ' rr-forsta' : '') + (d.sista ? ' rr-sista' : '') + (d.ny ? ' rr-ny' : ''),
    'data-ruta': d.ruta, 'data-rad': d.rad, 'data-svar': d.svar ? '' : null },
    d.forsta && h('h4', null, symText(d.slag === 'exempel' ? `Exempel: ${d.rubrik}` : 'Prova själv')),
    h('p', { html: d.slag === 'exempel' ? inline(d.text).replace(EX_ORD, '$1<strong class="ex-ord">$2:</strong>') : inline(d.text) }));
  // rader: rader i följd i källan utan tom rad emellan (mellanled), var och en på sin rad – mellanrummen står kvar
  blocktyper.rader = d => h('div', { class: 'b-rader' }, d.rader.map(r => h('div', { class: 'b-rad', html: inline(r) })));
  blocktyper.numrerad = d => h('ol', { class: 'b-numrerad' }, d.punkter.map(x => h('li', { html: inline(x) })));
  // Länkar till en annan bok på samma avsnittssida (Nästa steg: "Matematik du behöver:" och "Används i Nästa steg:",
  // arbetsorder 11): {typ: 'bokref', etikett, lankar: [{text, bok, ankare}]}. En post utan bok är text utan länk.
  blocktyper.bokref = d => h('p', { class: 'b-bokref' }, h('span', { class: 'bokref-etikett' }, d.etikett), ' ',
    d.lankar.map((l, i) => [i ? ' · ' : '', bokLank(l.bok, l.ankare, l.text)]));
  // {typ: 'boklank', bok}: en länk till en annan bok med dess titel (textboken → övningsboken)
  blocktyper.boklank = d => h('p', { class: 'b-boklank' }, bokLank(d.bok, null, null, true));
  // Rutan "Vill du gå vidare?" sist i en Fördjupningsbok (arbetsorder 13, 2026-11-08): {typ: 'vidare', lankar: [{text, bok,
  // ankare}]}. Rubriken och inledningen är motorns, inte källtextens; länkarna öppnar Nästa steg-textboken vid avsnittet,
  // och texten är avsnittets nummer och titel (kontrolläget prövar det). Länkarna skrivs av verktyg/vidare-rutor.js.
  const VIDARE_RUBRIK = 'Vill du gå vidare?', VIDARE_TEXT = 'Läs mer i Nästa steg – gymnasiets kraft och rörelse:';
  // (arbetsorder 33) En länk kan också gå till en annan sida, {text, href} (Repetitionen VI A → kapitel 2), och rutan kan
  // ha en egen inledning (inledning). Länken öppnar sidan, och adressen (#text/ankare) öppnar boken där.
  blocktyper.vidare = d => h('aside', { class: 'b-ruta b-vidare' }, h('h4', null, VIDARE_RUBRIK), h('p', null, d.inledning || VIDARE_TEXT),
    h('ul', { class: 'b-punkter vidare-lankar' }, d.lankar.map(l => h('li', null, l.href
      ? h('a', { class: 'bok-lank-sida', href: l.href, html: inline(l.text, false) }) : bokLank(l.bok, l.ankare, l.text)))));
  blocktyper.tabell = d => h('div', { class: 'b-tabell' },
    h('table', { class: d.kolumner ? 'med-kolumner' : null },
      d.rubriker && h('thead', null, h('tr', null, d.rubriker.map((r, i) => h('th', { scope: 'col', class: kolKlass(d, i), html: symboler(inline(r)) })))),
      h('tbody', null, d.rader.map(rad => h('tr', null,
        rad.map((c, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row', class: kolKlass(d, i), html: inline(c) })))))),
    d.fotnot && h('p', { class: 'tabell-fotnot', html: inline(d.fotnot) }));
  // Figuren specificeras i data och ritas av motorn (figurer.js). Saknas den syns en markering, och ?kontroll säger till.
  blocktyper.figur = d => {
    const f = figurer[d.namn];
    if (!f) return h('figure', { class: 'b-figur' }, h('div', { class: 'figur-saknas' }, `Figuren ”${d.namn}” finns inte (bokskal/figurer.js)`));
    const r = f(d), svg = typeof r === 'string' ? r : r.svg;
    // En bildfigur (r.bild = {src, bredd, hojd}, t.ex. figuren 'bild'): liten i texten och klickbar till större. Hela
    // figuren är knappen; storleken i texten räknas ur bredd och hojd i data (bildMatt), inte ur den laddade bilden.
    if (r.bild) {
      const besk = d.beskrivning || r.beskrivning, id = 'bildbesk-' + (++bildNr);
      let fig;
      fig = h('figure', { class: 'b-figur b-bild', 'data-bild': r.bild.src, 'data-bredd': r.bild.bredd, 'data-hojd': r.bild.hojd,
        'data-stor': r.bild.stor ? '1' : null, onclick: () => visaBild(fig) },
        h('button', { type: 'button', class: 'figur-knapp', 'aria-label': 'Visa större bild', 'aria-describedby': id },
          h('span', { class: 'figur-bild', html: r.html })),
        h('span', { class: 'sr-only', id }, bindTal(besk)),            // samma typografi som texten (hårda mellanslag)
        d.bildtext && h('figcaption', { html: inline(d.bildtext) }));
      return fig;
    }
    return h('figure', { class: 'b-figur' },
      h('div', { class: 'figur-bild', role: 'img', 'aria-label': d.beskrivning || r.beskrivning || renText(d.bildtext) || d.namn, html: svg }),
      d.bildtext && h('figcaption', { html: inline(d.bildtext) }));
  };
  // Länken ut till plattformens hjälpmedel, t.ex. i slutet av ett avsnitt: {typ: 'lank', till: ['ova', 'sjalvskattning']}.
  // Den står alltid på sin plats, så att sidan rymmer den redan innan hjälpmedlet finns; utan adress är den tonad.
  const lankTill = d => { return [].concat(d.till || []); };
  blocktyper.lank = (d, ctx) => h('nav', { class: 'b-lank', 'aria-label': 'Hjälpmedel' }, lankTill(d).map(id => {
    const namn = hjalpmedelNamn(id), url = hjalpmedelUrl(id, { avsnitt: ctx.avsnitt });
    return url
      ? h('a', { class: 'lank-post', href: url, 'data-hjalpmedel': id }, namn, h('span', { class: 'lank-pil', 'aria-hidden': 'true' }, ' →'))
      : h('span', { class: 'lank-post kommer', 'aria-disabled': 'true' }, namn, h('span', { class: 'kommer-chip' }, 'kommer'));
  }));

  /* ---------- Övningar: {typ: 'uppgift'} (arbetsorder 2026-11-23, Samhällskunskap; delad läsebokskomponent) ----------
   *   slag 'kryss'     kolumn-kryss (arbetsorder 2026-11-24, ersätter tvåvalet): kolumner: [2 eller fler namn – fler än tre
   *                    sedan 2026-11-25, Samhälles kopia: Skola/Kommun/Riksdag/EU], rader: [{text, etikett?,
   *                    svar: kolumnens index}], ogiltigSammaKolumn? – eller flera block med egna kolumner och en egen text
   *                    före raderna: delar: [{text?: [rader], kolumner, rader}]. Ja/Nej, Stämmer/Stämmer inte, demokrati/
   *                    diktatur/varken, monarki/republik … Ett kryss per rad. Rätta räknar alla block tillsammans.
   *                    staplad?: true (på uppgiften eller ett block, Joachim 2026-11-26, Samhälles kopia): långa
   *                    kolumnnamn (flera ord, en mening) står under påståendet, ett per rad med en kryssruta framför –
   *                    en staplad kryssruta, som flervalets alternativ. Korta namn, och gränsfall, står sida vid sida.
   *   slag 'lucktext'  ordbank: [...], rader: [{fore, efter, svar: [godkända svar, …], olika?}]   olika: luckor med samma
   *                    nyckel får svaren i valfri ordning men inte samma begrepp två gånger (Samhälles kopia, 2026-11-25)
   *   slag 'flerval'   rader: [{etikett?, text, alternativ: [2 eller fler], svar: alternativets index}]   ett kryss per rad
   *                    bland radens egna alternativ, som NP:s "kryssa för den förklaring som passar bäst" (2018 A3).
   *                    Rättas som kolumn-krysset. (Joachims beslut 2026-11-25: byggd i Samhälles kopia av motorn,
   *                    infälls i Fysiks kanoniska motor senare.)
   *   slag 'urval'     alternativ: [...], svar: [de rätta alternativens index], hogst?   "kryssa i de fyra korrekta
   *                    alternativen" (2016 A10): en rad per alternativ med en kryssruta, valfritt många kryss. Rätta: ✓ eller
   *                    ✗ vid varje markerat alternativ och antal rätt av de rätta; fler kryss än hogst är ogiltigt, som på NP.
   *   slag 'matchning' alternativ: [begreppen], rader: [{etikett?, text, svar: begreppets index, exempel?}]   "para ihop
   *                    förklaringarna med det begrepp som passar bäst" (2018 A6): begreppen står före gruppen (som lucktextens,
   *                    valda tonas) och varje förklaring har en lista att välja begreppet ur. En exempelrad står med sitt
   *                    begrepp ifyllt och räknas inte. Samma begrepp vid två förklaringar är fel på båda (två bokstäver vid
   *                    ett begrepp på provet). (urvalet, matchningen och kolumn-kryss med fler än tre kolumner: Joachims
   *                    beslut 2026-11-25, tema IV; byggda i Samhälles kopia av motorn, infälls i Fysik senare.)
   *   slag 'oppen'     skrivmodell?: [{rubrik, vad?, punkter: [{text, under?: [...]}]}], prompt, platshallare, hjalp?, ettFalt?
   *                    Svaret står över hela uppslaget (Joachims order 2026-11-29): två skrivfält, ett per sida, som
   *                    tillsammans är ett svar. Vänsterfältet under "Ditt svar", högerfältet med markören "forts." och
   *                    knappen och hjälpen under sig; båda fyller sin sida. "Kopiera till AI-återkoppling" fogar ihop
   *                    fälten (är högerfältet tomt bara vänster). Utan uppslag (mobilen) ett fält, som förut. ettFalt:
   *                    true ger ett fält också på uppslaget – en uppgift vars svar börjar på en högersida (texten längre än
   *                    en sida). (Byggt i Samhälles kopia av motorn, en ändring i uppgiftskomponenten.)
   *   slag 'citat'     rubrik?, rader: [stycken], kalla?   en citerad ingång (ett påstående, en nyhetsnotis, en källtext), där
   *                    den står i uppgiften. Ett stycke som är en lista ([punkter]) blir en punktlista i citatet. Rubriken
   *                    ("Text 1", "Källa 3") står med det första stycket och källraden med det sista. Ett citat som är högre
   *                    än sidan delas mellan styckena, minst två på varje sida; ett som ryms står helt på en sida.
   *   slag 'tabell'    rubrik?, text?: [stycken], rubriker?: [kolumnernas namn], rader: [[celler]], kalla?   en tabell som
   *                    hör till uppgiften (statistiken, källan), där den står i uppgiften: rubriken, texten före, tabellen
   *                    och källraden är en enhet som aldrig delas, som uppgiftens bild.
   *                    (citatets rubrik och listor, delningen och tabellen: Joachims beslut 2026-11-25, Media; byggda i
   *                    Samhälles kopia av motorn, infälls i Fysiks kanoniska motor senare.) I citatet och tabellen blir ett
   *                    understreck aldrig ett index (friends_n_trapport_2013 står rakt, se kallText).
   *   slag 'bild'      bild: {fil, bredd, hojd, beskrivning, kalla}   uppgiftens bild (kartan, diagrammet), där den står i
   *                    uppgiften – ingen figur: följer inte figurens uppslagsregel, och en bok med till får ha den
   *                    (arbetsorder 2026-11-24). Måtten i data: höjden är känd innan bilden laddats, så brytningen blir
   *                    densamma i kontrolläget och för eleven. Högst 45 % av sidhöjden, som fotona.
   * De slutna delas i en post per rad (normalisera) och hålls ihop som en grupp, som en punktlista: hela på en sida om de
   * ryms, annars delade mellan raderna med minst två rader på varje sida; Rätta följer den sista. Lucktextens begrepp
   * står före gruppen. Eleven ser rätt eller fel per rad och antalet rätt – aldrig facit (det står i data, eftersom rättningen sker här).
   * Svaren sparas per elev (ctx.spara), rättningen inte. Den öppna har skrivmodellen och en svarsruta: knappen kopierar
   * prompten med elevens svar i stället för platshållaren. Id:t är nyckeln för elevens svar – byt det aldrig. */
  const normSvar = s => String(s == null ? '' : s).normalize('NFC').toLowerCase().replace(/[.,!?;:"”“'’()]/g, ' ').replace(/\s+/g, ' ').trim();
  const UPG_SLUTNA = ['kryss', 'lucktext', 'flerval', 'urval', 'matchning'];   // de som rättas: en grupp med rader och Rätta
  const uppgiftRattning = {
    // en rad: 'ratt' | 'fel' | 'tomt' (lucktexten: stora och små bokstäver, mellanslag och skiljetecken spelar ingen roll)
    // (urvalet: ett markerat alternativ är 'ratt' eller 'fel', ett omarkerat har ingen markering, null)
    rad: (d, svar) => d.slag === 'urval' ? (svar === true ? (d.ratt ? 'ratt' : 'fel') : null)
      : d.slag === 'kryss' || d.slag === 'flerval' || d.slag === 'matchning' ? (Number.isInteger(svar) ? (svar === d.svar ? 'ratt' : 'fel') : 'tomt')
      : !normSvar(svar) ? 'tomt' : [].concat(d.svar).some(x => normSvar(x) === normSvar(svar)) ? 'ratt' : 'fel',
    // en uppgift: status per rad, antalet rätt, och om kryssen är ogiltiga (som på NP: alla kryss i samma kolumn, eller i
    // urvalet fler kryss än uppgiften tillåter: ogiltig 'kolumn' eller 'antal')
    uppgift(rader, svar, ogiltigSammaKolumn) {
      const status = rader.map((d, k) => uppgiftRattning.rad(d, svar[k]));
      if (rader[0] && rader[0].slag === 'urval') {
        // urvalet (2026-11-25, tema IV 2016 A10): antal rätt av de rätta alternativen; fler kryss än hogst är ogiltigt
        const hogst = rader[0].uppgift && rader[0].uppgift.hogst, kryss = svar.filter(x => x === true).length;
        return { status, ratt: status.filter(s => s === 'ratt').length, tomma: 0, antal: rader.filter(d => d.ratt).length,
          ogiltig: Number.isInteger(hogst) && kryss > hogst ? 'antal' : false, hogst };
      }
      // matchningen (2026-11-25, tema IV 2018 A6): samma begrepp vid två förklaringar är som två bokstäver vid ett begrepp
      // på provet – ogiltigt, alltså fel på båda
      if (rader[0] && rader[0].slag === 'matchning') svar.forEach((v, k) => {
        if (Number.isInteger(v) && svar.filter(x => x === v).length > 1) status[k] = 'fel';
      });
      // luckor i valfri ordning (lucktextens olika, 2026-11-25: "fängelse eller dagsböter"): samma begrepp två gånger
      // räknas rätt bara första gången. Begreppet är det i begreppsrutan som svaret är eller börjar med (som tonandet).
      const ord = ((rader[0] && rader[0].uppgift && rader[0].uppgift.ordbank) || []).map(normSvar), sedda = new Set();
      rader.forEach((d, k) => {
        if (!d.olika || status[k] !== 'ratt') return;
        const s = normSvar(svar[k]), n = `${d.olika}|${ord.find(o => s === o || s.startsWith(o)) || s}`;
        if (sedda.has(n)) status[k] = 'fel'; else sedda.add(n);
      });
      const givna = svar.filter(Number.isInteger);
      return { status, ratt: status.filter(s => s === 'ratt').length, tomma: status.filter(s => s === 'tomt').length, antal: rader.length,
        ogiltig: !!ogiltigSammaKolumn && givna.length > 1 && givna.every(v => v === givna[0]) ? 'kolumn' : false };
    },
    text: (prompt, platshallare, svar) => String(svar || '').trim() ? prompt.replace(platshallare, () => String(svar).trim()) : prompt
  };
  const UPG_MARK = { ratt: ['✓', 'Rätt'], fel: ['✗', 'Fel'], tomt: ['–', 'Inget svar'] };
  const ANTAL_ORD = [null, 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio'];
  const upgMarkering = () => {
    const el = h('span', { class: 'upg-markering' });
    el.satt = s => { el.className = 'upg-markering' + (s ? ' ' + s : ''); el.textContent = s ? UPG_MARK[s][0] : '';
      if (s) el.setAttribute('aria-label', UPG_MARK[s][1]); else el.removeAttribute('aria-label'); };
    return el;
  };
  const upgAndrad = g => { if (g.ordbank) g.ordbank(); if (g.nollstall) g.nollstall(); };
  // en rad: kolumn-kryssets knappar, en per kolumn (ett klick till på samma tar bort krysset), eller lucktextens fält
  blocktyper.uppgiftsrad = (d, ctx) => {
    const g = d.grupp, mark = upgMarkering();
    if (d.slag === 'kryss' && d.staplad) {
      // staplad kryssruta (Joachim 2026-11-26, Samhälles kopia): ett block med långa kolumnnamn (staplad: true) har
      // kolumnerna under påståendet, en per rad med en ruta framför, som flervalets alternativ; en markerad ruta har ett
      // kryss. Ett kryss per rad (ett klick till på samma tar bort det), rättat som kolumn-krysset.
      let val = ctx.hamta('svar', null);
      const knappar = d.kolumner.map((namn, i) => h('button', { type: 'button', class: 'upg-alt', 'aria-pressed': String(val === i) },
        h('span', { class: 'upg-alt-ruta', 'aria-hidden': 'true' }), h('span', { html: inline(namn) })));
      const visa = () => knappar.forEach((x, j) => x.setAttribute('aria-pressed', String(val === j)));
      knappar.forEach((k, i) => k.addEventListener('click', () => { val = val === i ? null : i; visa(); ctx.spara('svar', val); mark.satt(null); upgAndrad(g); }));
      g.rader[d.nr - 1] = { d, svar: () => val, markera: mark.satt, rensa: () => { val = null; visa(); ctx.spara('svar', null); mark.satt(null); } };
      return h('div', { class: 'upg-flerval upg-staplad' + (d.sista ? ' upg-sista' : ''), role: 'group', 'aria-label': renText(`${d.etikett || d.nr + '.'} ${d.text}`) },
        h('p', { class: 'upg-flerval-fraga' }, d.etikett && h('span', { class: 'upg-etikett' }, d.etikett), h('span', { class: 'upg-text', html: inline(d.text) }), mark),
        h('div', { class: 'upg-alternativ' }, knappar));
    }
    if (d.slag === 'kryss') {
      let val = ctx.hamta('svar', null);
      const knappar = d.kolumner.map((namn, i) => h('button', { type: 'button', class: 'upg-knapp', 'aria-pressed': String(val === i) }, namn));
      const visa = () => knappar.forEach((x, j) => x.setAttribute('aria-pressed', String(val === j)));
      knappar.forEach((k, i) => k.addEventListener('click', () => { val = val === i ? null : i; visa(); ctx.spara('svar', val); mark.satt(null); upgAndrad(g); }));
      g.rader[d.nr - 1] = { d, svar: () => val, markera: mark.satt, rensa: () => { val = null; visa(); ctx.spara('svar', null); mark.satt(null); } };
      // (tre eller fler kolumner, 2026-11-25: knapparna står på en egen rad, och markeringen med dem – annars hamnar ✓ eller
      // ✗ på en rad till efter Rätta, och raden blir högre än när sidan bröts)
      const tre = d.kolumner.length > 2;
      return h('div', { class: 'upg-rad' + (d.sista ? ' upg-sista' : ''), role: 'group', 'aria-label': renText(`${d.etikett || d.nr + '.'} ${d.text}`) },
        d.etikett && h('span', { class: 'upg-etikett' }, d.etikett), h('span', { class: 'upg-text', html: inline(d.text) }),
        h('span', { class: 'upg-val' + (tre ? ' upg-tre' : '') }, knappar, tre && mark), !tre && mark);
    }
    if (d.slag === 'flerval') {
      // flervalet: begreppet och, under det, radens alternativ – ett kryss (ett klick till på samma tar bort det)
      let val = ctx.hamta('svar', null);
      const knappar = d.alternativ.map((alt, i) => h('button', { type: 'button', class: 'upg-alt', 'aria-pressed': String(val === i) },
        h('span', { class: 'upg-alt-ruta', 'aria-hidden': 'true' }), h('span', { html: inline(alt) })));
      const visa = () => knappar.forEach((x, j) => x.setAttribute('aria-pressed', String(val === j)));
      knappar.forEach((k, i) => k.addEventListener('click', () => { val = val === i ? null : i; visa(); ctx.spara('svar', val); mark.satt(null); upgAndrad(g); }));
      g.rader[d.nr - 1] = { d, svar: () => val, markera: mark.satt, rensa: () => { val = null; visa(); ctx.spara('svar', null); mark.satt(null); } };
      return h('div', { class: 'upg-flerval' + (d.sista ? ' upg-sista' : ''), role: 'group', 'aria-label': renText(`${d.etikett || d.nr + '.'} ${d.text}`) },
        h('p', { class: 'upg-flerval-fraga' }, d.etikett && h('span', { class: 'upg-etikett' }, d.etikett), h('span', { class: 'upg-text', html: inline(d.text) }), mark),
        h('div', { class: 'upg-alternativ' }, knappar));
    }
    if (d.slag === 'urval') {
      // urvalet: ett alternativ med en kryssruta – markerat eller inte (ett klick till tar bort krysset)
      let val = ctx.hamta('svar', null) === true;
      const knapp = h('button', { type: 'button', class: 'upg-alt', 'aria-pressed': String(val) },
        h('span', { class: 'upg-alt-ruta', 'aria-hidden': 'true' }), h('span', { html: inline(d.text) }));
      knapp.addEventListener('click', () => { val = !val; knapp.setAttribute('aria-pressed', String(val)); ctx.spara('svar', val || null); mark.satt(null); upgAndrad(g); });
      g.rader[d.nr - 1] = { d, svar: () => val, markera: mark.satt, rensa: () => { val = false; knapp.setAttribute('aria-pressed', 'false'); ctx.spara('svar', null); mark.satt(null); } };
      return h('div', { class: 'upg-urval' + (d.sista ? ' upg-sista' : '') }, knapp, mark);
    }
    if (d.slag === 'matchning') {
      // matchningen: förklaringen och en lista att välja begreppet ur (begreppen i uppgiftens ordning, utan exemplens)
      let val = ctx.hamta('svar', null);
      const fasta = d.uppgift.rader.filter(r => r.exempel).map(r => r.svar);
      const lista = h('select', { class: 'upg-valj', 'aria-label': `Begrepp till ${d.etikett || d.nr}` },
        h('option', { value: '' }, 'Välj begrepp'),
        d.uppgift.alternativ.map((alt, i) => fasta.includes(i) ? null : h('option', { value: String(i) }, alt)));
      lista.value = Number.isInteger(val) ? String(val) : '';
      lista.addEventListener('change', () => { val = lista.value === '' ? null : +lista.value; ctx.spara('svar', val); mark.satt(null); upgAndrad(g); });
      g.rader[d.nr - 1] = { d, svar: () => val, ord: () => Number.isInteger(val) ? d.uppgift.alternativ[val] : '', markera: mark.satt,
        rensa: () => { val = null; lista.value = ''; ctx.spara('svar', null); mark.satt(null); } };
      return h('div', { class: 'upg-rad upg-match' + (d.sista ? ' upg-sista' : '') },
        d.etikett && h('span', { class: 'upg-etikett' }, d.etikett), h('span', { class: 'upg-text', html: inline(d.text) }),
        // (markeringen i samma enhet som listan: de bryts ihop, så att raden inte blir högre när Rätta sätter ✓ eller ✗)
        h('span', { class: 'upg-val' }, lista, mark));
    }
    const falt = h('input', { type: 'text', class: 'upg-falt', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', 'aria-label': `Lucka ${d.nr}` });
    falt.value = ctx.hamta('svar', '') || '';
    falt.addEventListener('input', () => { ctx.spara('svar', falt.value); mark.satt(null); upgAndrad(g); });
    g.rader[d.nr - 1] = { d, svar: () => falt.value, markera: mark.satt, rensa: () => { falt.value = ''; ctx.spara('svar', ''); mark.satt(null); } };
    // mellanslag runt luckan som i källan ("ett ______."), men inte före ett skiljetecken
    return h('p', { class: 'upg-lucka' }, h('span', { class: 'upg-nr' }, d.nr + '.'), ' ', d.fore && h('span', { html: inline(d.fore) }), d.fore && ' ', falt,
      d.efter && !/^[.,!?;:]/.test(d.efter) && ' ', d.efter && h('span', { html: inline(d.efter) }), ' ', mark);
  };
  // lucktextens begrepp: ett begrepp som redan står i en lucka tonas
  // (matchningen, 2026-11-25: begreppen som valts i listorna tonas, och exemplens begrepp är alltid tonade – fasta)
  blocktyper.uppgiftsord = (d, ctx) => {
    const g = d.grupp, ord = d.ord.map(o => h('span', { class: 'upg-ord' }, o)), fasta = (d.fasta || []).map(normSvar);
    g.ordbank = () => {
      const givna = g.rader.filter(Boolean).map(r => normSvar(r.ord ? r.ord() : r.svar())).filter(Boolean).concat(fasta);
      ord.forEach((el, i) => { const o = normSvar(d.ord[i]); el.classList.toggle('anvant', givna.some(x => x === o || x.startsWith(o))); });
    };
    ctx.vidVisning(g.ordbank);
    return h('aside', { class: 'b-ruta upg-ordbank' }, h('h4', null, 'Begrepp'), h('div', { class: 'upg-orden' }, ord));
  };
  // matchningens exempelrad (exempel: true): förklaringen och begreppet ifyllt, som på provet – ingen lista, räknas inte
  blocktyper.uppgiftsexempel = d => h('div', { class: 'upg-rad upg-match upg-exempelrad' },
    d.etikett && h('span', { class: 'upg-etikett' }, d.etikett), h('span', { class: 'upg-text', html: inline(d.text) }),
    h('span', { class: 'upg-val' }, h('span', { class: 'upg-exempel-svar' }, d.uppgift.alternativ[d.svar])));
  // ett blocks text i kolumn-krysset (delar[].text): står med blockets rader
  blocktyper.uppgiftsdel = d => h('div', { class: 'upg-del' }, d.text.map(t => h('p', { html: inline(t) })));
  // Uppgiftens källtexter, tabeller och källrader (2026-11-25): som löptexten, men ett understreck står kvar (en webbadress)
  const kallText = s => inline(s, true, false);
  const stimRubrik = t => t && h('p', { class: 'upg-stim-rubrik', html: kallText(t) });
  // en citerad ingång (slag 'citat'), med källan under. Ett citat med flera stycken är en post per stycke (forsta/sista:
  // rubriken med det första, källan med det sista); delarna fortsätter samma ruta, med samma höjd som det hela (bok.css).
  blocktyper.uppgiftscitat = d => {
    const ruta = h('blockquote', { class: 'upg-citat' + (d.forsta === false ? ' uc-fortsatt' : '') + (d.sista === false ? ' uc-mer' : '') },
      d.rader.map(t => Array.isArray(t) ? h('ul', { class: 'b-punkter' }, t.map(x => h('li', { html: kallText(x) }))) : h('p', { html: kallText(t) })),
      d.kalla && h('p', { class: 'upg-citat-kalla', html: kallText(d.kalla) }));
    return d.rubrik ? h('div', { class: 'upg-citat-ram' }, stimRubrik(d.rubrik), ruta) : ruta;
  };
  // uppgiftens tabell (slag 'tabell'): rubriken, texten före, tabellen och källraden – en enhet
  blocktyper.uppgiftstabell = d => h('div', { class: 'upg-tabell' }, stimRubrik(d.rubrik),
    [].concat(d.text || []).map(t => h('p', { class: 'upg-tabell-text', html: kallText(t) })),
    h('div', { class: 'b-tabell' }, h('table', null,
      d.rubriker && h('thead', null, h('tr', null, d.rubriker.map(r => h('th', { scope: 'col', html: symboler(kallText(r)) })))),
      h('tbody', null, d.rader.map(rad => h('tr', null, rad.map((c, i) => h(i ? 'td' : 'th', { scope: i ? null : 'row', html: kallText(c) }))))))),
    d.kalla && h('p', { class: 'upg-citat-kalla', html: kallText(d.kalla) }));
  blocktyper.uppgiftsratta = d => {
    const g = d.grupp, resultat = h('p', { class: 'upg-resultat', 'aria-live': 'polite' });
    const ratta = h('button', { type: 'button', class: 'upg-ratta-knapp' }, 'Rätta'), om = h('button', { type: 'button', class: 'upg-om' }, 'Börja om');
    ratta.addEventListener('click', () => {
      const rader = g.rader.filter(Boolean), r = uppgiftRattning.uppgift(rader.map(x => x.d), rader.map(x => x.svar()), d.ogiltigSammaKolumn);
      if (r.ogiltig) {
        rader.forEach(x => x.markera(null));
        resultat.textContent = r.ogiltig === 'antal' ? `Du har satt fler än ${ANTAL_ORD[r.hogst] || r.hogst} kryss. På provet räknas svaret då som ogiltigt.`
          : 'Alla kryss står i samma kolumn. På provet räknas uppgiften då som ogiltig.';
        return;
      }
      rader.forEach((x, k) => x.markera(r.status[k]));
      resultat.textContent = `${r.ratt} av ${r.antal} rätt.` + (r.tomma ? ` ${r.tomma} utan svar.` : '');
    });
    om.addEventListener('click', () => { g.rader.filter(Boolean).forEach(x => x.rensa()); upgAndrad(g); });
    g.nollstall = () => { resultat.textContent = ''; };
    return h('div', { class: 'upg-ratta' }, ratta, om, resultat);
  };
  blocktyper.uppgiftsmodell = d => {
    const lista = p => h('ul', { class: 'b-punkter' }, p.map(x => h('li', null, h('span', { html: inline(x.text) }), x.under && x.under.length && lista(x.under.map(text => ({ text }))))));
    return h('aside', { class: 'b-ruta upg-skrivmodell' }, h('h4', null, 'Skrivmodell'),
      d.delar.map(del => [h('p', { class: 'upg-modell-del' }, h('strong', null, del.rubrik), del.vad ? ` (${del.vad})` : ''), lista(del.punkter)]));
  };
  // En bild i texten (Joachim 2026-12-05, Samhälles motorkopia): en bildfil (webp, svg …) med bildtext, ingen ritlogik –
  // {typ: 'bild', fil, bredd, hojd, beskrivning, bildtext?}. Figurens regler: står på samma sida och samma uppslag som
  // blocket före (MED_STYCKET, MED_UPPSLAG), delas aldrig och tar högst 45 % av sidhöjden; bredden räknas ur sidhöjden
  // och måtten, så att höjden är känd utan att bilden laddats (som uppgiftens bild). beskrivning är bildens alt-text.
  // guide (Joachim 2026-12-05, beslut 1): punkterna "👁 Titta efter", överst i blocket direkt ovanför bilden, med
  // bildguidens utseende (b-ruta-bildguide). Bara Enkel-nivåns data har guide; guiden och bilden är ett block, så de
  // följer stycket före med figurens regler.
  blocktyper.bild = d => h('figure', { class: 'b-figur b-bild', style: `--kvot: ${(d.bredd / d.hojd).toFixed(4)}` },
    d.guide && d.guide.length && h('aside', { class: 'b-ruta b-ruta-bildguide b-bild-guide' },
      h('h4', { html: symboler(inline('👁 Titta efter')) }), lista(d.guide)),
    h('img', { src: d.fil, width: d.bredd, height: d.hojd, alt: d.beskrivning || '', decoding: 'async',
      onerror: () => anmal(`bilden ”${d.fil}” finns inte`) }),
    d.bildtext && h('figcaption', { html: inline(d.bildtext) }));
  // uppgiftens bild (slag 'bild'): bredden räknas ur sidhöjden och måtten, så att höjden är känd utan att bilden laddats
  // Klickbar till större, som bildfiguren i lästexten (visaBild; Joachim 2026-12-31, geografins motorkopia): knappen är lika
  // bred som bilden (--bild-b, samma uttryck som .upg-bild img i bok.css), så att storleken på sidan inte ändras.
  blocktyper.uppgiftsbild = d => {
    const id = 'bildbesk-' + (++bildNr), kalla = d.bild.kalla && h('figcaption', { class: 'upg-bild-kalla', html: inline(d.bild.kalla) });
    let fig;
    fig = h('figure', { class: 'upg-bild', style: `--kvot: ${(d.bild.bredd / d.bild.hojd).toFixed(4)}`,
      'data-bild': d.bild.fil, 'data-bredd': d.bild.bredd, 'data-hojd': d.bild.hojd },
      h('button', { type: 'button', class: 'figur-knapp', 'aria-label': 'Visa större bild', 'aria-describedby': id,
        style: '--bild-b: min(100%, calc(var(--sh) * .45 * var(--kvot, 1))); margin: 0 auto', onclick: () => visaBild(fig) },
        h('span', { class: 'figur-bild' },
          h('img', { src: d.bild.fil, width: d.bild.bredd, height: d.bild.hojd, alt: d.bild.beskrivning, decoding: 'async',
            onerror: () => anmal(`uppgiftens bild ”${d.bild.fil}” finns inte`) }))),
      h('span', { class: 'sr-only', id }, bindTal(d.bild.beskrivning || '')), kalla);
    return fig;
  };
  // Hela svaret ur de två fälten (svaret över uppslaget): vänster, och höger på raden efter om det inte är tomt
  const helaSvaret = f => {
    const v1 = f[1] ? f[1].value : '', v2 = f[2] ? f[2].value : '';
    if (!v2.trim()) return v1;
    return v1.trim() ? v1.replace(/\s+$/, '') + '\n' + v2.replace(/^\s+/, '') : v2;
  };
  // AI-återkopplingen: mallen med elevens svar i platshållarens ställe, kopierad till urklippet (med en reserv där
  // urklippet inte går att nå). Svarar true om det gick. Samma funktion för den öppna uppgiftens knapp och – PILOT
  // (Joachim 2026-12-04, bara Samhälles motorkopia) – elevbokens "✦ AI-hjälp" (Bok.kopieraTillAI, js/elevbok-bok.js).
  async function kopieraTillAI(prompt, platshallare, svar) {
    const text = uppgiftRattning.text(prompt, platshallare, svar);
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
      const t = h('textarea', { style: 'position:fixed;top:0;left:0;opacity:0' }); t.value = text; document.body.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
      t.remove();
    }
    return ok;
  }
  blocktyper.uppgiftssvar = (d, ctx) => {
    const del = d.svarsdel || 0;
    const fid = 'upg-svar-' + ctx.blockId, svar = h('textarea', { class: 'upg-svar', id: fid, rows: '7', spellcheck: 'true' });
    svar.value = ctx.hamta('svar', '') || '';
    svar.addEventListener('input', () => ctx.spara('svar', svar.value));
    if (d.falt) d.falt[del] = svar;
    // vänsterfältet (svaret över uppslaget): rubriken och fältet
    if (del === 1) return h('div', { class: 'upg-ai upg-svardel upg-svardel-1' }, h('label', { class: 'upg-ai-etikett', for: fid }, 'Ditt svar'), svar);
    const kvitto = h('span', { class: 'upg-kopierat', 'aria-live': 'polite' }), knapp = h('button', { type: 'button', class: 'upg-kopiera' }, 'Kopiera till AI-återkoppling');
    knapp.addEventListener('click', async () => {
      const ok = await kopieraTillAI(d.prompt, d.platshallare, del === 2 ? helaSvaret(d.falt) : svar.value);
      kvitto.textContent = ok ? 'Kopierat ✓' : 'Det gick inte att kopiera.'; kvitto.classList.toggle('fel', !ok);
      setTimeout(() => { kvitto.textContent = ''; }, 2500);
    });
    // högerfältet (svaret över uppslaget): markören, fältet, och knappen och hjälpen under (utan uppslag bara knappen och hjälpen)
    if (del === 2) {
      svar.setAttribute('aria-label', 'Ditt svar, fortsättning');
      return h('div', { class: 'upg-ai upg-svardel upg-svardel-2' }, h('label', { class: 'upg-forts', for: fid, 'aria-hidden': 'true' }, 'forts.'), svar,
        h('div', { class: 'upg-ai-rad' }, knapp, kvitto), d.hjalp && h('p', { class: 'upg-ai-hjalp', html: inline(d.hjalp) }));
    }
    return h('div', { class: 'upg-ai' }, h('label', { class: 'upg-ai-etikett', for: fid }, 'Ditt svar'), svar,
      h('div', { class: 'upg-ai-rad' }, knapp, kvitto), d.hjalp && h('p', { class: 'upg-ai-hjalp', html: inline(d.hjalp) }));
  };

  // Ett blocks element byggs en gång per bok och flyttas sedan mellan sidorna när de bryts om (nytt sidmått), så det
  // som eleven gör i ett block ligger kvar; hamta/spara behåller det också mellan lektionerna.
  function blockElement(p, bok) {
    const b = p.b, typ = blocktyper[b.typ];
    if (!typ) return h('div', { class: 'block-okand' }, `Okänd blocktyp: ${b.typ}`);
    const k = n => nyckel(`${bok.id}:${p.id}:${n}`);
    const ctx = {                                    // det ett interaktivt block behöver
      get sida() { const s = aktuell && aktuell.postSida.get(p); return s ? s.nr : null; },
      avsnitt: p.avsnitt.id, niva: bok.niva, blockId: p.id, h, inline,
      hamta: (n, standard) => lager.hamta(k(n), standard),
      spara: (n, v) => lager.spara(k(n), v),
      vidVisning: fn => p.vidVisning.push(fn)        // fn() körs varje gång sidan med blocket visas
    };
    try { return typ(b, ctx); } catch (e) {
      anmal(`${bok.id}, ”${p.avsnitt.titel}”: blocket ${b.typ}${b.namn ? ' ”' + b.namn + '”' : ''} kunde inte ritas – ${e.message}`);
      return h('div', { class: 'block-okand' }, `Blocket ”${b.typ}” kunde inte ritas: ${e.message}`);
    }
  }
  function postElement(p, bok) {
    if (p.el !== undefined) return p.el;
    const a = p.avsnitt;
    p.el = p.typ === 'sidbrytning' ? null
      : p.typ === 'avsnittsstart' ? h('div', { class: 'avsnittsstart' }, h('span', { class: 'avsnittsnr' }, a.nummer), h('h1', { html: symboler(inline(a.titel, false)) }))
      : p.typ === 'upphov' ? h('p', { class: 'upphov' }, `© ${info.upphov.ar} ${info.upphov.namn}`)
      : blockElement(p, bok);
    if (p.el) p.el.setAttribute('data-post', p.id);
    return p.el;
  }

  /* ---------- Innehåll → böcker (en självbärande bok per nivå, och per text om delkapitlet har texter) ----------
   * Boken är en ström av poster (block, rubriker, avsnittets början); sidorna bryts av motorn efter sidmåttet
   * (paginera, nedan). Två format för ett avsnitt:
   *   ström:  {id, titel, block: [{typ: 'rubrik', text}, {typ: 'text', text}, {typ: 'figur', …}, {typ: 'sidbrytning'}, …]}
   *   sidor:  {id, titel, sidor: [{titel, block}]} – formatet före 2026-11-02. Det plattas ut: sidans titel blir en
   *           rubrik, sidor i följd med samma titel (en tät sida som delats för hand) slås ihop, och {typ: 'rubrik'}
   *           inne på en sida är en underrubrik. Blockens id blir desamma som förut (det eleven sparat i ett block). */

  const nivaFil = (t, id) => ddFor(t) ? ddFor(t).fil : `innehall/${t ? t + '/' : ''}${id}.js`;
  const RUBRIKER = ['avsnittsstart', 'rubrik', 'underrubrik'];      // står aldrig sist på en sida
  const MED_STYCKET = ['figur', 'bild', 'formel', 'exempel'];       // står på samma sida som stycket före (bild: 2026-12-05)
  // En rad i ett EXEMPEL som hör ihop med raden före och inte får börja en ny sida när ett exempel som ryms delas
  // (40 %-regeln, arbetsorder 13): raden Svar, och ett mellanled – en rad i samma stycke (utan tom rad före) som är en
  // uträkning (börjar inte med versal, eller börjar som "x = …") eller som följer en rad som slutar med kolon.
  const RAKNING = /^(?!\p{Lu})|^\S{1,15} [=≈<>≤≥]/u;
  const bundenRad = (p, fore) => !!p.b.svar || (!p.b.ny && (/:\s*$/.test(fore.b.text) || RAKNING.test(p.b.text)));
  const MED_UPPSLAG = ['figur', 'bild', 'formel'];                  // uppslagsregeln: på samma uppslag som stycket (order 8, 11; bild 2026-12-05)
  // En övning (arbetsorder 2026-11-23) får delas före post k i sin grupp bara före en rad, och bara med minst två rader
  // före och två efter: Rätta följer den sista raden och räknas inte som en rad.
  // (kolumn-kryss med block: före ett blocks text får den också delas, men aldrig mellan texten och blockets första rad)
  // (flervalet, 2026-11-25: en rad är en hel delfråga med sina alternativ, så det räcker med en rad på varje sida)
  const upgMinst = p => p.b.slag === 'flerval' ? 1 : 2;
  const upgDelbar = (rader, k) => (rader[k].b.rad ? !(rader[k - 1] && rader[k - 1].typ === 'uppgiftsdel') : rader[k].typ === 'uppgiftsdel') &&
    rader.slice(0, k).filter(p => p.b.rad).length >= upgMinst(rader[k]) && rader.slice(k).filter(p => p.b.rad).length >= upgMinst(rader[k]);
  const INNEHALL = { id: 'innehall', titel: 'Innehåll', nummer: null };

  function normalisera(id, data, fil) {
    if (!data || !Array.isArray(data.avsnitt)) throw new Error(`${fil}: Bok.niva('${id}', {avsnitt: [...]}) saknar avsnitt`);
    let n = 0;
    // En bok från ett annat delkapitel (fil: '../rorelse_och_kraft/innehall/…', t.ex. djupdykningen om Galileo på IV,
    // 2026-11-11): ett fotos adress (bildpilar: bild) är skriven från bokens egen avsnittssida och räknas om därifrån.
    const bas = /^\.\.\//.test(fil || '') && fil.includes('innehall/') ? fil.slice(0, fil.indexOf('innehall/')) : '';
    const omBild = b => bas && b && b.typ === 'figur' && typeof b.bild === 'string' && !/^([a-z]+:|\/|\.\.\/)/i.test(b.bild)
      ? Object.assign({}, b, { bild: bas + b.bild }) : b;
    data.avsnitt.forEach((a, i) => {
      if (!a.id) a.id = 'avsnitt-' + (i + 1);
      if (bas && Array.isArray(a.block)) a.block = a.block.map(omBild);
      if (bas && Array.isArray(a.sidor)) a.sidor.forEach(s => { if (Array.isArray(s.block)) s.block = s.block.map(omBild); });
      a.nummer = a.numrerad === false ? null : ++n;
      const post = (b, pid) => ({ typ: b.typ, b, id: b.id || pid, avsnitt: a, fot: b.typ === 'lank' });
      const poster = a.nummer ? [{ typ: 'avsnittsstart', id: a.id + '-start', avsnitt: a }] : [];
      // Blockens id i strömformatet: avsnitt-id-b<n>. Rubrikernas adresser är avsnitt-id-<n> (byggBok), och en
      // läsplats slås upp bland adresserna först – utan b skulle block 7 vara samma namn som rubrik 7.
      // Provkrok för grindens negativa prov (bara med ?kontroll&prova=vidare-fel, arbetsorder 13): den första länken i
      // rutan "Vill du gå vidare?" får ett avsnitt som inte finns
      if (provaVidare && Array.isArray(a.block)) a.block = a.block.map(b => b.typ === 'vidare' && b.lankar.length
        ? Object.assign({}, b, { lankar: [Object.assign({}, b.lankar[0], { ankare: 'finns-inte' }), ...b.lankar.slice(1)] }) : b);
      // (?kontroll&prova=textlank-fel, 2026-11-11: en länk i löptexten går till en bok som inte finns på avsnittssidan)
      if (provaTextlank && Array.isArray(a.block)) a.block = a.block.map(b => b.typ === 'text' && new RegExp(BOKLANK_INLINE.source).test(b.text)
        ? Object.assign({}, b, { text: b.text.replace(BOKLANK_INLINE, '[$1](#djupdykning-finns-inte)') }) : b);
      if (Array.isArray(a.block)) a.block.forEach((b, j) => {
        // EXEMPEL ({typ: 'exempel', rubrik, stycken: [[rad, …], …]}) och PROVA ({typ: 'prova', rader}): en post per rad
        // (blocktyper.rutarad). Raderna hålls ihop i brytningen (enheter, paginera).
        const pid = b.id || `${a.id}-b${j + 1}`;
        if ((b.typ === 'exempel' && Array.isArray(b.stycken)) || b.typ === 'prova') {
          const rader = b.typ === 'prova' ? b.rader.map(text => ({ text, ny: false }))
            : b.stycken.flatMap((st, si) => st.map((text, ri) => ({ text, ny: si > 0 && ri === 0 })));
          const ruta = { id: pid, slag: b.typ, antal: rader.length };
          rader.forEach((r, k) => poster.push(Object.assign(post({ typ: 'rutarad', slag: b.typ, ruta: pid, rad: k + 1, rubrik: b.rubrik,
            text: r.text, ny: r.ny, forsta: k === 0, sista: k === rader.length - 1, svar: b.typ === 'exempel' && /^Svar:/.test(r.text) }, `${pid}-r${k + 1}`), { ruta })));
        } else if (b.typ === 'uppgift' && UPG_SLUTNA.includes(b.slag) &&
          (b.slag === 'kryss' && Array.isArray(b.delar) ? b.delar.length : b.slag === 'urval' ? Array.isArray(b.alternativ) && b.alternativ.length
            : Array.isArray(b.rader) && b.rader.length)) {
          // En övning (arbetsorder 2026-11-23): en post per rad och Rätta, hållna ihop som en grupp (slag 'uppgift', som en
          // punktlista: se paginera och regelkoll). Lucktextens begrepp står före gruppen, en egen post (som en ruta): på
          // datorn på samma uppslag som meningarna, på mobilen ibland sidan före. Den första raden behåller blockets id,
          // de andra heter …-r2, …-r3 (eller radens eget id), och elevens svar sparas på dem.
          // (kolumn-kryss med flera block, delar: varje blocks text är en egen post i gruppen, …-text1, …-text2; den står
          // med blockets rader och aldrig sist på en sida, se upgDelbar. Raderna numreras genom alla block.)
          // (urvalet, 2026-11-25: en rad per alternativ. Matchningen: begreppen före gruppen, som lucktextens, och en rad per
          // förklaring; en exempelrad (exempel: true) står bland raderna med sitt svar ifyllt och räknas inte.)
          const grupp = { rader: [] }, delar = [];
          if (b.slag === 'lucktext' || b.slag === 'matchning') poster.push(post({ typ: 'uppgiftsord', ord: (b.slag === 'lucktext' ? b.ordbank : b.alternativ) || [],
            fasta: b.slag === 'matchning' ? b.rader.filter(r => r.exempel).map(r => b.alternativ[r.svar]) : [], grupp, uppgift: b }, `${pid}-begrepp`));
          const block = b.slag === 'kryss' && Array.isArray(b.delar) ? b.delar
            : b.slag === 'urval' ? [{ rader: b.alternativ.map((text, i) => ({ text, ratt: (b.svar || []).includes(i) })) }] : [{ kolumner: b.kolumner, staplad: b.staplad, rader: b.rader }];
          const alla = block.reduce((n, del) => n + (del.rader || []).filter(r => !r.exempel).length, 0);
          let nr = 0, texter = 0, exempel = 0;
          block.forEach(del => {
            if (del.text && [].concat(del.text).length) delar.push({ typ: 'uppgiftsdel', text: [].concat(del.text), n: ++texter });
            (del.rader || []).forEach(r => {
              if (r.exempel) { delar.push(Object.assign({}, r, { typ: 'uppgiftsexempel', n: ++exempel })); return; }
              nr++; delar.push(Object.assign({}, r, { typ: 'uppgiftsrad', nr, rad: true, kolumner: del.kolumner, sista: nr === alla },
                del.staplad === true ? { staplad: true } : {}));   // (staplad kryssruta, 2026-11-26: per block)
            });
          });
          delar.push({ typ: 'uppgiftsratta', ogiltigSammaKolumn: !!b.ogiltigSammaKolumn });
          const ruta = { id: pid, slag: 'uppgift', antal: delar.length, uppgift: b };
          delar.forEach((x, k) => poster.push(Object.assign(post(Object.assign(x, { slag: b.slag, grupp, uppgift: b }),
            k === 0 ? pid : x.typ === 'uppgiftsrad' ? x.id || `${pid}-r${x.nr}` : x.typ === 'uppgiftsdel' ? `${pid}-text${x.n}`
              : x.typ === 'uppgiftsexempel' ? `${pid}-exempel${x.n}` : `${pid}-ratta`), { ruta })));
        } else if (b.typ === 'uppgift' && b.slag === 'citat' && Array.isArray(b.rader) && b.rader.length) {
          // En citerad ingång (arbetsorder 2026-11-24): en post där den står i uppgiften. Med flera stycken (2026-11-25,
          // Media): en post per stycke, hållna ihop som en grupp (slag 'citat') – helt på en sida om citatet ryms, annars
          // delat mellan styckena med minst två på varje sida (paginera, som en punktlista som inte ryms; regelkoll).
          // Rubriken står med det första stycket och källan med det sista. Det första behåller blockets id, de andra …-s2, …-s3.
          const n = b.rader.length;
          if (n < 2) poster.push(post({ typ: 'uppgiftscitat', rubrik: b.rubrik, rader: b.rader, kalla: b.kalla, uppgift: b }, pid));
          else {
            const ruta = { id: pid, slag: 'citat', antal: n };
            b.rader.forEach((x, k) => poster.push(Object.assign(post({ typ: 'uppgiftscitat', rubrik: k ? null : b.rubrik, rader: [x],
              kalla: k === n - 1 ? b.kalla : null, forsta: k === 0, sista: k === n - 1, uppgift: b }, k ? `${pid}-s${k + 1}` : pid), { ruta })));
          }
        } else if (b.typ === 'uppgift' && b.slag === 'tabell' && Array.isArray(b.rader) && b.rader.length) {
          // Uppgiftens tabell (2026-11-25, Media): en post där den står i uppgiften – rubriken, texten, tabellen och
          // källraden delas aldrig (som uppgiftens bild)
          poster.push(post({ typ: 'uppgiftstabell', rubrik: b.rubrik, text: b.text, rubriker: b.rubriker, rader: b.rader, kalla: b.kalla, uppgift: b }, pid));
        } else if (b.typ === 'uppgift' && b.slag === 'bild' && b.bild) {
          // Uppgiftens bild (arbetsorder 2026-11-24): en post där den står i uppgiften, som texten runt den
          poster.push(post({ typ: 'uppgiftsbild', bild: b.bild, uppgift: b }, pid));
        } else if (b.typ === 'uppgift' && b.slag === 'oppen') {
          // En öppen uppgift: skrivmodellen och svarsrutan, två poster (blockets id är svarsrutans – elevens svar); båda
          // hela block, som aldrig delas. Uppslaget (väg 3), till:
          //   'uppslag' (Joachims layout 2026-11-25, standard för öppna uppgifter): uppgiftstexten börjar på en vänstersida
          //     (avsnittets till), skrivmodellen flödar direkt efter – utan sidbrytning, så det står aldrig en tom sida
          //     mellan text och modell – och hamnar på högersidan bredvid, och svarsrutan börjar på ny sida: efter
          //     modellen på högersidan är det nästa uppslag; är texten längre än en sida och modellen hamnar på en
          //     vänstersida står svarsrutan på högersidan bredvid den. Efter svarsrutan kan en utfyllnadssida bli kvar.
          //   {skrivmodell, svar} ('vanster' eller 'hoger'): var och en börjar på ny sida, på den sidan av uppslaget.
          const till = b.till === 'uppslag' ? { svar: true } : b.till || {};
          const bryt = (x, n) => x && poster.push(post(Object.assign({ typ: 'sidbrytning' }, x === true ? {} : { till: x }), `${pid}-till-${n}`));
          if (b.till === 'uppslag' && !a.till) a.till = 'vanster';
          if (Array.isArray(b.skrivmodell) && b.skrivmodell.length) {
            bryt(till.skrivmodell, 'modell');
            poster.push(post({ typ: 'uppgiftsmodell', delar: b.skrivmodell, uppgift: b }, `${pid}-modell`));
          }
          bryt(till.svar, 'svar');
          // Svaret över uppslaget (2026-11-29): två poster, vänsterfältet (blockets id – det eleven redan skrivit) och
          // högerfältet med knappen (…-forts). Fälten är så höga (bok.css, efter sidans höjd) att de inte ryms på samma
          // sida, så högerfältet står alltid på sidan efter; utan uppslag är högerfältet dolt och båda står ihop, som förut.
          if (b.ettFalt) poster.push(post(Object.assign({}, b, { typ: 'uppgiftssvar', uppgift: b }), pid));
          else {
            const falt = {};
            poster.push(post(Object.assign({}, b, { typ: 'uppgiftssvar', uppgift: b, svarsdel: 1, falt }), pid));
            poster.push(post(Object.assign({}, b, { typ: 'uppgiftssvar', uppgift: b, svarsdel: 2, falt, id: `${b.id || pid}-forts` }), `${pid}-forts`));
          }
        } else if (b.typ === 'punkter' && Array.isArray(b.punkter) && b.punkter.length > 1) {
          // En punktlista (arbetsorder 16, 2026-11-11): en post per punkt, hållna ihop som en grupp – listan står hel på
          // en sida om den ryms, och delas bara mellan två punkter om den är högre än sidan (IV C: Sammanfattningens
          // "Det viktigaste" ryms inte). Den första punkten behåller listans id (läsplatsen), de andra heter …-p2, …-p3.
          // Marginalerna är desamma som i en hel lista (bok.css), så att höjden och brytningen inte ändras.
          const ruta = { id: pid, slag: 'punkter', antal: b.punkter.length };
          b.punkter.forEach((x, k) => poster.push(Object.assign(post({ typ: 'punktdel', punkt: x, forsta: k === 0,
            sista: k === b.punkter.length - 1 }, k ? `${pid}-p${k + 1}` : pid), { ruta })));
        } else if (b.typ === 'rader' && Array.isArray(b.rader) && b.rader.length > 1) {
          // Rader i följd (arbetsorder 21, 2026-11-12): en post per rad, hållna ihop som en grupp – som ett exempel får
          // de delas mellan raderna bara enligt 40 %-regeln (sidan före blir annars tunn), aldrig mitt i ett mellanled
          // (bundenRad: en uträkning hör till raden före). V A Fördjupning: stycket om klacken och elefanten. Den första
          // raden behåller blockets id (läsplatsen), de andra heter …-r2, …-r3. Marginalen bara under den sista (bok.css).
          const ruta = { id: pid, slag: 'rader', antal: b.rader.length };
          b.rader.forEach((x, k) => poster.push(Object.assign(post({ typ: 'raddel', text: x, ny: false, forsta: k === 0,
            sista: k === b.rader.length - 1 }, k ? `${pid}-r${k + 1}` : pid), { ruta })));
        } else poster.push(post(b, pid));
      });
      else (a.sidor || []).forEach((s, si) => {
        if (s.titel && (!si || s.titel !== a.sidor[si - 1].titel)) poster.push(post({ typ: 'rubrik', text: s.titel }, `${a.id}-${si + 1}-0`));
        (s.block || []).forEach((b, bi) => poster.push(post(b.typ === 'rubrik' ? Object.assign({}, b, { typ: 'underrubrik' }) : b, `${a.id}-${si + 1}-${bi + 1}`)));
      });
      if (!poster.some(p => !p.fot && p.typ !== 'avsnittsstart')) throw new Error(`${fil}: avsnittet ”${a.titel}” har inget innehåll`);
      a.poster = poster;
    });
    return data;
  }
  const harInnehall = (id, t = textId) => { const d = nivadata[bokNyckel(t, id)]; return !!(d && d.avsnitt.length); };
  const nivaNamn = id => (info.nivaer.concat(SLAG.map(s => s.niva)).find(n => n.id === id) || { namn: id }).namn;
  // Nivån som en text öppnas på: den valda om texten har den, annars standardnivån eller den första med innehåll.
  const nivaFor = t => [nivaId, info.standardniva, ...nivaerFor(t).map(n => n.id)].find(x => x && harInnehall(x, t)) || null;

  function byggBok(id, t = textId) {
    const nyck = bokNyckel(t, id);
    if (bocker[nyck]) return bocker[nyck];
    const avsnitt = nivadata[nyck].avsnitt, bok = { id: nyck, niva: id, text: t, avsnitt, delar: [], ankare: new Map(), brytningar: {} };
    avsnitt.forEach((a, i) => {
      const poster = a.poster.slice();
      if (i === avsnitt.length - 1 && info.upphov) poster.push({ typ: 'upphov', id: 'upphov', avsnitt: a });
      poster.forEach(p => { p.vidVisning = p.vidVisning || []; });
      bok.delar.push({ avsnitt: a, poster, enheter: enheter(poster) });
      // Adresserna (#…) pekar på en rubrik: avsnittets id för dess början, avsnitt-id-n för dess n:te rubrik
      bok.ankare.set(a.id, poster[0]);
      poster.filter(p => p.typ === 'rubrik').forEach((p, k) => { p.ankare = `${a.id}-${k + 1}`; bok.ankare.set(p.ankare, p); });
    });
    bok.poster = bok.delar.flatMap(d => d.poster);
    return (bocker[nyck] = bok);
  }
  const iFlodet = p => !p.fot && p.typ !== 'sidbrytning';
  const postFor = (bok, x) => x && (bok.ankare.get(x) || bok.poster.find(p => p.id === x)) || null;

  // Grupper som inte delas mellan sidor: rubrikerna + nästa block; ett stycke + figurerna, formlerna och exemplen
  // direkt efter (delVid: där gruppen får delas om stycket och figuren inte ryms på en sida); länken i foten och
  // upphovsraden följer med gruppen före. {typ: 'sidbrytning'} gör att nästa grupp börjar på ny sida.
  function enheter(poster) {
    const ut = [];
    let i = 0, bryt = false;
    while (i < poster.length) {
      if (poster[i].typ === 'sidbrytning') { bryt = true; i++; continue; }
      const u = { poster: [], brytFore: bryt, rubrik: poster[i].typ === 'rubrik', delVid: null };
      bryt = false;
      while (i < poster.length && RUBRIKER.includes(poster[i].typ)) u.poster.push(poster[i++]);
      if (i < poster.length && poster[i].ruta) {
        // en EXEMPEL- eller PROVA-ruta: alla dess rader i en grupp (en grupp som är högre än sidan delas i paginera)
        const r = poster[i].ruta;
        u.ruta = r;
        while (i < poster.length && poster[i].ruta === r) u.poster.push(poster[i++]);
      } else if (i < poster.length && iFlodet(poster[i]) && poster[i].typ !== 'upphov') {
        const forsta = poster[i++];
        u.poster.push(forsta);
        if (forsta.typ === 'text' && i < poster.length && MED_STYCKET.includes(poster[i].typ)) {
          u.delVid = u.poster.length;
          while (i < poster.length && MED_STYCKET.includes(poster[i].typ)) u.poster.push(poster[i++]);
        }
      }
      while (i < poster.length && (poster[i].fot || poster[i].typ === 'upphov')) u.poster.push(poster[i++]);
      ut.push(u);
    }
    return ut;
  }

  function satsNiva(id) {
    nivaId = id;
    aktuell = null; sidor = [];                  // bryts när boken visas (layout), efter sidmåttet
    if (!ddFor(textId)) lager.spara(nyckel('niva'), id);   // en djupdykning ändrar inte elevens nivå
  }

  // Sidhuvudets text: avsnittets nummer och namn. Numret sätts i Garamond (span.nr), där 1 inte liknar ett I.
  const bokTitlar = t => { const x = textInfo(t); return [x.titel, x.undertitel]; };
  const sidhuvud = s => s.typ === 'omslag' ? 'Omslag' : s.typ === 'innehall' ? bokTitlar(s.bok.text).filter(Boolean).join(' · ')
    : (s.avsnitt.nummer ? `${s.avsnitt.nummer} · ` : '') + (s.avsnitt.kort || s.avsnitt.titel);
  const sidhuvudNoder = s => s.avsnitt && s.avsnitt.nummer
    ? [h('span', { class: 'nr' }, s.avsnitt.nummer), ' · ', symText(s.avsnitt.kort || s.avsnitt.titel)] : [symText(sidhuvud(s))];

  // En sidas element. Blockens element flyttas hit; har de flyttats sedan (en ny brytning) byggs sidan om.
  function sidElement(s) {
    const inne = h('div', { class: 'sidinnehall' }), fot = h('footer', { class: 'sidfot' });
    if (s.typ === 'innehall') inne.append(...innehallssida(s.bok, s.brytning));
    // Länken ut till hjälpmedlen står i sidans fot, var i sidan den än är skriven: en tyst rad under texten.
    else s.poster.forEach(p => { const e = postElement(p, s.bok); if (e) (p.fot ? fot : inne).append(e); });
    return h('article', { class: 'sida' + (s.typ === 'innehall' ? ' innehallssida' : '') + (fot.childNodes.length ? ' har-fot' : ''),
      'data-nr': s.nr, 'aria-label': `Sida ${s.nr}` },
      // Sidnumret står i sidhuvudets yttre hörn, som i en tryckt bok; foten är fri för länken till hjälpmedlen.
      h('header', { class: 'sidhuvud' }, h('span', { class: 'sh-namn' }, sidhuvudNoder(s)), h('span', { class: 'sh-folio' }, s.nr)),
      inne,
      fot.childNodes.length > 0 && fot,
      h('div', { class: 'mer-hint', 'aria-hidden': 'true' }, '▾ mer längre ner på sidan'));
  }
  function byggSida(s) {
    if (s.el && s.flytt === flytt) return s.el;
    s.el = sidElement(s);
    s.flytt = flytt;
    s.el.querySelector('.sidinnehall').addEventListener('scroll', () => markeraMer(s), { passive: true });
    return s.el;
  }

  function innehallssida(bok, r) {
    const [titel, undertitel] = bokTitlar(bok.text);
    return [
      h('div', { class: 'titelblock', 'data-post': 'innehall' },
        info.overrad && h('p', { class: 'overrad' }, info.overrad),
        h('h1', { class: 'boktitel' }, symText(titel), undertitel && h('span', { class: 'undertitel' }, undertitel))),
      h('h2', { class: 'innehall-rubrik' }, 'Innehåll'),
      innehallslista(bok, r)
    ];
  }

  // Som i en tryckt bok står bara huvudrubrikerna i förteckningen: avsnitten (Inledning, de numrerade avsnitten,
  // Sammanfattning), med sidan där avsnittet börjar. ###-rubrikerna står bara i texten (Joachims beslut 2026-11-04).
  function innehallslista(bok, r) {
    const tocKnapp = (till, klass, ...inne) => h('button', { type: 'button', class: 'toc-knapp ' + klass, 'data-till': till },
      inne, h('span', { class: 'toc-prickar', 'aria-hidden': 'true' }), h('span', { class: 'toc-sida' }, till));
    return h('ol', { class: 'toc' }, bok.delar.map(d => {
      const a = d.avsnitt, k = tocKnapp(r.postSida.get(d.poster.find(iFlodet)).nr, 'toc-a', h('span', { class: 'toc-nr' }, a.nummer || ''),
        h('span', { class: 'toc-titel', html: symboler(inline(a.titel, false)) }));
      k.dataset.avsnitt = a.id;
      return h('li', null, k);
    }));
  }

  /* ---------- Omslaget: som i musikvideorna ----------
   * Filmernas omslag (1800-talet/verktyg/bok.py: closed_book_fysik och fysiktemat, bara läst) ritat i SVG:
   * midnattsblått band med prägling i koppar (ram, hörnprickar, överrad, titel och linje), rutnät och skala i
   * ljusblått, undertiteln i ljust tryck, kapitlets motiv (Bok.illustration) och upphovet. Måtten är filmens:
   * omslaget är 1036 enheter högt (filmens pixlar) och bredden följer sidans form, så texterna står på filmens
   * baslinjer i alla storlekar. Ryms titeln inte på en rad blir den två balanserade rader, som i filmen; på ett
   * smalare omslag (mobil) krymper motivet. Filmens tygstruktur är inte med.
   * Omslaget är sida 0: före innehållsförteckningen och utanför brytningen, så sidnumren är desamma som utan omslag.
   * Data: kapitlets kapitel.js (överrad, titel, illustration, upphov) och textens namn som undertitel – eller
   * delkapitlets omslag.undertitel, där {text} blir textens namn ('Repetition: {text}'). */
  const OMSLAG_H = 1036;
  const OMSLAG = { band: '#162040', koppar: '#ce8250', kopparLjus: '#f4be8e', kopparMork: '#040816', ljusbla: '#96c4ec', text: '#e8ecf2' };
  const OMSLAGET = { typ: 'omslag', nr: 0, ankare: 'omslag', poster: [] };
  let omslagNr = 0, matDuk = null;
  // (en stödbok har inget omslag: den hör inte till kapitlet)
  const harOmslag = (t = textId) => !!kapitel && !(extraFor(t) && !extraFor(t).slag.omslag);
  const forstaSida = () => harOmslag() ? 0 : 1;
  const sida = n => n === 0 ? OMSLAGET : sidor[n - 1];
  // En fristående bok: överraden efter slaget ("Djupdykning", "Nästa steg") och bokens titel som undertitel
  function omslagsdata(t = textId) {
    const mall = (info.omslag && info.omslag.undertitel) || '{text}', dd = ddFor(t);
    return { overrad: dd ? dd.slag.overrad : kapitel.overrad, titel: kapitel.titel,
      undertitel: dd ? (dd.boktitel || dd.titel) : mall.replace('{text}', textInfo(t).titel),
      illustration: kapitel.illustration, upphov: kapitel.upphov || info.upphov };
  }
  // Textens bredd i omslagets enheter, med filmens spärrning (tracking: lika mycket efter varje tecken utom det sista)
  function textBredd(text, storlek, typsnitt, sparr) {
    const c = matDuk || (matDuk = document.createElement('canvas').getContext('2d'));
    c.font = `${storlek}px "${typsnitt}"`;
    return c.measureText(text).width + sparr * Math.max(0, [...text].length - 1);
  }
  const fallande = (fran, till, d) => Array.from({ length: Math.floor((fran - till) / d) + 1 }, (_, i) => fran - i * d);
  // En rad i den största storleken som ryms, annars två rader (helst balanserade, eller efter ett kolon).
  function radbryt(text, bredd, typsnitt, enRad, tvaRader, sparr = () => 0, efterKolon = false) {
    const w = (t, s) => textBredd(t, s, typsnitt, sparr(s));
    for (const s of enRad) if (w(text, s) <= bredd) return { rader: [text], storlek: s };
    const ord = text.split(' ');
    const delningar = s => ord.slice(1).map((_, k) => [ord.slice(0, k + 1).join(' '), ord.slice(k + 1).join(' ')])
      .sort((a, b) => Math.abs(w(a[0], s) - w(a[1], s)) - Math.abs(w(b[0], s) - w(b[1], s)));
    // efter ett kolon ("Repetition:" ensam på första raden) hellre än i en mindre storlek, ned till 30 (16 px på mobilen)
    const kolon = efterKolon ? ord.findIndex(o => o.endsWith(':')) : -1;
    if (kolon >= 0 && kolon < ord.length - 1) {
      const d = [ord.slice(0, kolon + 1).join(' '), ord.slice(kolon + 1).join(' ')];
      for (const s of fallande(tvaRader[0], 30, 2)) if (Math.max(w(d[0], s), w(d[1], s)) <= bredd) return { rader: d, storlek: s };
    }
    for (const s of tvaRader) {
      const ryms = delningar(s).filter(d => Math.max(w(d[0], s), w(d[1], s)) <= bredd);
      if (ryms.length) return { rader: ryms[0], storlek: s };
    }
    const s = tvaRader[tvaRader.length - 1];      // ryms inte ens så: grinden mäter omslaget och säger till
    return { rader: ord.length > 1 ? delningar(s)[0] : [text], storlek: s };
  }

  function omslagElement() {
    const g = aktuell.g, d = omslagsdata();
    const nyck = [geoNyckel(g), textId, typsnittKlara, d.overrad, d.undertitel].join('|');
    if (OMSLAGET.el && OMSLAGET.nyckel === nyck) return OMSLAGET.el;
    const H = OMSLAG_H, W = Math.round(H * g.sb / g.sh), id = 'omslag' + (++omslagNr), o = OMSLAG;
    const r1 = v => Math.round(v * 10) / 10;
    // Filmens mått, i omslagets enheter (filmens omslag börjar 22 px ned i bilden): ryggen 44, ramen 52 innanför kanten
    const fx0 = 44 + 52, fx1 = W - 52, fy0 = 52, fy1 = H - 52, cx = (fx0 + fx1) / 2;
    const T = radbryt(d.titel.toUpperCase(), fx1 - fx0 - 110, 'Marcellus SC', fallande(108, 60, 4), fallande(88, 60, 4), s => 8 * s / 108);
    const sparrT = 8 * T.storlek / 108;
    const titelY = T.rader.map((_, k) => 140 + Math.max(T.storlek, 104) + 14 + k * T.storlek * 1.02);
    const linjeY = titelY[titelY.length - 1] + 38;
    const U = d.undertitel ? radbryt(d.undertitel, fx1 - fx0 - 60, 'Marcellus', fallande(50, 42, 2), fallande(46, 34, 2), undefined, true) : null;
    const underY = U ? U.rader.map((_, k) => linjeY + 72 + k * U.storlek * 1.18) : [linjeY + 72];
    const topp = Math.max(underY[underY.length - 1] + 44, 448), yb = 878;
    // text-anchor middle räknar spärrningen efter sista tecknet: flytta tillbaka en halv spärrning
    const text = (x, y, t, typsnitt, storlek, sparr = 0, attr = '') => `<text x="${r1(x + sparr / 2)}" y="${r1(y)}" font-family="${typsnitt}" ` +
      `font-size="${r1(storlek)}"${sparr ? ` letter-spacing="${r1(sparr)}"` : ''} text-anchor="middle" ${attr}>${esc(t)}</text>`;
    // Präglingen: ram, hörn, överrad, titel och linjen – i tre lager: skugga, ljuskant och kopparn
    const folie = `<rect x="${fx0}" y="${fy0}" width="${fx1 - fx0}" height="${fy1 - fy0}" fill="none" stroke="currentColor" stroke-width="3"/>` +
      `<rect x="${fx0 + 12}" y="${fy0 + 12}" width="${fx1 - fx0 - 24}" height="${fy1 - fy0 - 24}" fill="none" stroke="currentColor" stroke-width="1.2"/>` +
      [[fx0, fy0], [fx1, fy0], [fx0, fy1], [fx1, fy1]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="currentColor"/>`).join('') +
      (d.overrad ? text(cx, 140, d.overrad.toUpperCase(), 'Marcellus SC', 30, 7, 'fill="currentColor"') : '') +
      T.rader.map((t, k) => text(cx, titelY[k], t, 'Marcellus SC', T.storlek, sparrT, 'fill="currentColor"')).join('') +
      `<line x1="${r1(cx - 190)}" y1="${r1(linjeY)}" x2="${r1(cx + 190)}" y2="${r1(linjeY)}" stroke="currentColor" stroke-width="2.5"/>` +
      `<circle cx="${r1(cx)}" cy="${r1(linjeY)}" r="8" fill="currentColor"/>`;
    // Rutnätet (32 enheter) och millimeterskalan längs vänstra kanten – svagt, som tryck i bandet
    let nat = '';
    for (let x = fx0 + 24; x < fx1 - 12; x += 32) nat += `M${x} ${fy0 + 24}V${fy1 - 24}`;
    for (let y = fy0 + 24; y < fy1 - 12; y += 32) nat += `M${fx0 + 24} ${y}H${fx1 - 24}`;
    let skala = '';
    for (let k = 0; k <= 40; k++) skala += `M${fx0 + 26} ${fy0 + 120 + k * 18}h${k % 5 ? 11 : 22}`;
    // Motivet i filmens bredd (792), krympt om omslaget är smalare, från toppen ned till marken
    const MB = 792, s = Math.min(1, (fx1 - fx0) / MB), ill = illustrationer[d.illustration];
    let motiv = '';
    if (ill) {
      try { motiv = `<g class="omslag-motiv" transform="translate(${r1(cx - MB * s / 2)} ${r1(topp)}) scale(${Math.round(s * 1000) / 1000})">${ill({ hojd: (yb - topp) / s, id })}</g>`; }
      catch (e) { anmal(`omslaget: illustrationen ”${d.illustration}” kunde inte ritas: ${e.message}`); }
    }
    const upphov = d.upphov ? `${d.upphov.namn}  ·  © ${d.upphov.ar}`.replace(/ /g, ' ') : '';
    const svg = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">` +
      `<defs><linearGradient id="${id}-ljus" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".045"/>` +
      `<stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>` +
      `<linearGradient id="${id}-rygg"><stop offset="0" stop-opacity=".4"/><stop offset=".3" stop-opacity=".24"/><stop offset=".6" stop-opacity=".1"/><stop offset="1" stop-opacity="0"/></linearGradient>` +
      `<clipPath id="${id}-yta"><rect x="${fx0 + 14}" y="${fy0 + 14}" width="${fx1 - fx0 - 28}" height="${fy1 - fy0 - 28}"/></clipPath>` +
      `<filter id="${id}-sudd" x="-2%" y="-2%" width="104%" height="104%"><feGaussianBlur stdDeviation="1.6"/></filter></defs>` +
      `<rect width="${W}" height="${H}" fill="${o.band}"/><rect width="${W}" height="${H}" fill="url(#${id}-ljus)"/>` +
      `<rect width="44" height="${H}" fill="url(#${id}-rygg)"/><rect x="44" width="3" height="${H}" opacity=".35"/>` +
      `<g clip-path="url(#${id}-yta)"><path d="${nat}" stroke="${o.ljusbla}" stroke-width="1" opacity=".07" fill="none"/>` +
      `<path d="${skala}" stroke="${o.ljusbla}" stroke-width="1.5" opacity=".22" fill="none"/>${motiv}</g>` +
      `<g color="${o.kopparMork}" opacity=".8" transform="translate(2 2)" filter="url(#${id}-sudd)">${folie}</g>` +
      `<g color="${o.kopparLjus}" opacity=".5" transform="translate(-1 -1)">${folie}</g><g color="${o.koppar}" class="omslag-folie" data-ram="${fx0 + 12} ${fy0 + 12} ${fx1 - 12} ${fy1 - 12}">${folie}</g>` +
      (U ? U.rader.map((t, k) => text(cx, underY[k], t, 'Marcellus', U.storlek, 0, `fill="${o.text}" class="omslag-under"`)).join('') : '') +
      (upphov ? text(cx, 950, upphov, 'Marcellus', 24, 1, `fill="${o.ljusbla}" opacity=".62" class="omslag-upphov"`) : '') +
      `</svg>`;
    // Skärmläsaren får texten en gång, i vanlig stavning
    const las = [d.overrad, d.titel, d.undertitel, d.upphov && `${d.upphov.namn}, © ${d.upphov.ar}`].filter(Boolean);
    OMSLAGET.el = h('article', { class: 'sida omslag', 'data-nr': 0, 'aria-label': 'Omslag' },
      h('div', { class: 'omslag-bild', 'data-post': 'omslag', html: svg }),
      h('div', { class: 'sr-only' }, las.map(t => h('p', null, t))));
    OMSLAGET.nyckel = nyck;
    return OMSLAGET.el;
  }

  /* ---------- Storlek: uppslag på dator, en sida i taget på mobil ---------- */

  // Sidans mått och textstorlek för en scen på B0 × H0. Samma uträkning på skärmen och i kontrolläget.
  function geometri(B0, H0, mobil) {
    const pad = mobil ? 0 : PAD, marginal = mobil ? 0 : MARGINAL;
    const B = B0 - 2 * pad - 2 * marginal, H = H0 - 2 * pad;
    const upp = !mobil && B >= UPPSLAG_MIN_B && H >= UPPSLAG_MIN_H && B / H >= UPPSLAG_MIN_KVOT;
    let sb, sh;
    // Sidan får hela höjden; är bredden det som begränsar blir sidan smalare (ned till KVOT_MIN) i stället för lägre.
    if (upp) { sh = Math.min(H, B / 2 / KVOT_MIN); sb = Math.min(B / 2, sh * KVOT_MAX); }
    else if (mobil) { sb = B; sh = H; }
    else { sh = H; sb = Math.min(B, Math.max(sh * KVOT, 640)); }
    // Textstorleken följer sidans höjd och format (se TEXT_PER_HOJD), så att en sida rymmer lika mycket i alla
    // storlekar. Bara vid taket (26 px) eller golvet (15 px) kan en sida behöva rullas.
    const format = Math.pow(Math.min(sb / sh, 0.9) / 0.9, TEXT_BREDD_EXP);
    const fs = mobil ? 16.5 : Math.max(15, Math.min(26, TEXT_PER_HOJD * sh * format));
    return { sb, sh, fs, uppslag: upp };
  }
  function sattStorlek(el, g) {
    el.classList.toggle('g-uppslag', !!g.uppslag);     // (bok.css: det öppna svaret över uppslaget, 2026-11-29)
    el.style.setProperty('--sb', g.sb.toFixed(1) + 'px');
    el.style.setProperty('--sh', g.sh.toFixed(1) + 'px');
    el.style.setProperty('--fs', g.fs.toFixed(2) + 'px');
  }

  function layout() {
    smal = matchMedia(MOBIL).matches;
    ui.app.classList.toggle('smal', smal);
    (smal ? ui.toppNiva : ui.lasHoger).append(ui.niva);
    const r = ui.scen.getBoundingClientRect();
    const g = geometri(r.width, r.height, smal);
    uppslag = g.uppslag;
    sattStorlek(ui.scen, g);
    ui.lasRemsa.style.width = Math.round((uppslag ? 2 : 1) * g.sb) + 'px';
    // Nytt sidmått: boken bryts om, och läsplatsen (ett block) behålls
    const b = bryt(byggBok(nivaId), g);
    sattBildB(b.bildB);                            // bildfigurernas bredd för det här sidmåttet (bildMatt)
    if (b !== aktuell) {
      aktuell = b;
      flytt++;            // en sparad brytning (ett annat sidmått) tas fram: dess sidor byggs om, blockens element flyttas dit
      sidor = b.sidor;
      tillbaka = null;
      byggRemsa();
      if (oppen) nr = sidaFor(plats);
    }
    // Innehållsförteckningen ska alltid rymmas på sida 1, också när avsnitt läggs till (passaInnehall).
    const e = byggSida(sidor[0]);
    if (ui.scen.contains(e)) passaInnehall(e);
    else { const m = h('div', { class: 'matning' }, e); ui.scen.append(m); passaInnehall(e); m.remove(); }
  }

  // Bara innehållsförteckningen krymper sin text (ned till 70 %) tills den får plats. Alla andra sidor har bokens storlek.
  function passaInnehall(e) {
    const inne = e.querySelector('.sidinnehall');
    e.style.setProperty('--toc-skala', 1);
    // Första gissningen ur hur mycket som inte får plats; sedan i små steg
    let skala = Math.max(0.7, Math.min(1, Math.floor(40 * inne.clientHeight / inne.scrollHeight) / 40 + 0.025));
    if (skala < 1) e.style.setProperty('--toc-skala', skala);
    while (skala > 0.7 && inne.scrollHeight - inne.clientHeight > 1) {
      skala = Math.round((skala - 0.025) * 1000) / 1000;
      e.style.setProperty('--toc-skala', skala);
    }
  }

  /* ---------- Brytningen: strömmen av block → sidor, efter sidmåttet ----------
   * Reglerna: ingen sida slutar med en rubrik; ett stycke delas inte (står det ensamt och är högre än sidan kan sidan
   * rullas, och kontrolläget säger till); en figur, formel eller ett exempel står på samma sida som stycket före –
   * ryms de inte tillsammans på en sida, eller skulle sidan före stycket då bli tunn (under 40 %), stannar stycket
   * och figuren står först på nästa sida (figuren delas aldrig); Inledning, huvudtext och
   * Sammanfattning (varje avsnitt) börjar på ny sida; en rubrik börjar ny sida om mindre än en tredjedel av sidan är
   * kvar (den mjuka idéregeln); {typ: 'sidbrytning'} ger ny sida. Textstorleken ändras aldrig för att få plats.
   * Blir en sida mitt i ett avsnitt tunn tar den sista gruppen från sidan före, om den ryms där (balansen).
   * Alla block mäts i en spalt i ett enda layoutvarv; sedan packas grupperna med räkning. Nära 40 %-gränsen avgör en
   * riktig sida; i kontrolläget provas varje sida i en riktig sida (ryms den inte går den sista gruppen vidare), och den
   * brytningen ska vara densamma som elevens. Brytningen sparas per sidmått. */

  /* Bildfigurens storlek i texten: högst BILD_ANDEL av sidhöjden tillsammans med bildtexten, högst spaltens bredd, i
   * bildens proportioner (bredd och hojd i data). Räknas ur data och sidmåttet – inte ur den laddade bilden – så att
   * brytningen är densamma innan och efter att bilden laddats. Ett läsvarv (spaltens bredd och bildtextens höjd, som
   * inte beror på bilden), sedan sätts bredden (--bild-b) på varje figur. Bredderna sparas med brytningen (bildB) och
   * sätts igen när brytningen används (layout), eftersom samma element används för alla sidmått. */
  const BILD_ANDEL = 0.35;
  // (order 39, Geografibok, Joachims beslut 2027-01-01) stor: true i data: bilden fyller spaltens bredd, högst
  // BILD_ANDEL_STOR av sidhöjden med bildtexten. För kartor där namnen ska gå att läsa utan att bilden förstoras.
  const BILD_ANDEL_STOR = 0.8;
  function bildMatt(figurer_, g) {
    const ut = new Map();
    if (!figurer_.length) return ut;
    figurer_.forEach(e => e.style.removeProperty('--bild-b'));
    const las = figurer_.map(e => {
      const cap = e.querySelector('figcaption');
      return { e, spalt: e.clientWidth, cap: cap ? cap.getBoundingClientRect().height + parseFloat(getComputedStyle(cap).marginTop) : 0 };
    });
    for (const { e, spalt, cap } of las) {
      const kvot = +e.dataset.bredd / +e.dataset.hojd;
      const hojd = Math.max(0, Math.min(spalt / kvot, (e.dataset.stor ? BILD_ANDEL_STOR : BILD_ANDEL) * g.sh - cap));
      ut.set(e, Math.floor(10 * Math.min(spalt, hojd * kvot)) / 10);
    }
    sattBildB(ut);
    return ut;
  }
  function sattBildB(m) { if (m) m.forEach((b, e) => e.style.setProperty('--bild-b', b + 'px')); }

  const TUNN = 0.4;                                   // en sida som är mindre fylld än så är tunn
  const NARA = 24;                                    // px: så nära 40 %-gränsen avgör en riktig sida
  const geoNyckel = g => `${g.sb.toFixed(1)}x${g.sh.toFixed(1)}x${g.fs.toFixed(2)}`;
  function bryt(bok, g) {
    const k = geoNyckel(g);
    if (bok.brytningar[k]) return bok.brytningar[k];
    const r = paginera(bok, g);
    if (typsnittKlara) bok.brytningar[k] = r;         // före typsnitten är mätningen preliminär (görs om, se nedan)
    return r;
  }

  /* ---------- Vänster- och högersidor: efterpasset (väg 3, Joachims order 2026-11-24) ----------
   * En sida kan behöva börja på en viss sida av uppslaget: ett avsnitt med till ('vanster' eller 'hoger') och
   * {typ: 'sidbrytning', till} (övningskomponenten lägger dem mellan skrivmodell och svarsruta). Efterpasset körs när
   * sidorna är färdigbrutna, bara i en bok som har till och bara när uppslag visas (paginera, sist). Det flyttar inget
   * innehåll: hamnar en sida på fel sida av uppslaget läggs en utfyllnadssida före den, som bara bär "Fortsätter på
   * nästa sida" och räknas till sidan före (avsnittet före i innehållsförteckningen). Och på en högersida där avsnittet
   * fortsätter på nästa uppslag står samma rad längst ned. Sid-utjämningen (packningen, balansen, 40 %-regeln,
   * exempelregeln, uppslagsregeln och grupperingen) är orörd: ett block med till står alltid efter en sidbrytning, och
   * en sådan grupp flyttar utjämningen redan aldrig. Gränsen: en utfyllnadssida flyttar sidorna efter den ett steg, så
   * en bok med till får inte ha figurer eller formler (uppslagsregeln) – strukturkoll stoppar det. */
  const FORTSATTER = 'Fortsätter på nästa sida';
  const harTill = bok => bok.harTill !== undefined ? bok.harTill
    : (bok.harTill = bok.avsnitt.some(a => a.till) || bok.poster.some(p => p.typ === 'sidbrytning' && p.b && p.b.till));
  // den sida av uppslaget som sidan s ska börja på: avsnittets till på dess första sida, annars sidbrytningen före sidan
  const tillFor = (bok, s) => {
    if (s.typ === 'innehall' || s.utfyllnad) return null;
    if (s.forsta && s.avsnitt.till) return s.avsnitt.till;
    const d = bok.delar.find(dd => dd.avsnitt === s.avsnitt), p0 = s.poster.find(iFlodet), fore = d && p0 && d.poster[d.poster.indexOf(p0) - 1];
    return fore && fore.typ === 'sidbrytning' && fore.b && fore.b.till || null;
  };
  const tillagdPost = (typ, avsnitt, id) => ({ typ, b: { typ }, id, avsnitt, tillagd: true, vidVisning: [] });
  function uppslagsstyrning(bok, sidor, postSida) {
    // (provkrok för grindens negativa prov, bara med ?kontroll&prova=till-fel: den första utfyllnadssidan läggs inte in)
    let hoppa = kontroll && /[?&]prova=till-fel(&|$)/.test(location.search);
    for (let j = 1; j < sidor.length; j++) {
      const s = sidor[j], till = tillFor(bok, s);
      if (!till || (till === 'vanster') === ((j + 1) % 2 === 1)) continue;       // udda sidnummer: vänstersida
      if (hoppa) { hoppa = false; continue; }
      const P = sidor[j - 1], n = sidor.filter(x => x.utfyllnad && x.avsnitt === P.avsnitt).length + 1;
      const post = tillagdPost('utfyllnad', P.avsnitt, `${P.avsnitt.id}-utfyllnad-${n}`);
      sidor.splice(j, 0, { bok, avsnitt: P.avsnitt, poster: [post], enheter: [{ poster: [post] }], utfyllnad: true, sist: true });   // (sist: får vara kort)
      j++;
    }
    // "Fortsätter på nästa sida" längst ned på en högersida, när avsnittet (uppgiften) fortsätter på nästa uppslag
    sidor.forEach((s, j) => {
      const n = sidor[j + 1];
      if ((j + 1) % 2 || !n || s.utfyllnad || n.utfyllnad || s.typ === 'innehall' || n.avsnitt !== s.avsnitt) return;
      s.poster = s.poster.concat(tillagdPost('fortsatter', s.avsnitt, `${s.avsnitt.id}-fortsatter-${j + 1}`));
    });
    // Sidnummer, sidan för varje post och adresserna räknas om: en utfyllnadssida har adressen från sidan före
    postSida.clear();
    sidor.forEach((x, j) => {
      x.nr = j + 1;
      x.poster.forEach(p => postSida.set(p, x));
      if (x.utfyllnad) x.ankare = sidor[j - 1].ankare;
    });
  }
  blocktyper.utfyllnad = () => h('p', { class: 'b-utfyllnad' }, FORTSATTER);
  // (längst ned på sidan, i luften under texten: tar ingen höjd från sidan, se bok.css)
  blocktyper.fortsatter = () => h('p', { class: 'b-fortsatter' }, FORTSATTER);

  // strikt (kontrolläget): varje sida provas i en riktig sida
  function paginera(bok, g, strikt = kontroll) {
    const t0 = performance.now();
    flytt++;
    const vard = h('div', { class: 'matning' });
    sattStorlek(vard, g);
    document.body.append(vard);
    const pad = el => { const cs = getComputedStyle(el); return parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom); };
    // Sidans plats för text, utan och med fot (länken till hjälpmedlen). Foten mäts med just den länkrad som står på
    // sidan (2026-11-11): Sammanfattningens rad (Öva · Självskattning · Elevbok · Musikvideo) kan vara två rader hög,
    // det sista numrerade avsnittets (Öva · Självskattning) en. Förut mättes alla fötter med bokens första rad.
    const skal = fotPost => {
      const inne = h('div', { class: 'sidinnehall' });
      const el = h('article', { class: 'sida' + (fotPost ? ' har-fot' : '') },
        h('header', { class: 'sidhuvud' }, h('span', { class: 'sh-namn' }, 'X'), h('span', { class: 'sh-folio' }, '1')), inne,
        fotPost && h('footer', { class: 'sidfot' }, postElement(fotPost, bok).cloneNode(true)));
      vard.append(el);
      return inne.clientHeight - pad(inne);
    };
    const kap0 = skal(null), kapAvFot = new Map();
    const fotNyckel = p => p.typ === 'lank' ? lankTill(p.b).join(',') : p.id;          // samma rad: samma mått
    const kapPerPost = new Map();                      // (svaret sparas per post: kap anropas mycket ofta i brytningen)
    const kapForFot = p => { let v = kapPerPost.get(p); if (v !== undefined) return v;
      const k = fotNyckel(p); if (!kapAvFot.has(k)) kapAvFot.set(k, skal(p)); v = kapAvFot.get(k); kapPerPost.set(p, v); return v; };
    const fotPoster = bok.poster.filter(p => p.fot);
    const kapFot = fotPoster.length ? Math.min(...fotPoster.map(kapForFot)) : kap0;    // (den minsta: rapporten nedan)
    // Spalten: alla block i sidans bredd, mätta i ett varv
    // (spalten fylls innan den sätts in, så att blocken läggs in i ett svep)
    const kinne = h('div', { class: 'sidinnehall', style: 'flex: none; overflow: visible' });
    const flode = bok.poster.filter(iFlodet);
    kinne.append(...flode.map(p => postElement(p, bok)));
    vard.append(h('article', { class: 'sida', style: 'height: auto' }, kinne));
    // Bildfigurernas bredd för det här sidmåttet (bildMatt, Geografibok), innan blocken mäts
    const bildB = bildMatt(flode.map(p => p.el).filter(e => e && e.classList.contains('b-bild') && e.dataset.bredd), g);
    const bas = kinne.getBoundingClientRect().top, matt = new Map();
    flode.forEach(p => { const rr = p.el.getBoundingClientRect(); matt.set(p, { top: rr.top - bas, bottom: rr.bottom - bas }); });
    // Spalten behövs inte mer (måtten är sparade): utan den lägger webbläsaren bara ut den sida som provas, inte hela
    // bokens spalt varje gång (2026-11-08: det mesta av brytningens tid). Blocken flyttas ut till sidorna som förut.
    kinne.parentNode.remove();
    // Höjden för block i följd på en sida: från det första till det sista (det sista har ingen marginal under, bok.css)
    const hojd = ps => { const f = ps.filter(p => matt.has(p)); if (!f.length) return 0; return matt.get(f[f.length - 1]).bottom - matt.get(f[0]).top; };
    const kap = ps => { for (let i = ps.length - 1; i >= 0; i--) if (ps[i].fot) return kapForFot(ps[i]); return kap0; };   // foten står sist
    // En sida provas i en riktig sida: får den plats, och hur fylld blir den?
    const prova = s => {
      const el = sidElement(s); vard.append(el);
      const inne = el.querySelector('.sidinnehall'), barn = [...inne.children];
      s.over = inne.scrollHeight - inne.clientHeight > 1 ? inne.scrollHeight - inne.clientHeight : 0;
      const topp = inne.getBoundingClientRect().top + parseFloat(getComputedStyle(inne).paddingTop);
      s.fyll = barn.length ? (barn[barn.length - 1].getBoundingClientRect().bottom - topp) / (inne.clientHeight - pad(inne)) : 0;
      el.remove();
      return s.over;
    };

    // En stängd sida: provas i en riktig sida i kontrolläget, annars räknas fyllnaden. (Före 2026-11-08 provades också
    // en nästan full sida i elevens brytning. Det ändrade aldrig sidindelningen: i 10 202 provade sidor i alla böcker och
    // lägen var räkningen och den riktiga sidan överens om vad som får plats – och en nästan full sidas fyllnad används
    // inte i elevens brytning. Kontrolläget provar varje sida och kräver att elevens brytning blir densamma. Det var en
    // fjärdedel av brytningens tid.)
    const mat = s => {
      if (strikt) return prova(s);
      s.over = 0; s.fyll = hojd(s.poster) / kap(s.poster); return 0;
    };

    const sidor = [{ typ: 'innehall', bok, avsnitt: INNEHALL, poster: [] }];
    const packa = (d, villkor, delaEx) => {
      const E = d.enheter.map(u => Object.assign({}, u, { folj: villkor.has(u.poster[0]) }));
      const ny = forsta => { const s = { bok, avsnitt: d.avsnitt, poster: [], enheter: [], forsta }; sidor.push(s); return s; };
      const fran = sidor.length;
      let s = ny(true), i = 0;
      // Är sidan s utan nästa grupp tunn (under 40 %)? Nära gränsen (inom NARA) avgör en riktig sida, som i kontrollen
      // av tunna sidor; mätningen sparas (fyllFore), så att regelkontrollen kan se att en delning var tillåten.
      const tunnUtan = () => {
        const hh = hojd(s.poster), k = kap(s.poster);
        if (hh < TUNN * k) return true;
        if (hh >= TUNN * k + NARA) return false;
        prova(s); s.fyllFore = s.fyll; return s.fyll < TUNN;
      };
      for (;;) {
        if (i < E.length) {
          let u = E[i];
          // Ett EXEMPEL som inte ryms på en sida (arbetsorder 11) får brytas – bara mellan raderna: en grupp per rad, och
          // den sista raden (Svar) i samma grupp som raden före, så att den aldrig står ensam på en ny sida. Rubrikerna
          // före exemplet följer den första raden. Ett exempel som ryms står helt på en sida; en PROVA-ruta delas aldrig.
          // (En punktlista som inte ryms delas likadant, mellan punkterna, arbetsorder 16.)
          if (u.ruta && ['exempel', 'punkter', 'uppgift', 'citat'].includes(u.ruta.slag) && !u.radvis && hojd(u.poster) > kap(u.poster)) {
            const f = u.poster.findIndex(p => p.ruta), l = u.poster.map(p => !!p.ruta).lastIndexOf(true), rader = u.poster.slice(f, l + 1), delar = [];
            // (en punktlista: också de två första punkterna ihop – minst två punkter på varje sida, arbetsorder 31)
            // (ett citat som en punktlista: mellan styckena, minst två på varje sida – 2026-11-25, Media)
            // (en övning, arbetsorder 2026-11-23: bara där övningen får delas, se upgDelbar)
            if (u.ruta.slag === 'uppgift') rader.forEach((p, k) => { if (k && !upgDelbar(rader, k)) delar[delar.length - 1].push(p); else delar.push([p]); });
            else rader.forEach((p, k) => { if ((k === rader.length - 1 || (k === 1 && ['punkter', 'citat'].includes(u.ruta.slag))) && delar.length) delar[delar.length - 1].push(p); else delar.push([p]); });
            delar[0].unshift(...u.poster.slice(0, f));
            delar[delar.length - 1].push(...u.poster.slice(l + 1));          // länken i foten, upphovet
            E.splice(i, 1, ...delar.map((ps, k) => Object.assign({}, u, { poster: ps, radvis: true, brytFore: k ? false : u.brytFore, rubrik: k ? false : u.rubrik, delVid: null })));
            u = E[i];
          }
          // 40 %-regeln väger tyngre än att hålla ett EXEMPEL helt (arbetsorder 13, 2026-11-08): ett exempel som ryms på
          // en sida men inte efter det som redan står på sidan, och som annars lämnar sidan under 40 %, delas mellan
          // raderna – så många rader som ryms här, resten först på nästa sida. Bara före en rad som inte hör ihop med
          // raden före (bundenRad: aldrig före Svar, aldrig mitt i ett mellanled). Finns ingen sådan plats står
          // exemplet helt på nästa sida, som förut.
          // (Bara ett exempel i delaEx: en sida som står kvar tunn efter balansen, se nedan – annars packas allt som förut.)
          // (Rader i följd delas likadant, arbetsorder 21.)
          // (En punktlista likadant, arbetsorder 31: bara mellan två punkter, och minst två punkter på varje sida.)
          if (u.ruta && ['exempel', 'rader', 'punkter', 'uppgift'].includes(u.ruta.slag) && !u.radvis && !u.folj && s.enheter.length && !u.brytFore && delaEx.has(u.ruta.id) &&
            hojd(s.poster.concat(u.poster)) > kap(s.poster.concat(u.poster)) && tunnUtan()) {
            const f = u.poster.findIndex(p => p.ruta), rader = u.poster.filter(p => p.ruta), lista = u.ruta.slag === 'punkter';
            let vid = -1;
            for (let k = 1; k < rader.length; k++) {
              if (u.ruta.slag === 'uppgift' ? !upgDelbar(rader, k) : lista ? k < 2 || rader.length - k < 2 : bundenRad(rader[k], rader[k - 1])) continue;
              const fore = s.poster.concat(u.poster.slice(0, f + k));
              if (hojd(fore) <= kap(fore)) vid = f + k; else break;
            }
            if (vid > 0) {
              E.splice(i, 1, Object.assign({}, u, { poster: u.poster.slice(0, vid), radvis: true, delVid: null }),
                Object.assign({}, u, { poster: u.poster.slice(vid), radvis: true, brytFore: true, delad: true, rubrik: false, delVid: null }));
              u = E[i];
            }
          }
          // Regelkonflikten: ryms inte stycket och figuren på en tom sida delas gruppen – figuren börjar nästa sida.
          // Står flera figurer efter stycket stannar så många som ryms med det; gruppen delas före den första som
          // inte ryms (två foton efter ett stycke: stycket och det första fotot ihop, det andra på nästa sida).
          const hoger = g.uppslag && sidor.length % 2 === 0;        // sidan s är en högersida (nr = sidor.length)
          if (u.delVid !== null && hojd(u.poster) > kap(u.poster) && !(u.folj && hoger && s.enheter.length)) {
            let vid = u.delVid;
            while (vid + 1 < u.poster.length && MED_STYCKET.includes(u.poster[vid + 1].typ) &&
              hojd(u.poster.slice(0, vid + 1)) <= kap(u.poster.slice(0, vid + 1))) vid++;
            // (står det kvar figurer med stycket får den delen fortfarande delas enligt 40 %-regeln nedan; resten
            // behöver då ingen egen sida – den ryms ändå inte med stycket, men får följa en figur som flyttats fram)
            E.splice(i, 1, Object.assign({}, u, { poster: u.poster.slice(0, vid), delVid: vid > u.delVid ? u.delVid : null }),
              { poster: u.poster.slice(vid), brytFore: vid === u.delVid, delad: vid === u.delVid, skild: true, rubrik: false, delVid: null });
            u = E[i];
          }
          // …och om sidan annars skulle bli under 40 % fylld: då stannar stycket här och figuren börjar nästa sida.
          // Nära gränsen (inom NARA) avgör en riktig sida, som i kontrollen av tunna sidor; mätningen sparas
          // (fyllFore), så att regelkontrollen kan se att delningen var tillåten.
          const forDel = u.delVid !== null && u.poster.slice(0, u.delVid);
          if (forDel && !u.folj && s.enheter.length && !u.brytFore && hojd(s.poster.concat(u.poster)) > kap(s.poster.concat(u.poster)) &&
            hojd(s.poster.concat(forDel)) <= kap(s.poster.concat(forDel)) && tunnUtan()) {
            E.splice(i, 1, Object.assign({}, u, { poster: forDel, delVid: null }),
              { poster: u.poster.slice(u.delVid), brytFore: true, delad: true, skild: true, fyrtio: true, rubrik: false, delVid: null });
            u = E[i];
          }
          const med = s.poster.concat(u.poster);
          const nySida = s.enheter.length && (u.brytFore || hojd(med) > kap(med) ||
            (u.rubrik && kap(s.poster) - hojd(s.poster) < kap(s.poster) / 3));
          if (!nySida) { s.enheter.push(u); s.poster.push(...u.poster); i++; continue; }
          if (u.folj) s.forFigur = true;              // sidan blir kvar när stycket följer figuren: får vara tunn
        }
        // Sidan stängs. Räkningen är exakt (samma bredd, sista blockets marginal är borttagen); i kontrolläget provas sidan
        // i en riktig sida, och ryms den inte där går de sista grupperna vidare (minst en blir kvar).
        while (mat(s) && s.enheter.length > 1) { const u = s.enheter.pop(); s.poster.length -= u.poster.length; i--; }
        if (i >= E.length) break;
        s = ny(false);
      }
      s.sist = true;                                  // sista sidan i avsnittet: får vara kort
      // Balansen: packningen är girig, så en sida blir tunn (under 40 %) när nästa grupp inte får plats. Då tar den
      // den sista gruppen från sidan före, om gruppen ryms och sidan före inte själv blir tunn. En grupp som börjar
      // efter en sidbrytning eller en delad figur (brytFore) står kvar först på sin sida. Avgörs med räkningen och
      // marginalen NARA, så att elevens snabba brytning och kontrollägets provade blir samma vid 40-procentsgränsen.
      const tunn = ps => hojd(ps) < TUNN * kap(ps) + NARA;
      // Sidan före får inte själv bli tunn. Nära gränsen (inom NARA) avgör en riktig sida, som vid delningen av stycke
      // och figur (tunnUtan): båda brytningarna mäter då likadant (2026-11-04, III C Djupdykning – sidan före hade blivit
      // 44 %, men räkningen med marginalen kallade den tunn och den efter blev 37 %).
      const tunnKvar = ps => {
        const hh = hojd(ps), k = kap(ps);
        if (hh < TUNN * k) return true;
        if (hh >= TUNN * k + NARA) return false;
        const prov = { bok, avsnitt: d.avsnitt, poster: ps };
        prova(prov); return prov.fyll < TUNN;
      };
      // Sidan före en sidbrytning får vara tunn och lämnas; sidan före en figur som delats från sitt stycke balanseras
      // (2026-11-05, III D Djupdykning på mobilen: hissarna staplade är 63 % av sidan, så stycket före stod ensamt, 32 %).
      for (let j = fran + 1; j < sidor.length; j++) {
        const t = sidor[j], P = sidor[j - 1], nasta = sidor[j + 1];
        if (t.sist || !tunn(t.poster) || (nasta && nasta.avsnitt === t.avsnitt && nasta.enheter[0].brytFore && !nasta.enheter[0].delad)) continue;
        const u = P.enheter[P.enheter.length - 1];
        if (P.enheter.length < 2 || u.brytFore || t.enheter[0].brytFore) continue;
        const ihop = u.poster.concat(t.poster), kvar = P.poster.slice(0, P.poster.length - u.poster.length);
        if (hojd(ihop) > kap(ihop) - NARA || tunnKvar(kvar)) continue;
        P.enheter.pop(); P.poster = kvar; t.enheter.unshift(u); t.poster = ihop;
        if (mat(t) || mat(P)) {                       // ryms inte i en riktig sida: tillbaka
          t.enheter.shift(); t.poster = t.poster.slice(u.poster.length); P.enheter.push(u); P.poster = P.poster.concat(u.poster);
          mat(t); mat(P);
          continue;
        }
        aterforena(t, sidor[j + 1]);
      }
      // (också där ingen balans behövdes: en 40 %-delning vars sida före stycket inte är tunn)
      for (let j = fran; j < sidor.length - 1; j++) aterforena(sidor[j], sidor[j + 1]);
    };
    // Stycket sist på sidan t och dess figur först på sidan n (delad av 40 %-regeln): är t utan stycket inte tunn, och
    // ryms stycket med det som står på n, flyttas stycket till n. Ryms det inte i en riktig sida: tillbaka.
    const aterforena = (t, n) => {
      if (!n || n.avsnitt !== t.avsnitt || !n.enheter[0] || !n.enheter[0].fyrtio || t.enheter.length < 2) return;
      const st = t.enheter[t.enheter.length - 1], kvar = t.poster.slice(0, t.poster.length - st.poster.length), ihop = st.poster.concat(n.poster);
      const tunnK = ps => { const hh = hojd(ps), k = kap(ps); if (hh < TUNN * k) return true; if (hh >= TUNN * k + NARA) return false;
        const prov = { bok, avsnitt: t.avsnitt, poster: ps }; prova(prov); return prov.fyll < TUNN; };
      if (hojd(ihop) > kap(ihop) || tunnK(kvar)) return;
      t.enheter.pop(); t.poster = kvar; n.enheter.unshift(st); n.poster = ihop; n.enheter[1] = Object.assign({}, n.enheter[1], { brytFore: false, fyrtio: false });
      if (mat(n) || mat(t)) {
        n.enheter.shift(); n.enheter[0] = Object.assign({}, n.enheter[0], { brytFore: true, fyrtio: true }); n.poster = n.poster.slice(st.poster.length);
        t.enheter.push(st); t.poster = t.poster.concat(st.poster); mat(n); mat(t);
      }
    };
    // Uppslagsregeln (Joachims order 8, 2026-11-07; bara när två sidor syns samtidigt, dvs. på datorn): en figur står
    // på samma uppslag som stycket före den – stycket på vänstersidan och figuren på högersidan går bra. Hamnar stycket
    // på en högersida och figuren först på nästa uppslag följer stycket (och rubrikerna före det) med figuren till nästa
    // sida: figuren vid stycket går före 40 %-regeln, och balansen får sedan försöka fylla sidan som blev kvar. Står
    // stycket först på sin sida (det kan inte flyttas utan att sidan blir tom) står det kvar som förut: ett undantag,
    // som kontrolläget varnar för. Avsnittet packas om tills inget sådant fall återstår. (Ett steg som först krympte
    // figuren högst 15 % togs bort samma dag: det löste 0 av 15 fall och kunde ge text under 14 px – Joachims beslut.)
    const undantag = [];
    const uppslagNr = nr => nr % 2 ? nr : nr - 1;
    // Är en färdig sida tunn (under 40 %)? Som kontrollen av tunna sidor: nära gränsen (inom NARA) avgör en riktig sida.
    const tunnSida = t => {
      const hh = hojd(t.poster), k = kap(t.poster);
      if (hh < TUNN * k) return true;
      if (hh >= TUNN * k + NARA) return false;
      const prov = { bok, avsnitt: t.avsnitt, poster: t.poster }; prova(prov); return prov.fyll < TUNN;
    };
    // de delade figurerna i avsnittet som står på ett annat uppslag än stycket: [index för figurens sida, stycket, figuren]
    // (en FORMEL följer samma regel som en figur, arbetsorder 11)
    const skilda = fran => sidor.slice(fran + 1).map((T, n) => [fran + 1 + n, T]).filter(([j, T]) => T.enheter[0] && T.enheter[0].skild &&
      MED_UPPSLAG.includes(T.enheter[0].poster[0].typ) && sidor[j - 1].avsnitt === T.avsnitt && uppslagNr(j) !== uppslagNr(j + 1))
      .map(([j, T]) => [j, sidor[j - 1].enheter[sidor[j - 1].enheter.length - 1], T.enheter[0]]);
    for (const d of bok.delar) {
      const fran = sidor.length, villkor = new Set();      // grupper (första posten) där stycket följer figuren
      const delaEx = new Set();                                // exempel (rutans id) som får delas enligt 40 %-regeln
      for (let varv = 0; ; varv++) {
        sidor.length = fran;
        packa(d, villkor, delaEx);
        let nytt = false;
        // Exempelregeln (arbetsorder 13): står en sida kvar tunn efter balansen, och börjar nästa sida med ett helt EXEMPEL
        // (inte efter en sidbrytning), packas avsnittet om med det exemplet delbart (packa). Där balansen redan fyllde
        // sidan hålls exemplet helt. (Rader i följd, arbetsorder 21, och punktlistor, arbetsorder 31, likadant – VI A
        // Enkel: "Örat och hörseln" började med en sida på 29 %, och listan med sex punkter stod hel på nästa.)
        if (!provaExempelHelt && varv < 6) for (let j = fran; j < sidor.length - 1; j++) {
          const t = sidor[j], n = sidor[j + 1], u = n.enheter[0];
          if (t.sist || t.forFigur || n.avsnitt !== t.avsnitt || !u || !u.ruta || !['exempel', 'rader', 'punkter', 'uppgift'].includes(u.ruta.slag) || u.radvis || u.brytFore || delaEx.has(u.ruta.id)) continue;
          if (provaListaHel && u.ruta.slag === 'punkter') continue;
          if (tunnSida(t)) { delaEx.add(u.ruta.id); nytt = true; }
        }
        if (g.uppslag) for (const [j, U, F] of skilda(fran)) {
          const P = sidor[j - 1], fore = P.poster.slice(0, P.poster.length - U.poster.length);
          if (varv < 6 && fore.some(iFlodet) && !villkor.has(U.poster[0])) { villkor.add(U.poster[0]); nytt = true; }
        }
        if (!nytt) break;
      }
      // det som står kvar med stycket först på sin sida: undantag (allt annat är ett brott i kontrollen)
      if (g.uppslag) skilda(fran).forEach(([j, U]) => { const P = sidor[j - 1]; if (!P.poster.slice(0, P.poster.length - U.poster.length).some(iFlodet)) undantag.push(j + 1); });
    }
    // Provkrok för grindens negativa prov (bara med ?kontroll&prova=rubrik-sist): en rubrik flyttas sist på sidan före
    if (provaRubrikSist) {
      const s = sidor.find((x, j) => j > 1 && x.poster[0] && x.poster[0].typ === 'rubrik' && sidor[j - 1].avsnitt === x.avsnitt && x.poster.length > 1);
      if (s) { const fore = sidor[sidor.indexOf(s) - 1]; fore.poster.push(s.poster.shift()); }
    }
    // Provkrokar för de nya rutornas regler (arbetsorder 11; bara med ?kontroll&prova=…): en post och det som står efter
    // den på sidan flyttas först på nästa sida i samma avsnitt – en formel från sitt stycke, halva exemplet, raden Svar
    // ensam, den sista raden i en PROVA-ruta. Brytningsreglerna (regelkoll) och grinden ska ge rött.
    if (provaRuta) {
      const flytta = (s, p) => { const j = sidor.indexOf(s), t = sidor[j + 1], k = s.poster.indexOf(p);
        if (!t || t.avsnitt !== s.avsnitt || k < 1) return false; t.poster.unshift(...s.poster.splice(k)); return true; };
      const rader = s => { const m = new Map(); s.poster.forEach(p => { if (p.ruta) { if (!m.has(p.ruta)) m.set(p.ruta, []); m.get(p.ruta).push(p); } }); return [...m]; };
      const hela = (R, ps) => ps.length === R.antal && ps.length > 1;
      for (const s of sidor.slice(1)) {
        let gjort = false;
        // (en formel vars stycke har minst 40 % av sidan före sig: då är det inte tillåtet att skilja dem, se regelkoll)
        if (provaRuta === 'formel-skild') { const k = s.poster.findIndex((p, i) => { if (p.typ !== 'formel' || i < 2 || s.poster[i - 1].typ !== 'text') return false;
          let st = i - 1; while (st > 0 && RUBRIKER.includes(s.poster[st - 1].typ)) st--;
          return hojd(s.poster.slice(0, st)) >= TUNN * kap(s.poster) + NARA; }); gjort = k > 0 && flytta(s, s.poster[k]); }
        for (const [R, ps] of rader(s)) {
          if (gjort || !hela(R, ps)) continue;
          if (provaRuta === 'exempel-delat' && R.slag === 'exempel') gjort = flytta(s, ps[Math.ceil(ps.length / 2)]);
          if (provaRuta === 'svar-ensam' && R.slag === 'exempel' && ps[ps.length - 1].b.svar) gjort = flytta(s, ps[ps.length - 1]);
          if (provaRuta === 'prova-delad' && R.slag === 'prova') gjort = flytta(s, ps[ps.length - 1]);
          // (arbetsorder 16) en punktlista som ryms delas på mitten
          if (provaRuta === 'punktlista-delad' && R.slag === 'punkter') gjort = flytta(s, ps[Math.ceil(ps.length / 2)]);
          // (arbetsorder 31) den sista punkten i en lista ensam på nästa sida
          if (provaRuta === 'punkt-ensam' && R.slag === 'punkter' && ps.length > 2) gjort = flytta(s, ps[ps.length - 1]);
          // (arbetsorder 13) ett exempel delat före ett mellanled: raden och det som står efter den börjar nästa sida
          if (provaRuta === 'exempel-mellanled' && R.slag === 'exempel') { const k = ps.findIndex((p, j) => j > 0 && !p.b.svar && bundenRad(p, ps[j - 1])); if (k > 0) gjort = flytta(s, ps[k]); }
          // (arbetsorder 21) rader i följd delade före ett mellanled
          if (provaRuta === 'rader-mellanled' && R.slag === 'rader') { const k = ps.findIndex((p, j) => j > 0 && bundenRad(p, ps[j - 1])); if (k > 0) gjort = flytta(s, ps[k]); }
        }
        if (gjort) break;
      }
    }
    const postSida = new Map();
    sidor.forEach((x, j) => {
      x.nr = j + 1;
      x.poster.forEach(p => postSida.set(p, x));
      // Adressen för sidan: den senaste rubriken på eller före sidans första block, annars avsnittets början
      if (x.typ === 'innehall') { x.ankare = 'innehall'; return; }
      const d = bok.delar.find(dd => dd.avsnitt === x.avsnitt), forsta = d.poster.indexOf(x.poster.find(iFlodet));
      const rubrik = d.poster.slice(0, forsta + 1).reverse().find(p => p.ankare);
      x.ankare = rubrik ? rubrik.ankare : x.avsnitt.id;
    });
    if (g.uppslag && harTill(bok)) uppslagsstyrning(bok, sidor, postSida);   // vänster- och högersidor (efterpasset, väg 3)
    const r = { sidor, postSida, matt, kap: kap0, kapFot, g, undantag, bildB };
    sidor[0].brytning = r;
    // Innehållsförteckningen (sida 1) ska rymmas; den krymper själv sin text (passaInnehall). Det prövas bara i den
    // provade brytningen (kontrolläget): elevens brytning använder inte måttet, och sidan anpassas ändå när den visas
    // (layout) – 2026-11-08, en tiondel av brytningens tid.
    if (strikt) {
      const toc = sidElement(sidor[0]); vard.append(toc); passaInnehall(toc);
      const ti = toc.querySelector('.sidinnehall');
      sidor[0].over = ti.scrollHeight - ti.clientHeight > 1 ? ti.scrollHeight - ti.clientHeight : 0;
    }
    vard.remove();
    // En brytning för ett annat sidmått (kontrolläget, tidsprovet) får inte lämna sina bildbredder kvar i boken som visas
    if (aktuell && aktuell !== r) sattBildB(aktuell.bildB);
    // Provkrok för grindens negativa prov (bara med ?kontroll&prova=langsam): brytningen tar 250 ms längre
    if (provaLangsam) { const slut = performance.now() + 250; while (performance.now() < slut); }
    r.ms = Math.round(10 * (performance.now() - t0)) / 10;
    return r;
  }

  // Reglerna prövade på en färdig brytning (kontrolläget och grinden): det som bryter mot dem, och sidor som är tunna.
  function regelkoll(r, bok) {
    const brott = [], tunna = [], varningar = [];
    const uppslagNr = nr => nr % 2 ? nr : nr - 1;
    const forstaPa = s => s.poster.find(iFlodet);
    r.sidor.forEach((s, j) => {
      if (s.typ === 'innehall') return;
      if (s.utfyllnad) return;                       // en utfyllnadssida (efterpasset, väg 3): prövas nedan
      // (raden "Fortsätter på nästa sida", som efterpasset lägger längst ned, räknas inte: tillagd)
      const fl = s.poster.filter(p => iFlodet(p) && p.typ !== 'upphov' && !p.tillagd), sista = fl[fl.length - 1], forsta = fl[0];
      if (sista && RUBRIKER.includes(sista.typ) && fl.length > 1) brott.push(`sida ${s.nr} slutar med en rubrik`);
      const d = bok.delar.find(dd => dd.avsnitt === s.avsnitt);
      if (forsta && MED_STYCKET.includes(forsta.typ)) {
        const fore = d.poster[d.poster.indexOf(forsta) - 1];
        if (fore && fore.typ === 'text' && r.postSida.get(fore) !== s) {
          // Tillåtet bara om stycket och figuren inte ryms tillsammans på en sida, eller om stycket annars hade
          // lämnat sin sida tunn (det som står på sidan före stycket och dess rubriker är under 40 %)
          const ihop = r.matt.get(forsta).bottom - r.matt.get(fore).top;
          const P = r.postSida.get(fore), fl = P.poster.filter(p => r.matt.has(p));
          let start = fl.indexOf(fore);
          while (start > 0 && RUBRIKER.includes(fl[start - 1].typ)) start--;
          const innan = start > 0 ? r.matt.get(fl[start - 1]).bottom - r.matt.get(fl[0]).top : 0;
          // (nära gränsen avgjorde en riktig sida: fyllFore, se paginera)
          if (ihop <= r.kap && innan >= TUNN * r.kap && !(P.fyllFore < TUNN)) brott.push(`sida ${s.nr}: ${forsta.typ} står skild från stycket före, fast de ryms tillsammans`);
        }
      }
      // Uppslagsregeln: figuren (och formeln, arbetsorder 11) och stycket före den på samma uppslag (datorn) / sida (mobilen)
      if (forsta && MED_UPPSLAG.includes(forsta.typ)) {
        // stycket närmast före: bakåt över figurerna, formlerna och exemplen som står mellan
        let k = d.poster.indexOf(forsta) - 1; while (k > 0 && MED_STYCKET.includes(d.poster[k].typ)) k--;
        const fore = d.poster[k], P = fore && fore.typ === 'text' && r.postSida.get(fore);
        if (P && P !== s && (r.g.uppslag ? uppslagNr(P.nr) !== uppslagNr(s.nr) : true)) {
          const text = `sida ${s.nr}: ${forsta.typ === 'formel' ? 'formeln' : 'figuren'} står på ${r.g.uppslag ? 'ett annat uppslag' : 'en annan sida'} än stycket före den (sida ${P.nr})`;
          if (!r.g.uppslag) varningar.push(text + ' – mobilen');
          else if ((r.undantag || []).includes(s.nr)) varningar.push(text + ' – stycket står först på sin sida (undantag)');
          else brott.push(text);
        }
      }
      if (s.forsta && forsta !== d.poster.find(iFlodet)) brott.push(`sida ${s.nr}: avsnittet ”${s.avsnitt.titel}” börjar inte på ny sida`);
      if (j > 1 && r.sidor[j - 1].avsnitt === s.avsnitt && s.forsta) brott.push(`sida ${s.nr}: avsnittet börjar två gånger`);
      const nasta = r.sidor[j + 1], brytEfter = nasta && nasta.avsnitt === s.avsnitt &&
        d.poster[d.poster.indexOf(forstaPa(nasta)) - 1] && d.poster[d.poster.indexOf(forstaPa(nasta)) - 1].typ === 'sidbrytning';
      // (sidan före en utfyllnadssida får vara kort, som sidan före en sidbrytning)
      // (och sidan före en sida som börjar med den öppna uppgiftens skrivmodell: modellen rymdes inte efter texten, 2026-11-25)
      const fn = nasta && forstaPa(nasta);
      if (!s.sist && !brytEfter && !s.forFigur && !(nasta && nasta.utfyllnad) && !(fn && fn.typ === 'uppgiftsmodell') && s.fyll < TUNN) tunna.push(`sida ${s.nr} är bara ${Math.round(100 * s.fyll)} % fylld`);
    });
    // Vänster- och högersidor (efterpasset, väg 3): varje sida med till börjar på rätt sida av uppslaget, och en
    // utfyllnadssida står bara där den behövs – aldrig utan uppslag, aldrig två i rad, alltid före en sida med till
    if (harTill(bok)) r.sidor.forEach((s, j) => {
      const till = tillFor(bok, s);
      if (r.g.uppslag && till && (till === 'vanster') !== (s.nr % 2 === 1)) brott.push(`sida ${s.nr}: ska börja på en ${till === 'vanster' ? 'vänster' : 'höger'}sida`);
      if (!s.utfyllnad) return;
      if (!r.g.uppslag) brott.push(`sida ${s.nr}: en utfyllnadssida utan uppslag`);
      if (r.sidor[j - 1].utfyllnad) brott.push(`sida ${s.nr}: två utfyllnadssidor i rad`);
      if (!r.sidor[j + 1] || !tillFor(bok, r.sidor[j + 1])) brott.push(`sida ${s.nr}: en utfyllnadssida som inte behövs`);
    });
    bok.poster.forEach((p, j) => {
      if (p.typ !== 'sidbrytning') return;
      const efter = bok.poster.slice(j + 1).find(iFlodet), s = efter && r.postSida.get(efter);
      if (s && forstaPa(s) !== efter && efter.avsnitt === p.avsnitt) brott.push(`sida ${s.nr}: blocket efter en sidbrytning börjar inte sidan`);
    });
    // Rutorna (arbetsorder 11): en PROVA-ruta är hel; ett EXEMPEL som ryms på en sida står helt på en sida, och ett som
    // delas (högre än sidan) delas mellan raderna så att raden Svar aldrig står ensam på en ny sida.
    const rutor = new Map();
    bok.poster.forEach(p => { if (p.ruta) { if (!rutor.has(p.ruta)) rutor.set(p.ruta, []); rutor.get(p.ruta).push(p); } });
    for (const [R, ps] of rutor) {
      const sid = [...new Set(ps.map(p => r.postSida.get(p)))].filter(Boolean);
      if (sid.length < 2) continue;
      // (rader i följd, arbetsorder 21: som ett exempel – "exemplet" i meddelandena blir "raderna")
      const nrs = sid.map(x => x.nr).join('–'), rubrik = R.slag === 'exempel' ? ` ”${renText(ps[0].b.rubrik)}”` : R.slag === 'rader' ? ` (rader i följd, ${ps[0].id})` : '';
      if (R.slag === 'prova') { brott.push(`sida ${nrs}: PROVA-rutan är delad`); continue; }
      // ett citat (2026-11-25, Media) delas bara om det inte ryms på en sida, och då med minst två stycken på varje sida
      if (R.slag === 'citat') {
        sid.forEach(x => { if (ps.filter(p => r.postSida.get(p) === x).length < 2) brott.push(`sida ${x.nr}: citatet har bara ett stycke på sidan`); });
        // (som brytningen: med rubrikerna före citatet, och med sidfotens plats om en fot följer det)
        let f = bok.poster.indexOf(ps[0]);
        while (f > 0 && RUBRIKER.includes(bok.poster[f - 1].typ)) f--;
        const efter = bok.poster.slice(bok.poster.indexOf(ps[ps.length - 1]) + 1).find(p => p.fot || iFlodet(p));
        if (r.matt.get(ps[ps.length - 1]).bottom - r.matt.get(bok.poster[f]).top <= (efter && efter.fot ? r.kapFot : r.kap)) brott.push(`sida ${nrs}: citatet är delat, fast det ryms på en sida`);
        continue;
      }
      // en punktlista (arbetsorder 16) delas bara om den inte ryms på en sida
      // (som brytningen: med rubrikerna före listan, och med sidfotens plats om en fot följer listan)
      // (en övning, arbetsorder 2026-11-23: som en punktlista, men bara raderna räknas – Rätta är ingen rad)
      if (R.slag === 'punkter' || R.slag === 'uppgift') {
        const vad = R.slag === 'uppgift' ? 'övningen' : 'punktlistan', raknas = R.slag === 'uppgift' ? p => p.b.rad : () => true;
        // (arbetsorder 31) minst två punkter på varje sida som listan står på (flervalet: en rad, se upgMinst)
        const minst = R.slag === 'uppgift' ? upgMinst(ps[0]) : 2;
        sid.forEach(x => { if (ps.filter(p => r.postSida.get(p) === x && raknas(p)).length < minst) brott.push(`sida ${x.nr}: ${vad} har bara ${R.slag === 'uppgift' ? 'en rad' : 'en punkt'} på sidan`); });
        // (kolumn-kryss med block: ett blocks text står aldrig sist på en sida, skild från sina rader)
        if (R.slag === 'uppgift') sid.forEach(x => { const pa = ps.filter(p => r.postSida.get(p) === x);
          if (pa.length && pa[pa.length - 1].typ === 'uppgiftsdel') brott.push(`sida ${x.nr}: ett blocks text i övningen står sist på sidan`); });
        let f = bok.poster.indexOf(ps[0]);
        while (f > 0 && RUBRIKER.includes(bok.poster[f - 1].typ)) f--;
        const efter = bok.poster.slice(bok.poster.indexOf(ps[ps.length - 1]) + 1).find(p => p.fot || iFlodet(p));
        // upphovsraden sist i boken följer med gruppen före (grupperna ovan), alltså med listan – räkna den också
        // (2026-11-12: utan den sa kontrollen "delad fast den ryms" om "Det viktigaste" i III B Enkel, 1366×768)
        const upph = bok.poster.slice(bok.poster.indexOf(ps[ps.length - 1]) + 1).find(p => !p.fot);
        const slut = upph && upph.typ === 'upphov' && r.matt.has(upph) ? upph : ps[ps.length - 1];
        const ihop = r.matt.get(slut).bottom - r.matt.get(bok.poster[f]).top;
        // Ryms den får den delas bara enligt 40 %-regeln (arbetsorder 31, som ett exempel): det som står före listan och
        // rubrikerna före den på dess första sida är under 40 % (nära gränsen avgjorde en riktig sida: fyllFore), och
        // listan ryms inte hel efter det
        const kapL = efter && efter.fot ? r.kapFot : r.kap;
        if (ihop <= kapL) {
          const P = r.postSida.get(ps[0]), fl = P.poster.filter(p => r.matt.has(p));
          let start = fl.indexOf(ps[0]);
          while (start > 0 && RUBRIKER.includes(fl[start - 1].typ)) start--;
          const innan = start > 0 ? r.matt.get(fl[start - 1]).bottom - r.matt.get(fl[0]).top : null;
          const allt = r.matt.get(slut).bottom - r.matt.get(fl[0]).top;
          if (innan === null || !(innan < TUNN * r.kap || P.fyllFore < TUNN) || allt <= kapL) brott.push(`sida ${nrs}: ${vad} är delad, fast den ryms på en sida`);
        }
        continue;
      }
      const ihop = r.matt.get(ps[ps.length - 1]).bottom - r.matt.get(ps[0]).top;
      if (ihop <= Math.min(r.kap, r.kapFot)) {
        // Ett exempel som ryms får delas bara enligt 40 %-regeln (arbetsorder 13): det som står före exemplet och
        // rubrikerna före det på dess första sida är under 40 % (nära gränsen avgjorde en riktig sida: fyllFore) – och
        // aldrig mitt i ett mellanled eller före raden Svar (bundenRad)
        const P = r.postSida.get(ps[0]), fl = P.poster.filter(p => r.matt.has(p));
        let start = fl.indexOf(ps[0]);
        while (start > 0 && RUBRIKER.includes(fl[start - 1].typ)) start--;
        const innan = start > 0 ? r.matt.get(fl[start - 1]).bottom - r.matt.get(fl[0]).top : null;
        if (innan === null || !(innan < TUNN * r.kap || P.fyllFore < TUNN)) brott.push(`sida ${nrs}: exemplet${rubrik} är delat, fast det ryms på en sida`);
        ps.forEach((p, k) => { if (k && r.postSida.get(p) !== r.postSida.get(ps[k - 1]) && !p.b.svar && bundenRad(p, ps[k - 1]))
          brott.push(`sida ${r.postSida.get(p).nr}: exemplet${rubrik} är delat mitt i ett mellanled`); });
      }
      const sv = ps[ps.length - 1], fore = ps[ps.length - 2];
      if (sv.b.svar && fore && r.postSida.get(sv) !== r.postSida.get(fore)) brott.push(`sida ${r.postSida.get(sv).nr}: raden Svar i exemplet${rubrik} står ensam på en ny sida`);
    }
    return { brott, tunna, varningar };
  }

  /* ---------- Visa och bläddra ---------- */

  function synliga(n) {
    if (!uppslag || n === 0) return [n];         // omslaget står ensamt (på ett uppslag som högersida)
    const v = n % 2 ? n : n - 1;                 // udda sidor till vänster: 1–2, 3–4, …
    return v + 1 <= sidor.length ? [v, v + 1] : [v];
  }

  // riktning: +1/−1 vid ett sidbyte (null: samma sidor ritas om); blad: ett blad vänds (bläddring, inte hopp)
  function rita(riktning, blad = false) {
    if (bladKlar) bladKlar();                    // en pågående vändning blir klar direkt – aldrig en kö
    const gammal = ui.scen.firstElementChild, gamla = gammal && gammal.classList.contains('uppslag') ? [...gammal.children] : [];
    const vis = synliga(nr), med = vis[0] === 0;
    const u = h('div', { class: 'uppslag ' + (uppslag ? 'ar-uppslag' : 'ar-enkel') + (smal ? ' smal' : '') + (med ? ' med-omslag' : '') });
    // Omslaget på ett uppslag: boken är stängd – tomt till vänster (bordet), omslaget till höger. Bläddras det framåt
    // vänds omslaget som ett blad och sida 1–2 öppnas.
    if (uppslag && med) u.append(h('div', { class: 'sida vanstersida fore-omslag', 'aria-hidden': 'true' }));
    vis.forEach((n, i) => {
      const e = n === 0 ? omslagElement() : byggSida(sidor[n - 1]);
      e.classList.toggle('vanstersida', uppslag && i === 0 && n !== 0);
      e.classList.toggle('hogersida', uppslag && (i === 1 || n === 0));
      u.append(e);
    });
    if (uppslag && vis.length === 1 && !med) u.append(h('div', { class: 'sida hogersida tom-sida', 'aria-hidden': 'true' }));
    // Bladvändning vid bläddring; vid ett hopp (innehållet, en länk, Home/End) bara den korta glidningen
    const rorelse = riktning && vandning === 'blad' && !minskadRorelse();
    const vand = rorelse && blad && gamla.length === u.children.length && !gamla.some(e => u.contains(e));
    if (rorelse && !vand) u.classList.add(riktning > 0 ? 'in-framat' : 'in-bakat');
    ui.scen.replaceChildren(u);
    vis.forEach(n => passaEtiketter(sida(n).el));
    if (vand) vandBlad(gamla, u, riktning);
    if (riktning !== null) vis.forEach(n => { const inne = sida(n).el.querySelector('.sidinnehall'); if (inne) inne.scrollTop = 0; });
    // (sidorna som ritades, inte numren: hinner boken bytas före nästa bildruta – en länk till en annan bok – finns
    // numren kanske inte längre)
    const ritade = vis.map(sida);
    requestAnimationFrame(() => ritade.forEach(s => markeraMer(s)));
    uppdateraLage(vis, riktning !== null);
  }

  // Bildpilarnas etiketter är aldrig mindre än 14 px på skärmen (Joachims order 2026-11-04). figurer.js ritar dem 18
  // enheter höga i figurens 440 enheter; när fotot skalas ner (ett stående foto, en smal sida) växer etiketten och
  // pilarnas tjocklek i figurens enheter (--bp-k, bok.css), så att de syns lika stora. Figurens storlek, och därmed
  // brytningen, ändras inte.
  const ETIKETT_MIN = 14;
  function passaEtiketter(rot) {
    if (!rot) return;
    rot.querySelectorAll('svg[data-bildpilar]').forEach(s => {
      // figurens skala: rutan kan vara bredare än bilden (ett stående foto begränsas av höjden och står i mitten)
      const r = s.getBoundingClientRect(), vb = s.viewBox.baseVal;
      if (!r.width || !vb || !vb.width) return;
      const skala = Math.min(r.width / vb.width, r.height / vb.height);
      const k = Math.max(1, Math.ceil(1000 * ETIKETT_MIN / (18 * skala)) / 1000);
      if (s.style.getPropertyValue('--bp-k') !== String(k)) s.style.setProperty('--bp-k', String(k));
    });
  }

  /* Bladvändningen – modellen ur filmernas bok (1800-talet/verktyg/bok.py, turn_frame), det som går lätt i CSS:
   * bladet vrids runt ryggen i perspektiv (rotateY, perspektivet ≈ 5 sidbredder som filmens kamera), med mjuk start
   * och slut, en skugga på sidan under bladet och ett blad som mörknar när det står på högkant.
   * Det nya uppslaget står redan i scenen när vändningen börjar: läsplatsen, adressen och skärmläsaren väntar aldrig.
   * Vändningen spelas i ett eget lager ovanpå scenen (utanför den), som tas bort när den är klar.
   *   Uppslag framåt: den gamla vänstersidan ligger kvar; bladet har den gamla högersidan på framsidan och den nya
   *   vänstersidan på baksidan och vänds från höger till vänster. Bakåt: spegelvänt.
   *   En sida (mobil) framåt: sidan lyfts runt sin vänsterkant och den nya syns under. Bakåt: den förra sidan läggs
   *   ner över den gamla.
   * De gamla sidornas egna element flyttas in i lagret. Den nya sidan på bladet (den står också i scenen) är en kopia
   * utan id; på ett uppslag syns den först när bladet passerat högkant, så att ett foto i den hinner ritas. */
  const BLAD_MS = 340, BLAD_EASE = 'cubic-bezier(.33, 0, .67, 1)';   // ungefär filmens smoothstep
  let bladKlar = null;                                                // gör en pågående vändning klar
  function vandBlad(gamla, u, riktning) {
    const nya = [...u.children], fram = riktning > 0;
    const ram = ui.scenRam.getBoundingClientRect(), r = u.getBoundingClientRect();
    const lager = h('div', { class: 'blad-lager' + (uppslag ? ' blad-uppslag' : ' ar-enkel') + (smal ? ' smal' : ''), 'aria-hidden': 'true' });
    ['--sb', '--sh', '--fs'].forEach(p => lager.style.setProperty(p, ui.scen.style.getPropertyValue(p)));
    Object.assign(lager.style, { left: r.left - ram.left + 'px', top: r.top - ram.top + 'px', width: r.width + 'px', height: r.height + 'px',
      // bladet växer i perspektivet men går aldrig ut över listerna: klipps vid scenens kant
      clipPath: `inset(${ram.top - r.top}px ${r.right - ram.right}px ${r.bottom - ram.bottom}px ${ram.left - r.left}px)` });
    const kopia = el => { const k = el.cloneNode(true); k.querySelectorAll('[id]').forEach(e => e.removeAttribute('id')); return k; };
    const del = (klass, vanster, ...barn) => h('div', { class: klass, style: `left: ${vanster}; width: ${uppslag ? '50%' : '100%'}` }, ...barn);
    const yta = (el, klass) => h('div', { class: 'blad-sida ' + klass }, el, h('div', { class: 'blad-ljus' }));
    let blad, fast = null, skugga, vinkel, ljus;
    if (uppslag) {
      // [vänster, höger]: framåt vänds den gamla högersidan, bakåt den gamla vänstersidan
      const [stilla, vands, under] = fram ? [gamla[0], gamla[1], nya[0]] : [gamla[1], gamla[0], nya[1]];
      fast = del('blad-fast', fram ? '0' : '50%', stilla);
      skugga = del('blad-skugga ' + (fram ? 'mot-hoger' : 'mot-vanster'), fram ? '50%' : '0');
      blad = del('blad ' + (fram ? 'fran-hoger' : 'fran-vanster'), fram ? '50%' : '0', yta(vands, 'fram'), yta(kopia(under), 'bak'));
      vinkel = fram ? ['rotateY(0deg)', 'rotateY(-180deg)'] : ['rotateY(0deg)', 'rotateY(180deg)'];
      ljus = [{ opacity: 0 }, { opacity: .35, offset: .5 }, { opacity: 0 }];
    } else if (fram) {
      skugga = del('blad-skugga mot-hoger', '0');
      blad = del('blad fran-hoger', '0', yta(gamla[0], 'fram'));
      vinkel = ['rotateY(0deg)', 'rotateY(-90deg)'];
      ljus = [{ opacity: 0 }, { opacity: .35 }];
    } else {
      fast = del('blad-fast', '0', gamla[0]);
      skugga = del('blad-skugga mot-hoger', '0');
      blad = del('blad fran-hoger', '0', yta(kopia(nya[0]), 'fram'));
      vinkel = ['rotateY(-90deg)', 'rotateY(0deg)'];
      ljus = [{ opacity: .35 }, { opacity: 0 }];
    }
    lager.append(...[fast, skugga, blad].filter(Boolean));
    ui.scenRam.insertBefore(lager, ui.scen.nextSibling);
    // fill: slutläget står kvar tills lagret tas bort (annars syns det gamla uppslaget en bildruta när den är klar)
    const t = { duration: BLAD_MS, easing: BLAD_EASE, fill: 'forwards' };
    const anim = [blad.animate(vinkel.map(transform => ({ transform })), t),
      skugga.animate([{ opacity: 0 }, { opacity: 1, offset: .5 }, { opacity: 0 }], t),
      ...[...blad.querySelectorAll('.blad-ljus')].map(e => e.animate(ljus, t))];
    let klar = false;
    bladKlar = () => {
      if (klar) return;
      klar = true; bladKlar = null;
      anim.forEach(a => a.cancel());
      lager.remove();
    };
    anim[0].finished.then(() => bladKlar && !klar && bladKlar(), () => {});
  }

  function uppdateraLage(vis, nyttLage) {
    const forsta = sida(vis[0]), sista = sida(vis[vis.length - 1]), omslag = forsta.typ === 'omslag';
    const olika = vis.map(sida).filter((s, i, a) => !i || sidhuvud(s) !== sidhuvud(a[i - 1]));
    const sidor_ = omslag ? 'Omslag' : vis.length > 1 ? `Sida ${vis[0]}–${vis[1]}` : `Sida ${vis[0]}`;
    const sidtext = omslag ? `Omslag, ${sidor.length} sidor` : `${sidor_} av ${sidor.length}`;
    ui.position.replaceChildren(h('span', { class: 'pos-avsnitt' }, omslag ? bokTitlar(textId)[0] : olika.map((s, i) => [i ? ' / ' : '', sidhuvudNoder(s)])),
      h('span', { class: 'pos-skiljetecken' }, ' · '), h('span', { class: 'pos-sida' }, sidtext));
    ui.lasSidtext.replaceChildren(h('span', null, sidor_), h('span', null, omslag ? `${sidor.length} sidor` : `av ${sidor.length}`));
    ui.lasRemsa.querySelectorAll('.lr-sida').forEach(d => d.classList.toggle('synlig', vis.includes(+d.dataset.nr)));
    ui.bak.disabled = ui.pilBak.disabled = forsta.nr === forstaSida();
    ui.fram.disabled = ui.pilFram.disabled = sista.nr === sidor.length;
    if (tillbaka && vis.includes(tillbaka)) tillbaka = null;
    // efter en länk till en annan bok: "↩ Tillbaka till <boken>" (ett hopp i den nya boken går före)
    const chip = tillbaka ? `↩ Tillbaka till sida ${tillbaka}` : bokTillbaka ? `↩ Tillbaka till ${renText(bokTillbaka.titel)}` : null;
    ui.chipar.forEach(c => { c.hidden = !chip; if (chip) c.textContent = chip; });
    ui.position.hidden = !!chip;
    lager.spara(platsNyckel(textId, nivaId), plats);
    if (nyttLage) {
      ui.meddela.textContent = omslag ? `Omslag. ${[omslagsdata().titel, omslagsdata().undertitel].filter(Boolean).join(' – ')}.`
        : `${sidtext}. ${olika.map(sidhuvud).join(' / ')}.`;
      vis.forEach(n => sida(n).poster.forEach(p => p.vidVisning.forEach(fn => { try { fn(); } catch (e) { console.error(e); } })));
    }
  }

  // Läsplatsen är ett block, inte ett sidnummer: sidnumren beror på sidmåttet. platsFor: sidans första block.
  // sidaFor: sidan med ett block, en rubrik (adressen), 'innehall' eller ett sidnummer (#sida-7 från förr).
  // (en utfyllnadssida, väg 3: läsplatsen är nästa riktiga block – utfyllnadssidan finns inte i alla lägen, t.ex. mobilen)
  const platsFor = s => s.utfyllnad && sidor[sidor.indexOf(s) + 1] ? platsFor(sidor[sidor.indexOf(s) + 1])
    : s.typ === 'omslag' || s.typ === 'innehall' ? s.typ : (s.poster.find(iFlodet) || {}).id;
  function sidaFor(x) {
    if (x === 'omslag') return forstaSida();
    const m = /^sida-(\d+)$/.exec(x || '');
    if (m || typeof x === 'number') return Math.max(forstaSida(), Math.min(sidor.length, m ? +m[1] : x));
    const bok = byggBok(nivaId), p = x && x !== 'innehall' && postFor(bok, x);
    const s = p && (aktuell.postSida.get(p) || aktuell.postSida.get(bok.poster.slice(bok.poster.indexOf(p)).find(iFlodet)));
    return s ? s.nr : 1;
  }

  // Sidan får inte plats: den kan rullas, och en svag toning och en rad längst ner säger att det finns mer.
  function markeraMer(s) {
    const inne = s && s.el && s.el.querySelector('.sidinnehall');
    if (!inne) return;
    s.el.classList.toggle('har-mer', inne.scrollTop + inne.clientHeight < inne.scrollHeight - 4);
  }

  // hopp: via innehållet. Då kommer "Tillbaka till sida x". Ett hopp från innehållssidan (sida 1) behåller ett
  // tidigare "tillbaka": eleven gick dit för att hitta något annat. Boken är en enda post i webbläsarens historik,
  // så att bakåt alltid leder tillbaka till delkapitlet; adressen följer med och pekar på sidans rubrik (#atomer-2).
  function gaTill(n, { hopp = false, minnas = hopp } = {}) {
    n = Number.isFinite(+n) ? Math.max(forstaSida(), Math.min(sidor.length, Math.trunc(+n))) : 1;   // 0: omslaget
    const fore = synliga(nr)[0], efter = synliga(n)[0];
    // (från omslaget blir det inget "Tillbaka till sida …")
    if (minnas && efter !== fore && !(fore === 1 && tillbaka)) tillbaka = nr || null;
    nr = n;
    plats = platsFor(sida(n));
    history.replaceState({ bok: true, plats }, '', adress(sida(n).ankare));
    rita(Math.sign(efter - fore), !hopp);           // bläddring vänder ett blad, ett hopp gör det inte
  }
  // Medan en bild visas större (visaBild) bläddras inte boken
  const bladdra = steg => { if (bildVisas()) return; const v = synliga(nr); gaTill(steg > 0 ? v[v.length - 1] + 1 : v[0] - 1); };
  // Adressen: #<rubrik>, och med texter #<text>/<rubrik> (#atomen/periodiska-systemet-2), så att en länk öppnar rätt bok
  // (en fristående bok: #djupdykning-<id>/<rubrik>, #nasta-<id>/<rubrik> …). Bara bokens namn (#nasta-<id>, från
  // startsidan): boken öppnas där eleven var, annars på omslaget.
  const adress = ankare => '#' + (info.texter || ddFor(textId) ? textId + '/' : '') + ankare;
  const platsIAdressen = () => { const x = decodeURIComponent(location.hash.slice(1)); return x || null; };
  const sparadPlats = t => { const ex = extraFor(t), n = ex && ex.slag.niva.id, sp = n && harInnehall(n, t) ? lager.hamta(platsNyckel(t, n), null) : null;
    return sp && postFor(byggBok(n, t), sp) ? sp : harOmslag(t) && sp !== 'innehall' ? 'omslag' : 'innehall'; };
  // Öppnar boken på en adress: byter först text (eller fristående bok) om adressen säger det
  function oppnaAdress(x, valfritt) {
    if (extraFor(x)) x = x + '/' + sparadPlats(x);
    const i = x.indexOf('/'), t = i > 0 ? x.slice(0, i) : null;
    if (t && ddFor(t)) { valjDjupdykning(t); x = x.slice(i + 1); }
    else if (t && info.texter) { valjText(t); x = x.slice(i + 1); }
    oppnaBok(x, valfritt);
  }
  const utanHash = () => location.pathname + location.search;

  /* ---------- Hubben: delkapitlets sida, som plattformens avsnittssida ---------- */

  // Skalet och klassnamnen är plattformens (geografiboken: delkapitel/geologi/avsnitt-2-plattektonik.html), så att
  // fysiken ser ut som de andra böckerna. Det enda som skiljer: Läs visar inte texten på sidan – en text öppnar boken.
  const romersk = n => [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce((s, [v, t]) => {
    while (n >= v) { s += t; n -= v; } return s; }, '');
  const delkapitelNamn = () => (info.nummer ? info.nummer + '. ' : '') + info.titel;
  const iHubben = e => ui.hubb.some(d => d.contains(e));

  function byggHubb() {
    const smulor = (info.smulor || []).map(x => typeof x === 'string' ? { text: x } : x);
    // Flikarna: Läs är boken, de andra är plattformens hjälpmedel. Utan adress är fliken tonad och "kommer".
    // (Öva visar också övningsböckerna: med en övningsbok är fliken inte "kommer")
    const ovKort = fristaende().some(d => d.slag.lista === 'ovningsbocker' && d.kort);
    ui.flikar = FLIKAR.map(([id, namn, hm]) => {
      const kommer = !!hm && !harHjalpmedel(hm) && !(id === 'ova' && ovKort);
      return h('button', { type: 'button', class: 'flik' + (id === 'laes' ? ' aktiv' : ''), 'data-flik': id, role: 'tab',
        'aria-selected': String(id === 'laes'), 'aria-disabled': kommer ? 'true' : null, title: kommer ? `${namn} – kommer` : null,
        onclick: () => { if (!kommer) visaFlik(id); } }, namn);
    });
    ui.texter = h('div', { class: 'underdel-valjare', role: 'group', 'aria-label': 'Textval' });
    ui.nivaval = h('div', { class: 'niva-valjare', role: 'group', 'aria-label': 'Textnivå' });
    ui.lasLage = h('p', { class: 'intro' });
    // villVetaMer (Geografibok, order 18): kort till fristående sidor (djupdykningar) längst ned i Läs, med plattformens
    // mönster rakt av (section.vill-veta-mer, .fordj-kort-grid, a.fordj-kort). Data: [{href, ikon?, titel, sammanfattning?}].
    const villVetaMer = (info.villVetaMer || []).length > 0 && h('section', { class: 'vill-veta-mer' },
      h('h2', null, 'Vill du veta mer?'),
      h('div', { class: 'fordj-kort-grid' }, info.villVetaMer.map(k => h('a', { class: 'fordj-kort', href: k.href },
        h('span', { class: 'fordj-kort-ikon', 'aria-hidden': 'true' }, k.ikon || ''),
        h('span', { class: 'fordj-kort-text' },
          h('span', { class: 'fordj-kort-titel' }, k.titel),
          k.sammanfattning && h('span', { class: 'fordj-kort-sammanfattning' }, k.sammanfattning))))));
    // Djupdykningarna längst ned, som plattformens "Vill du veta mer?" (geografi.css: .vill-veta-mer, .fordj-kort)
    ui.ddGrid = h('div', { class: 'fordj-kort-grid' });
    ui.djupdykningar = h('section', { class: 'vill-veta-mer', hidden: !djupdykningar().length },
      h('h2', null, 'Vill du veta mer?'), ui.ddGrid);
    // Nästa steg (arbetsorder 11): ett eget block under djupdykningarna, i samma stil. Övningsböckerna står i fliken
    // Öva, och en stödbok med kort (på sin egen sida, t.ex. Matematiken i fysiken) i Läs utan rubrik.
    const kortFor = lista => fristaende().filter(d => d.slag.lista === lista && d.kort);
    ui.kortGrid = {};
    const kortSektion = (lista, klass, rubrik) => {
      ui.kortGrid[lista] = h('div', { class: 'fordj-kort-grid' });
      return h('section', { class: 'vill-veta-mer ' + klass, hidden: !kortFor(lista).length }, rubrik && h('h2', null, rubrik), ui.kortGrid[lista]);
    };
    ui.nastaSteg = kortSektion('nastaSteg', 'nasta-steg', 'Nästa steg – gymnasiets fysik');
    ui.stodbocker = kortSektion('stodbocker', 'stodbocker', null);
    ui.ovningsbocker = kortSektion('ovningsbocker', 'ovningsbocker', null);
    ui.repetitionsbocker = kortSektion('repetitionsbocker', 'repetitionsbocker', null);
    // Inledningen (Samhälle, Joachim 2026-12-07; inte i Fysiks motor än): i Läs direkt efter korten (korten överst), ur inledning i
    // delkapitel.js – {mening, delar: [{rubrik, block: [{typ: 'text', text} | {typ: 'lista', punkter: [...]}]}]}.
    // Bara befintliga klasser: meningen som .intro, delarna i ett .vill-veta-mer-block med rubrikerna som dess h2.
    const inl = info.inledning;
    ui.inledning = inl && [
      inl.mening && h('p', { class: 'intro', 'data-inledning': '', html: inline(inl.mening, false) }),   // (inte läslägets .intro)
      h('section', { class: 'vill-veta-mer' }, (inl.delar || []).map(d => [
        h('h2', null, d.rubrik),
        d.block.map(b => b.typ === 'lista'
          ? h('ul', null, b.punkter.map(p => h('li', { html: inline(p, false) })))
          : h('p', { html: inline(b.text, false) }))]))];
    ui.flikInnehall = FLIKAR.map(([id, namn]) => h('section', { class: 'flik-innehall' + (id === 'laes' ? '' : ' dold'),
      'data-flik': id, role: 'tabpanel', 'aria-label': namn },
      id === 'laes' && [ui.repetitionsbocker, ui.inledning, ui.texter, ui.nivaval, ui.lasLage, ui.stodbocker, ui.djupdykningar, villVetaMer, ui.nastaSteg],
      id === 'ova' && ui.ovningsbocker));
    const hero = h('header', { class: 'hero-banner' },
      h('div', { class: 'hero-inner' },
        h('nav', { class: 'brodsmulor', 'aria-label': 'Brödsmulor' },
          smulor.map(x => [x.href ? h('a', { href: x.href }, x.text) : h('span', null, x.text),
            h('span', { class: 'skiljare', 'aria-hidden': 'true' }, '›')]),
          h('span', { class: 'aktuell', 'aria-current': 'page' },                // numret i Garamond: 1 liknar inte I
            info.nummer && [h('span', { class: 'nr' }, info.nummer), '. '], info.titel)),
        info.nummer && h('span', { class: 'avsnitt-label' }, 'Avsnitt ' + romersk(info.nummer)),
        h('h1', null, info.titel),
        info.undertitel && h('p', { class: 'subtitel' }, `— ${info.undertitel} —`)));
    // flikar: false i delkapitel.js (en sida för en enda bok, t.ex. Matematiken i fysiken): ingen flikrad, bara Läs
    const sida = h('main', { class: 'sida' },
      h('div', { class: 'flikar-rad', role: 'tablist', hidden: info.flikar === false }, ui.flikar),
      ui.flikInnehall,
      info.upphov && h('p', { class: 'footnote' }, `© ${info.upphov.ar} ${info.upphov.namn}`));
    ui.hubb = [hero, sida];
    document.body.append(hero, sida);
  }

  // En hjälpmedelsflik visar plattformens hjälpmedel inbäddat (?embed=1), laddat första gången fliken väljs.
  function visaFlik(id) {
    ui.flikar.forEach(f => { const pa = f.dataset.flik === id; f.classList.toggle('aktiv', pa); f.setAttribute('aria-selected', String(pa)); });
    ui.flikInnehall.forEach(s => s.classList.toggle('dold', s.dataset.flik !== id));
    ritaFlik(id);
  }
  // Har texterna egna adresser för hjälpmedlet (föreläsning och musikvideo per avsnitt, 2026-11-11) står texterna
  // överst i fliken (A, B …) och visar var sin video. Den text eleven läste senast är vald om den har hjälpmedlet,
  // annars den första som har det; en text utan är tonad ("kommer"). Utan texternas adresser: avsnittssidans, som förut.
  // (Egen klass flik-text: textvalet i Läs heter underdel-knapp.)
  function ritaFlik(id) {
    const [, namn, hm] = FLIKAR.find(f => f[0] === id), sek = ui.flikInnehall.find(s => s.dataset.flik === id);
    if (!hm) return;
    const perText = (info.texter || []).filter(t => textHjalpmedel(t.id, hm));
    if (!perText.length) {
      if (hjalpmedelUrl(hm) && !sek.querySelector('iframe')) sek.append(h('iframe', { class: 'flik-ram', title: namn, src: medEmbed(hjalpmedelUrl(hm)),
        allowfullscreen: '', allow: 'fullscreen; picture-in-picture; encrypted-media' }));
      return;
    }
    const url = t => hjalpmedelUrl(hm, { text: t.id });
    const vald = perText.find(t => t.id === sek.dataset.vald) || perText.find(t => t.id === textId) || perText[0];
    const src = medEmbed(url(vald)), ram = sek.querySelector('iframe');
    if (ram && sek.dataset.vald === vald.id && ram.getAttribute('src') === src) return;
    sek.dataset.vald = vald.id;
    const rad = h('div', { class: 'flik-texter', role: 'group', 'aria-label': 'Text' }, info.texter.map((t, i) => {
      const har = !!url(t), b = String.fromCharCode(65 + i);
      return h('button', { type: 'button', class: 'flik-text' + (t === vald ? ' aktiv' : ''), 'data-flik-text': t.id,
        'aria-pressed': String(t === vald), 'aria-disabled': har ? null : 'true', title: har ? null : `${renText(t.titel)} – kommer`,
        onclick: () => { if (har && t !== vald) { sek.dataset.vald = t.id; ritaFlik(id); } } },
        h('span', { class: 'underdel-bokstav' }, b), h('span', { class: 'underdel-titel', html: inline(t.titel, false) }));
    }));
    sek.replaceChildren(rad, h('iframe', { class: 'flik-ram', title: `${namn}: ${renText(vald.titel)}`, src, allowfullscreen: '',
      allow: 'fullscreen; picture-in-picture; encrypted-media' }));
  }

  // Med texter i delkapitel.js är varje text (A, B …) en egen bok: den öppnas där eleven var i den, annars från
  // början, och den text eleven läste senast är markerad. En text utan innehåll på någon nivå är tonad ("kommer").
  // Utan texter är texterna bokens numrerade avsnitt; Inledning och Sammanfattning ligger i boken runt dem. Texten där
  // eleven är markeras och öppnar boken på sidan eleven var på; de andra öppnar boken där texten börjar.
  function ritaHubb() {
    ritaDjupdykningar();
    // En sida utan nivåer (bara fristående böcker, t.ex. Matematiken i fysiken): inga texter, nivåer eller läsläge
    const utanNivaer = !info.nivaer.length;
    ui.nivaval.hidden = ui.lasLage.hidden = utanNivaer;
    if (utanNivaer) { ui.texter.hidden = true; return; }
    ui.nivaval.replaceChildren(...info.nivaer.map(n => {
      const har = harInnehall(n.id);
      return h('button', { type: 'button', class: 'niva-knapp' + (n.id === nivaId ? ' aktiv' : ''), 'data-niva': n.id,
        'aria-pressed': String(n.id === nivaId), 'aria-disabled': har ? null : 'true', title: har ? null : `${n.namn} – kommer`,
        onclick: () => { if (har && n.id !== nivaId) { satsNiva(n.id); ritaHubb(); } } },
        n.ikon ? `${n.ikon} ${n.namn}` : n.namn);
    }));
    ui.texter.hidden = !nivaId;
    if (!nivaId) { ui.lasLage.textContent = 'Texterna kommer.'; return; }
    // Läsplatsen är ett block (platsNyckel); finns det inte längre i boken börjar texten om
    const sparadPost = (bok, t, n) => postFor(bok, lager.hamta(platsNyckel(t, n), null));
    // Utan läsplats i boken: omslaget (första gången, eller om eleven var där), innehållet om eleven var där
    const borjan = (t, n) => harOmslag() && lager.hamta(platsNyckel(t, n), null) !== 'innehall' ? 'omslag' : 'innehall';
    const bok = byggBok(nivaId), sp = sparadPost(bok, textId, nivaId);
    let knappar;
    if (info.texter) {
      knappar = info.texter.map(t => {
        const n = nivaFor(t.id), p = n && sparadPost(byggBok(n, t.id), t.id, n);
        return { titel: t.titel, text: t.id, dar: t.id === textId, kommer: !n, oppna: p ? p.id : borjan(t.id, n) };
      });
    } else {
      const numrerade = bok.avsnitt.filter(a => a.nummer), avsnitt = numrerade.length ? numrerade : bok.avsnitt;
      const ix = a => bok.avsnitt.indexOf(a);
      // texten där eleven är (i Inledningen: A, i Sammanfattningen: den sista); den öppnar boken där eleven var
      const har = sp ? Math.max(0, avsnitt.filter(a => ix(a) <= ix(sp.avsnitt)).length - 1) : 0;
      const forst = !sp && borjan('', nivaId) === 'omslag' ? 'omslag' : null;
      knappar = avsnitt.map((a, i) => ({ titel: a.titel, dar: i === har,
        oppna: i === har && sp ? sp.id : i === har && forst ? forst : bok.delar[ix(a)].poster[0].id }));
    }
    ui.texter.replaceChildren(...knappar.map((k, i) => {
      const bokstav = String.fromCharCode(97 + i);
      return h('button', { type: 'button', class: 'underdel-knapp' + (k.dar ? ' aktiv' : ''), 'data-underdel': bokstav,
        'data-text': k.text || null, 'data-oppna': k.kommer ? null : k.oppna, 'data-fokus': 'text-' + bokstav,
        'aria-current': k.dar ? 'true' : null, 'aria-disabled': k.kommer ? 'true' : null, title: k.kommer ? `${k.titel} – kommer` : null },
        h('span', { class: 'underdel-bokstav' }, bokstav.toUpperCase()), h('span', { class: 'underdel-titel', html: inline(k.titel, false) }));
    }));
    // "Du läste senast vid …": rubriken på eller före blocket (sidnummer används inte – de beror på skärmen)
    const iText = info.texter ? ` i ${textInfo(textId).titel}` : '';
    const d = sp && bok.delar.find(x => x.avsnitt === sp.avsnitt);
    const rubrik = d && d.poster.slice(0, d.poster.indexOf(sp) + 1).reverse().find(p => p.typ === 'rubrik');
    const vid = rubrik ? `”${renText(rubrik.b.text)}”` : sp ? `”${renText(sp.avsnitt.titel)}”` : '';
    ui.lasLage.textContent = (sp ? `Du läste senast vid ${vid}${iText}. ` : '') + 'Välj en text så öppnas boken.';
  }

  // Djupdykningarna: ett kort var, i delkapitel.js ordning. Ett tryck öppnar djupdykningen där eleven var i den
  // (annars omslaget), oavsett vilken text och nivå som är vald. Utan innehåll är kortet tonat ("kommer").
  // (Samma kort för Nästa steg i sitt block, övningsböckerna i fliken Öva och en stödbok med kort.)
  function ritaDjupdykningar() {
    const kort = d => {
      const t = d.t, n = d.slag.niva.id, har = harInnehall(n, t);
      return h('button', { type: 'button', class: 'fordj-kort', 'data-text': t, 'data-oppna': har ? sparadPlats(t) : null,
        'data-fokus': d.slag.lista === 'djupdykningar' ? 'dd-' + d.id : t, 'data-boktitel': d.boktitel || null,
        'aria-disabled': har ? null : 'true', title: har ? null : `${d.titel} – kommer` },
        h('span', { class: 'fordj-kort-text' }, h('span', { class: 'fordj-kort-titel', html: inline(d.titel, false) }),
          // en ingress (arbetsorder 19): en mening under titeln, om kortet har en
          d.ingress && h('span', { class: 'fordj-kort-ingress', html: inline(d.ingress, false) })));
    };
    ui.ddGrid.replaceChildren(...fristaende().filter(d => d.slag.lista === 'djupdykningar').map(kort));
    Object.entries(ui.kortGrid).forEach(([lista, grid]) => grid.replaceChildren(...fristaende().filter(d => d.slag.lista === lista && d.kort).map(kort)));
  }
  // En fristående bok väljs: dess bok. Texten och nivån eleven har valt sparas inte om, och de gäller igen när boken stängs.
  let ddFore = null;
  function valjDjupdykning(t) {
    const ex = extraFor(t);
    if (!ex || !harInnehall(ex.slag.niva.id, t)) return;
    if (!ddFore) ddFore = { text: textId, niva: nivaId };
    textId = t;
    satsNiva(ex.slag.niva.id);
  }

  // En text väljs (ett tryck på den i hubben): dess bok, på den valda nivån om texten har den.
  function valjText(t) {
    if (!info.texter || !nivaFor(t)) return;
    textId = t;
    lager.spara(nyckel('text'), t);
    satsNiva(nivaFor(t));
  }

  // En länk till en annan bok (bokref, boklank) i den öppna boken: den boken visas vid avsnittet, och "↩ Tillbaka till
  // <boken>" leder tillbaka till sidan där eleven var. Texten och nivån eleven valt i hubben gäller igen när boken stängs.
  let bokTillbaka = null;
  function bytBok(t, ankare, { tillbaka: minns = true } = {}) {
    const ex = extraFor(t);
    if (!oppen || !ex || !harInnehall(ex.slag.niva.id, t)) return;
    const fran = { text: textId, niva: nivaId, plats, titel: bokTitlar(textId)[0] };
    if (!ddFore) ddFore = { text: textId, niva: nivaId };
    textId = t;
    satsNiva(ex.slag.niva.id);
    visaBokVid(ankare || sparadPlats(t));
    bokTillbaka = minns ? fran : null;
    uppdateraLage(synliga(nr), false);
  }
  function tillbakaTillBok() {
    const b = bokTillbaka;
    if (!b) return;
    bokTillbaka = null;
    textId = b.text;
    satsNiva(b.niva);
    visaBokVid(b.plats);
  }
  function visaBokVid(mal) {
    ritaNivaval();
    ui.app.setAttribute('aria-label', bokTitlar(textId).filter(Boolean).join(' – '));
    tillbaka = null;
    layout();
    nr = sidaFor(mal);
    const p = postFor(byggBok(nivaId), mal);
    plats = p && iFlodet(p) ? p.id : platsFor(sida(nr));
    history.replaceState({ bok: true, plats }, '', adress(sida(nr).ankare));
    rita(0);
    ui.meddela.textContent = `${bokTitlar(textId)[0]}.`;
  }

  /* ---------- Boken: öppna och stäng ---------- */

  // Öppnas av ett tryck i hubben (på läsplatsen: ett block) eller när adressen pekar på en rubrik (#atomer-2).
  // Helskärm om inställningen säger så och trycket tillåter det. Boken läggs som en egen post i historiken, så att
  // bakåt stänger den.
  function oppnaBok(mal, { historik = false, plats: sparad = null } = {}) {
    if (oppen || !nivaId) return;
    // en läsplats ur historiken (framåt) går före adressens rubrik, om blocket finns i boken som öppnas
    if (sparad && postFor(byggBok(nivaId), sparad)) mal = sparad;
    oppen = true;
    satsNiva(nivaId);
    ritaNivaval();
    ui.app.setAttribute('aria-label', bokTitlar(textId).filter(Boolean).join(' – '));
    ui.app.hidden = false;
    ui.hubb.forEach(d => { d.inert = true; });
    document.body.classList.add('bok-oppen');
    if (!historik) history.pushState({ bok: true }, '', adress('innehall'));
    const rot = document.documentElement, gest = !navigator.userActivation || navigator.userActivation.isActive;
    if (helskarm && gest && rot.requestFullscreen && !document.fullscreenElement) rot.requestFullscreen().catch(() => {});
    tillbaka = null; bokTillbaka = null;
    vakna();
    layout();                                      // bryter boken efter sidmåttet
    // Tillbaka via historiken (bakåt, sedan framåt): adressen pekar på sidans rubrik, men läsplatsen kan stå på en senare
    // sida med samma adress (på mobilen syns en sida i taget). Då öppnas boken vid läsplatsen. (Geografibok, order 19)
    if (historik) {
      const sparad = lager.hamta(platsNyckel(textId, nivaId), null);
      if (sparad && sparad !== mal && sparad !== 'innehall' && sparad !== 'omslag' && sida(sidaFor(sparad)).ankare === mal) mal = sparad;
    }
    nr = sidaFor(mal);
    const p = postFor(byggBok(nivaId), mal);
    plats = p && iFlodet(p) ? p.id : platsFor(sida(nr));            // läsplatsen följer med när sidmåttet ändras
    history.replaceState({ bok: true, plats }, '', adress(sida(nr).ankare));
    rita(0);
    ui.scen.focus({ preventScroll: true });
    ui.meddela.textContent = `${bokTitlar(textId)[0]}, ${nivaNamn(nivaId)}. Esc stänger boken.`;
  }

  // ✕ Stäng och Esc går samma väg som webbläsarens bakåt: boken tas bort ur historiken.
  function stangBok() {
    if (!oppen) return;
    if (history.state && history.state.bok) history.back();     // → popstate → stangBokNu
    else { stangBokNu(); history.replaceState(null, '', utanHash()); }
  }
  function stangBokNu() {
    if (!oppen) return;
    oppen = false;
    if (bladKlar) bladKlar();
    stangBild(false); stangMeny(false); stangPanel(false); visaNivaLista(false);
    clearTimeout(vilaTimer);
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    ui.app.hidden = true;
    ui.app.classList.remove('vila');
    ui.hubb.forEach(d => { d.inert = false; });
    document.body.classList.remove('bok-oppen');
    // efter en fristående bok: texten och nivån eleven hade valt
    bokTillbaka = null;
    if (ddFore) { textId = ddFore.text; nivaId = ddFore.niva; aktuell = null; sidor = []; ddFore = null; }
    ritaHubb();                                                  // texten där eleven är, och sidan
    const f = fokusEfter && ui.hubb[1].querySelector(`[data-fokus="${fokusEfter}"]`);
    (f || ui.texter.querySelector('[data-oppna]') || ui.hubb[1]).focus({ preventScroll: !f });
  }

  // Esc: det översta lagret stängs först (hjälpmedel, nivålistan, menyn), sist boken. I helskärm tar webbläsaren Esc
  // själv och lämnar helskärmen; det räknas som samma Esc.
  function esc_() {
    senasteEsc = Date.now();
    if (bildVisas()) stangBild();
    else if (!ui.panel.hidden) stangPanel();
    else if (!ui.nivaLista.hidden) { visaNivaLista(false); ui.nivaKnapp.focus(); }
    else if (!ui.meny.hidden) stangMeny();
    else stangBok();
  }

  /* ---------- Gränssnittet runt boken ---------- */

  function byggBokram() {
    ui.scen = h('main', { class: 'scen', tabindex: '-1', 'aria-label': 'Boken' });
    ui.bak = h('button', { type: 'button', class: 'knapp', 'aria-label': 'Föregående sida', onclick: () => bladdra(-1) }, '‹');
    ui.fram = h('button', { type: 'button', class: 'knapp', 'aria-label': 'Nästa sida', onclick: () => bladdra(1) }, '›');
    ui.position = h('div', { class: 'position', 'aria-hidden': 'true' });
    ui.pilBak = h('button', { type: 'button', class: 'sidpil sidpil-bak', 'aria-label': 'Föregående sida', onclick: () => bladdra(-1) }, '‹');
    ui.pilFram = h('button', { type: 'button', class: 'sidpil sidpil-fram', 'aria-label': 'Nästa sida', onclick: () => bladdra(1) }, '›');
    // "Tillbaka till sida x" efter ett hopp: i vänstermarginalen på dator, i stället för sidpositionen på mobil.
    const tillbakaKnapp = () => h('button', { type: 'button', class: 'tillbaka-chip', hidden: true,
      onclick: () => { if (!tillbaka && bokTillbaka) { tillbakaTillBok(); return; }
        const t = tillbaka; tillbaka = null; gaTill(t, { hopp: true, minnas: false }); } });
    ui.chipar = [tillbakaKnapp(), tillbakaKnapp()];
    ui.meddela = h('div', { class: 'sr-only', 'aria-live': 'polite' });

    // Nivåknappen: liten och tyst, med de andra nivåerna i en lista. Nivåer utan innehåll är märkta "kommer".
    ui.nivaKnapp = h('button', { type: 'button', class: 'niva-knapp', 'aria-haspopup': 'menu', 'aria-expanded': 'false',
      onclick: () => visaNivaLista(ui.nivaLista.hidden) });
    ui.nivaLista = h('div', { class: 'niva-lista', role: 'menu', hidden: true });
    ui.niva = h('div', { class: 'niva' }, ui.nivaKnapp, ui.nivaLista);

    const stangKnapp = klass => h('button', { type: 'button', class: klass + ' bok-stang', title: 'Tillbaka till delkapitlet (Esc)',
      onclick: stangBok }, h('span', { class: 'las-x', 'aria-hidden': 'true' }, '✕'), 'Stäng');
    const innehallKnapp = klass => h('button', { type: 'button', class: klass + ' bok-innehall', 'aria-haspopup': 'dialog',
      onclick: oppnaMeny }, h('span', { class: 'las-x', 'aria-hidden': 'true' }, '☰'), 'Innehåll');
    ui.innehall = [innehallKnapp('las-knapp'), innehallKnapp('knapp')];
    // Ladda ned PDF (PILOT 2026-12-04): på datorn under Innehåll, på mobilen i Innehållspanelen; bara i läsboken
    const pdfKnapp = klass => h('button', { type: 'button', class: klass + ' bok-pdf', title: 'Ladda ned avsnittet som PDF',
      onclick: e => laddaNedPdf(e.currentTarget) }, h('span', { class: 'las-x', 'aria-hidden': 'true' }, '↓'), 'Ladda ned PDF');
    ui.pdf = [pdfKnapp('las-knapp'), h('p', { class: 'meny-pdf' }, pdfKnapp('stang'))];

    ui.menyLista = h('nav', { 'aria-label': 'Innehåll' });
    ui.val = [
      valGrupp('Bladvändning', [['blad', 'På'], ['direkt', 'Av']], () => vandning,
        v => { vandning = v; lager.spara(nyckel('vandning'), v); }),
      valGrupp('Boken öppnas', [['ja', 'I helskärm'], ['nej', 'I fönstret']], () => helskarm ? 'ja' : 'nej',
        v => { helskarm = v === 'ja'; lager.spara(nyckel('lashelskarm'), helskarm); }),
      valGrupp('Sidnummer och remsa', [['alltid', 'Syns alltid'], ['rorelse', 'Vid musrörelse']], () => reglage,
        v => { reglage = v; lager.spara(nyckel('lasreglage'), v); vakna(); })
    ];
    ui.meny = h('div', { class: 'meny', hidden: true, onclick: e => { if (e.target === ui.meny) stangMeny(); } },
      h('div', { class: 'meny-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Innehåll' },
        h('div', { class: 'meny-huvud' }, h('h2', null, 'Innehåll'),
          h('button', { type: 'button', class: 'stang', onclick: () => stangMeny() }, 'Stäng')),
        ui.menyLista, ui.pdf[1],
        h('section', { class: 'installningar' },
          h('h3', null, 'Bladvändning'), ui.val[0],
          h('h3', null, 'Boken öppnas'), ui.val[1],
          h('h3', { class: 'underrubrik' }, 'Sidnummer och remsa'), ui.val[2],
          h('p', { class: 'tangenter' }, 'Bläddra med pilarna bredvid boken, med ← och → på tangentbordet eller genom att svepa. Esc eller Stäng tar dig tillbaka till delkapitlet.'))));

    // Ett hjälpmedel som öppnas inifrån boken (ett begrepp, Öva i slutet av ett avsnitt) läggs ovanpå boken.
    ui.panelRubrik = h('h2', { id: 'hm-rubrik' });
    ui.panelFlik = h('a', { class: 'hm-flik', target: '_blank', rel: 'noopener' }, 'Öppna i egen flik ↗');
    ui.panelRam = h('iframe', { class: 'hm-ram', title: '' });
    ui.panelStang = h('button', { type: 'button', class: 'stang', onclick: () => stangPanel() }, 'Tillbaka till boken');
    ui.panel = h('div', { class: 'hm-panel', hidden: true, onclick: e => { if (e.target === ui.panel) stangPanel(); } },
      h('div', { class: 'hm-ruta', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'hm-rubrik' },
        h('div', { class: 'hm-huvud' }, ui.panelRubrik, ui.panelFlik, ui.panelStang), ui.panelRam));

    // En bildfigur visas större ovanpå boken (visaBild): bilden på mörk botten, så att boken anas runt om.
    ui.bildImg = h('img', { class: 'bild-stor', alt: '' });
    ui.bildStang = h('button', { type: 'button', class: 'bild-stang', 'aria-label': 'Stäng bilden', onclick: () => stangBild() },
      h('span', { 'aria-hidden': 'true' }, '✕'), ' Stäng');
    ui.bildLager = h('div', { class: 'bild-lager', hidden: true, role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Större bild',
      onclick: e => { if (e.target === ui.bildLager) stangBild(); } }, ui.bildImg, ui.bildStang);

    // Dator: bara boken, och reglagen tysta i marginalerna bredvid den (de tar ingen höjd från sidorna).
    ui.lasSidtext = h('div', { class: 'las-sidtext', 'aria-hidden': 'true' });
    ui.lasRemsa = h('div', { class: 'las-remsa las-reglage', 'aria-hidden': 'true' });
    ui.lasHoger = h('div', { class: 'las-kolumn las-hoger las-reglage' });     // nivåknappen
    ui.lasVanster = h('div', { class: 'las-kolumn las-vanster las-reglage' },
      h('div', { class: 'las-topp' }, stangKnapp('las-knapp'), ui.innehall[0], ui.pdf[0]),
      h('div', { class: 'las-botten' }, ui.chipar[1], ui.lasSidtext));
    ui.scenRam = h('div', { class: 'scen-ram' }, ui.scen, ui.pilBak, ui.pilFram, ui.lasVanster, ui.lasHoger, ui.lasRemsa);
    // Mobil: en list överst (Stäng, nivå, Innehåll) och bläddring längst ner.
    ui.toppNiva = h('div', { class: 'topp-niva' });

    ui.app = h('div', { class: 'bokapp', hidden: true },
      h('header', { class: 'topplist' }, stangKnapp('knapp'), ui.toppNiva, ui.innehall[1]),
      ui.scenRam,
      h('footer', { class: 'bottenlist' }, ui.bak, h('div', { class: 'botten-mitt' }, ui.position, ui.chipar[0]), ui.fram),
      ui.meny, ui.panel, ui.bildLager, ui.meddela);
    document.body.append(ui.app);

    document.addEventListener('click', e => {
      const t = e.target instanceof Element ? e.target : null;
      if (!t) return;
      if (!oppen) {
        const o = t.closest('[data-oppna]');
        if (o && iHubben(o)) { fokusEfter = o.dataset.fokus; if (o.dataset.text) (ddFor(o.dataset.text) ? valjDjupdykning : valjText)(o.dataset.text); oppnaBok(o.dataset.oppna); }
        return;
      }
      if (!ui.niva.contains(t)) visaNivaLista(false);
      const hm = t.closest('a[data-hjalpmedel]');
      if (hm) { e.preventDefault(); oppnaPanel(hm.dataset.hjalpmedel, hm.getAttribute('href'), hm); return; }
      const bl = t.closest('a[data-bok]');
      if (bl) { e.preventDefault(); bytBok(bl.dataset.bok, bl.dataset.ankare || null); return; }
      const till = t.closest('[data-till]');
      if (!till) return;
      if (ui.meny.contains(till)) stangMeny(false);
      gaTill(+till.dataset.till, { hopp: true });
    });
    document.addEventListener('keydown', e => {
      if (!oppen) return;
      if (e.key === 'Escape') { e.preventDefault(); esc_(); return; }
      if (bildVisas() || !ui.meny.hidden || !ui.panel.hidden || !ui.nivaLista.hidden) return;
      const mal = e.target instanceof Element ? e.target : null;
      if (e.altKey || e.ctrlKey || e.metaKey || (mal && mal.closest('input, textarea, select, [contenteditable], [data-egna-tangenter]'))) return;
      const k = { ArrowRight: () => bladdra(1), PageDown: () => bladdra(1), ArrowLeft: () => bladdra(-1),
        PageUp: () => bladdra(-1), Home: () => gaTill(1, { hopp: true }), End: () => gaTill(sidor.length, { hopp: true }) }[e.key];
      if (k) { e.preventDefault(); k(); }
    });
    let svep = null, svepTid = 0;
    ui.scen.addEventListener('click', e => {
      if (Date.now() - svepTid < 500) { e.stopPropagation(); e.preventDefault(); }
    }, true);
    ui.scen.addEventListener('pointerdown', e => {
      svep = e.pointerType !== 'mouse' && !(e.target instanceof Element && e.target.closest(INTERAKTIVT)) ? { x: e.clientX, y: e.clientY } : null;
    });
    ui.scen.addEventListener('pointercancel', () => { svep = null; });
    ui.scen.addEventListener('pointerup', e => {
      if (!svep) return;
      const dx = e.clientX - svep.x, dy = e.clientY - svep.y;
      svep = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 1.6 * Math.abs(dy)) { svepTid = Date.now(); bladdra(dx < 0 ? 1 : -1); }
    });
    let vantar = false;
    window.addEventListener('resize', () => {
      if (vantar || !oppen) return;
      vantar = true;
      requestAnimationFrame(() => { vantar = false; if (oppen) { layout(); rita(null); } });
    });
    window.addEventListener('popstate', () => {
      const mal = platsIAdressen();
      // (framåt: läsplatsen ur historiken, så att boken kommer tillbaka på samma sida – adressen pekar bara på rubriken)
      if (mal && !oppen) oppnaAdress(mal, { historik: true, plats: history.state && history.state.plats });
      else if (!mal && oppen) stangBokNu();
    });
    document.addEventListener('fullscreenchange', () => {
      if (!document.fullscreenElement && oppen && Date.now() - senasteEsc > 400) esc_();
    });
    document.addEventListener('pointermove', vakna, { passive: true });
    document.addEventListener('pointerdown', vakna, { passive: true });
  }

  function valGrupp(etikett, alternativ, nuvarande, valj) {
    const g = h('div', { class: 'val', role: 'group', 'aria-label': etikett });
    g.markera = () => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === nuvarande())));
    alternativ.forEach(([v, text]) => g.append(h('button', { type: 'button', 'data-v': v, onclick: () => { valj(v); g.markera(); } }, text)));
    return g;
  }

  // "Vid musrörelse": reglagen tonar bort efter en stund utan rörelse och kommer tillbaka när musen rör sig eller
  // skärmen trycks på, som kontrollerna i en videospelare. Sidhuvudet med sidnumret ligger kvar på papperet.
  function vakna() {
    clearTimeout(vilaTimer);
    if (!ui.app) return;
    ui.app.classList.remove('vila');
    if (oppen && reglage === 'rorelse') vilaTimer = setTimeout(() => ui.app.classList.add('vila'), 2500);
  }

  function ritaNivaval() {
    ui.niva.style.display = ddFor(textId) ? 'none' : '';       // en fristående bok har bara en nivå: ingen nivåväljare
    ui.pdf.forEach(e => { e.hidden = !pdfBocker().length; });   // Ladda ned PDF: bara i läsboken (PILOT 2026-12-04)
    ui.nivaKnapp.replaceChildren(h('span', null, nivaNamn(nivaId)), h('span', { class: 'niva-pil', 'aria-hidden': 'true' }, '▾'));
    ui.nivaKnapp.setAttribute('aria-label', `Nivå: ${nivaNamn(nivaId)}. Byt nivå`);
    ui.nivaLista.replaceChildren(...info.nivaer.map(n => {
      const har = harInnehall(n.id);
      return h('button', { type: 'button', role: 'menuitemradio', 'aria-checked': String(n.id === nivaId),
        'aria-disabled': har ? null : 'true',
        onclick: () => { if (!har) return; visaNivaLista(false); ui.nivaKnapp.focus(); if (n.id !== nivaId) bytNiva(n.id); } },
        n.namn, !har && h('span', { class: 'kommer-chip' }, 'kommer'));
    }));
  }
  function visaNivaLista(pa) {
    if (!ui.nivaLista || ui.nivaLista.hidden === !pa) return;
    ui.nivaLista.hidden = !pa;
    ui.nivaKnapp.setAttribute('aria-expanded', String(pa));
    if (pa) (ui.nivaLista.querySelector('[aria-checked="true"]') || ui.nivaLista.querySelector('button')).focus();
  }

  function byggRemsa() {
    const grupper = [];
    for (const s of sidor) {
      if (!grupper.length || grupper[grupper.length - 1].avsnitt !== s.avsnitt) grupper.push({ avsnitt: s.avsnitt, sidor: [] });
      grupper[grupper.length - 1].sidor.push(s);
    }
    // lägesremsan: en markering per sida, grupperad per avsnitt – bara att se, inte att klicka på
    ui.lasRemsa.replaceChildren(...grupper.map(g => h('div', { class: 'lr-grupp', style: `flex: ${g.sidor.length}` },
      g.sidor.map(s => h('div', { class: 'lr-sida', 'data-nr': s.nr })))));
  }

  function oppnaMeny() {
    visaNivaLista(false);
    ui.menyLista.replaceChildren(innehallslista(byggBok(nivaId), aktuell));
    // du är här: avsnittet som de synliga sidorna hör till (på omslaget inget)
    const har = new Set(synliga(nr).filter(n => n > 0).map(n => sidor[n - 1].avsnitt.id));
    ui.menyLista.querySelectorAll('.toc-a').forEach(b => { if (har.has(b.dataset.avsnitt)) b.setAttribute('aria-current', 'page'); });
    ui.val.forEach(g => g.markera());
    ui.meny.hidden = false;
    (ui.menyLista.querySelector('[aria-current]') || ui.menyLista.querySelector('button')).focus();
  }
  function stangMeny(fokus = true) {
    if (!ui.meny || ui.meny.hidden) return;
    ui.meny.hidden = true;
    if (fokus) ui.innehall[smal ? 1 : 0].focus();
  }

  // En ny ram varje gång, och den gamla tas bort när panelen stängs: en ram som byter adress lägger poster i
  // webbläsarens historik, och då skulle Stäng (som går bakåt) backa i hjälpmedlet i stället för att stänga boken.
  function bytRam(attr) {
    const ram = h('iframe', Object.assign({ class: 'hm-ram' }, attr));
    ui.panelRam.replaceWith(ram);
    ui.panelRam = ram;
  }
  function oppnaPanel(id, url, fran) {
    panelFran = fran || null;
    ui.panelRubrik.textContent = hjalpmedelNamn(id);
    ui.panelFlik.href = url;
    bytRam({ title: hjalpmedelNamn(id), src: medEmbed(url) });
    ui.panel.hidden = false;
    ui.panelStang.focus();
  }
  function stangPanel(fokus = true) {
    if (!ui.panel || ui.panel.hidden) return;
    ui.panel.hidden = true;
    bytRam({ title: '' });
    if (fokus && panelFran && document.contains(panelFran)) panelFran.focus();
  }

  // En bildfigur större: bildens egen storlek (bredd och hojd i data), men högst BILD_STOR av fönstret – och aldrig
  // mindre än i texten. Klick utanför bilden, ✕ Stäng och Esc stänger; fokus går tillbaka till figuren. Medan bilden
  // visas bläddras inte boken (bladdra, tangenterna).
  const BILD_STOR = { bredd: 0.9, hojd: 0.85 };
  const bildVisas = () => !!ui.bildLager && !ui.bildLager.hidden;
  function visaBild(fig) {
    if (!oppen || bildVisas()) return;
    const B = +fig.dataset.bredd, H = +fig.dataset.hojd, kvot = B / H;
    const iTexten = fig.querySelector('.figur-bild img').getBoundingClientRect();
    let b = Math.min(B, BILD_STOR.bredd * innerWidth, BILD_STOR.hojd * innerHeight * kvot);
    if (b < iTexten.width) b = iTexten.width;
    bildFran = fig.querySelector('.figur-knapp');
    ui.bildImg.src = fig.dataset.bild;
    ui.bildImg.alt = (fig.querySelector('.sr-only') || {}).textContent || '';
    ui.bildImg.style.width = b.toFixed(1) + 'px';
    ui.bildImg.style.height = (b / kvot).toFixed(1) + 'px';
    ui.bildLager.hidden = false;
    ui.bildStang.focus({ preventScroll: true });
  }
  function stangBild(fokus = true) {
    if (!bildVisas()) return;
    ui.bildLager.hidden = true;
    if (fokus && bildFran && document.contains(bildFran)) bildFran.focus({ preventScroll: true });
    bildFran = null;
  }

  function bytNiva(id) {
    const pa = nr, avsnitt = pa ? sidor[pa - 1].avsnitt.id : null;
    // avsnitten fram till och med det där eleven är, närmast först (Fördjupning kan ha ett avsnitt som andra nivåer
    // saknar: då det närmaste föregående som finns på den nya nivån)
    const fore = byggBok(nivaId).avsnitt.map(a => a.id), bakat = fore.slice(0, fore.indexOf(avsnitt) + 1).reverse();
    satsNiva(id);
    ritaNivaval();
    tillbaka = null;
    layout();
    // samma avsnitt på den andra nivån, från dess början (på omslaget: omslaget)
    const delar = byggBok(id).delar, d = bakat.map(x => delar.find(dd => dd.avsnitt.id === x)).find(Boolean);
    nr = pa === 0 ? 0 : d ? sidaFor(d.poster[0].id) : 1;
    plats = platsFor(sida(nr));
    history.replaceState({ bok: true, plats }, '', adress(sida(nr).ankare));
    rita(0);
    ui.meddela.textContent = `Nivå: ${nivaNamn(id)}.`;
  }

  /* ---------- Nivåfilerna: en per nivå, innehall/<nivå>.js (med texter innehall/<text>/<nivå>.js). En tom fil ger
     en nivå som kommer. Filen anropar Bok.niva(...) som vanligt; vilken text den hör till står på dess script-tagg. ---------- */

  // Kapitlets gemensamma data (omslaget): kapitel: '../kapitel.js' i delkapitel.js. Filen anropar Bok.kapitel(...).
  function laddaKapitel() {
    if (!info.kapitel) return Promise.resolve();
    return new Promise(ok => {
      const s = h('script', { src: info.kapitel });
      s.onload = () => { if (!kapitel) anmal(`${info.kapitel} anropade inte Bok.kapitel(…)`); ok(); };
      s.onerror = () => { anmal(`${info.kapitel} saknas (kapitel i delkapitel.js)`); ok(); };
      document.head.append(s);
    });
  }

  function laddaNiva(n, t = '') {
    return new Promise(ok => {
      const fil = nivaFil(t, n.id);
      const s = h('script', { src: fil, 'data-text': t || null });
      s.onload = () => { if (!(bokNyckel(t, n.id) in nivadata)) anmal(`${fil} anropade inte Bok.niva('${n.id}', …)`); ok(); };
      s.onerror = () => { anmal(`${fil} saknas – varje nivå har en fil, också en tom`); ok(); };
      document.head.append(s);
    });
  }

  /* ---------- Ladda ned PDF (PILOT, Joachim 2026-12-04, bara Samhälles motorkopia) ----------
     Avsnittet eleven är i, som ett dokument: linjärt, med ett riktigt textlager i läsordning (inte bokens uppslag).
     Bara läsboken: på en avsnittssida texterna A–D på den nivå eleven läser, i ordning; på en temasida (Inför
     slutprovet) Läsa-boken – alla Läsa-böcker i ordning där temat har flera. Inte Öva, Nationella prov eller elevboken:
     en bok med övningar (blocktypen uppgift) har ingen knapp. Filnamnet: "<ämne> – <avsnittets titel>.pdf"; nivån står
     under titeln i PDF:en. Modellen byggs här ur samma data som boken; bokskal/pdf/pdf.js sätter den med jsPDF
     (bokskal/pdf/jspdf.umd.min.js, MIT) och typsnitten i bokskal/pdf/typsnitt-pdf.js. Filerna laddas vid första trycket. */
  const harUppgifter = (t, n) => { const d = nivadata[bokNyckel(t, n)];
    return !!d && d.avsnitt.some(a => (a.block || []).concat(...(a.sidor || []).map(x => x.block || [])).some(b => b && b.typ === 'uppgift')); };
  function pdfBocker() {
    const ex = extraFor(textId);
    if (!ex) return texter().map((t, i) => ({ t: t.id, n: nivaId, titel: t.titel, bokstav: info.texter ? String.fromCharCode(65 + i) : '' }))
      .filter(b => b.n && harInnehall(b.n, b.t));
    if (ex.slag.lista !== 'repetitionsbocker' || harUppgifter(textId, ex.slag.niva.id)) return [];
    return fristaende().filter(d => d.slag.lista === 'repetitionsbocker' && harInnehall(d.slag.niva.id, d.t) && !harUppgifter(d.t, d.slag.niva.id))
      .map(d => ({ t: d.t, n: d.slag.niva.id, titel: d.titel, lasa: true }));
  }
  // Ett block i dokumentet (bokskal/pdf/pdf.js: modellen). Länkar, sidbrytningar och övningar står inte där.
  function pdfPost(b) {
    if (!b) return null;
    if (b.typ === 'rubrik') return { typ: 'h3', text: b.text };
    if (b.typ === 'underrubrik') return { typ: 'h4', text: b.text };
    if (b.typ === 'text') return { typ: 'p', text: b.text };
    if (b.typ === 'punkter' || b.typ === 'numrerad') return { typ: b.typ === 'punkter' ? 'ul' : 'ol', punkter: b.punkter || [] };
    if (b.typ === 'ruta') return { typ: 'ruta', rubrik: b.rubrik, text: b.text, punkter: b.punkter, fundera: b.fundera };   // fundera: Geografibok
    if (b.typ === 'rader') return (b.rader || []).map(r => ({ typ: 'p', text: r }));
    if (b.typ === 'exempel') return { typ: 'ruta', rubrik: 'Exempel: ' + (b.rubrik || ''), _rader: (b.stycken || [b.rader || []]).flat() };
    if (b.typ === 'prova') return { typ: 'ruta', rubrik: 'Prova själv', _rader: b.rader || [] };
    if (b.typ === 'jamforelse') return (b.kolumner || []).map(k => ({ typ: 'ruta', rubrik: k.rubrik, punkter: k.punkter }));
    if (b.typ === 'tabell') return (b.rader || []).map(r => ({ typ: 'p', text: r.join(' – ') })).concat(b.fotnot ? [{ typ: 'p', text: b.fotnot }] : []);
    if (b.typ === 'formel') return { typ: 'p', text: b.uttryck + (typeof b.forklaring === 'string' ? ' – ' + b.forklaring : '') };
    if (b.typ === 'figur') return { typ: 'figur', b };
    if (b.typ === 'bild') return [b.guide && b.guide.length && { typ: 'ruta', rubrik: '👁 Titta efter', punkter: b.guide },
      { typ: 'figur', b: { bild: b.fil, beskrivning: b.beskrivning, bildtext: b.bildtext } }].filter(Boolean);
    return null;
  }
  function pdfModell() {
    const ex = extraFor(textId), bocker = pdfBocker(), flera = bocker.length > 1;
    const delar = bocker.map(b => {
      const rubrik = b.lasa ? (flera ? b.titel.replace(/^Läsa:\s*/, '') : null) : ([b.bokstav, b.titel].filter(Boolean).join(' ') || null);
      const innehall = [];
      nivadata[bokNyckel(b.t, b.n)].avsnitt.forEach(a => {
        if (a.titel && !(rubrik && a.titel === b.titel)) innehall.push({ typ: 'h2', text: a.titel });
        const block = Array.isArray(a.block) ? a.block
          : (a.sidor || []).flatMap(x => (x.titel ? [{ typ: 'rubrik', text: x.titel }] : []).concat(x.block || []));
        block.forEach(x => [].concat(pdfPost(x) || []).forEach(p => {
          if (p._rader) { innehall.push({ typ: 'ruta', rubrik: p.rubrik }); p._rader.forEach(r => innehall.push({ typ: 'p', text: r })); }
          // (en repetitionsbok: avsnitt utan påståenderubrik har avsnittets namn som första rubrik – den står en gång)
          else if (!(p.typ === 'h3' && innehall.length && innehall[innehall.length - 1].typ === 'h2' && innehall[innehall.length - 1].text === p.text)) innehall.push(p);
        }));
      });
      return { rubrik, nySida: !!rubrik, innehall };
    });
    const amne = info.amne || '';
    return { titel: info.titel, filnamn: [amne, info.titel].filter(Boolean).join(' – ').replace(/[\\/:*?"<>|]/g, '') + '.pdf',
      overrad: [info.overrad, info.nummer && 'Avsnitt ' + romersk(info.nummer)].filter(Boolean).join(' · '),
      niva: ex ? null : 'Nivå: ' + nivaNamn(nivaId), delar };
  }
  // En figur som bild (PNG), med beskrivningen som text under; går det inte står bara beskrivningen
  function pdfFigur(b) {
    const f = figurer[b.namn], r = f ? f(b) : null, svg = r && (typeof r === 'string' ? r : r.svg);
    const beskrivning = b.beskrivning || (r && r.beskrivning) || null, bildtext = b.bildtext || null;
    const utan = () => ({ typ: 'bild', src: null, beskrivning, bildtext, _text: true });
    if (!svg && typeof b.bild !== 'string') return Promise.resolve(utan());
    return new Promise(ok => {
      const img = new Image();
      img.onload = () => {
        const bredd = img.naturalWidth || 800, hojd = img.naturalHeight || 500, k = Math.max(1, 1600 / bredd);
        const c = h('canvas', { width: Math.round(bredd * k), height: Math.round(hojd * k) }), x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
        try { ok({ typ: 'bild', src: c.toDataURL('image/png'), bredd, hojd, beskrivning, bildtext }); } catch (e) { ok(utan()); }
      };
      img.onerror = () => ok(utan());
      img.src = svg ? 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(/xmlns=/.test(svg) ? svg : svg.replace('<svg', '<svg xmlns="http://www.w3.org/2000/svg"')) : b.bild;
    });
  }
  let pdfFiler = null;
  const laddaSkript = src => new Promise((ok, fel) => { const s = h('script', { src }); s.onload = ok; s.onerror = () => fel(new Error(src + ' saknas')); document.head.append(s); });
  async function laddaNedPdf(knapp) {
    if (knapp.disabled) return;
    knapp.disabled = true; knapp.setAttribute('aria-busy', 'true');
    ui.meddela.textContent = 'PDF:en görs …';
    try {
      pdfFiler = pdfFiler || Promise.all(['pdf/jspdf.umd.min.js', 'pdf/typsnitt-pdf.js', 'pdf/pdf.js'].map(x => laddaSkript(MOTOR_BAS + x)));
      await pdfFiler;
      const m = pdfModell();
      for (const d of m.delar) d.innehall = await Promise.all(d.innehall.map(p => p.typ === 'figur' ? pdfFigur(p.b) : p));
      m.delar.forEach(d => { d.innehall = d.innehall.flatMap(p => p._text ? [p.bildtext && { typ: 'p', text: p.bildtext }, p.beskrivning && { typ: 'p', text: p.beskrivning }].filter(Boolean) : [p]); });
      window.BokPdf.skapa(m).save(m.filnamn);
      ui.meddela.textContent = 'PDF:en är nedladdad: ' + m.filnamn;
    } catch (e) {
      pdfFiler = null;
      console.warn('Bok: PDF:en kunde inte göras –', e);
      ui.meddela.textContent = 'Det gick inte att göra PDF:en.';
    }
    knapp.disabled = false; knapp.removeAttribute('aria-busy');
  }

  /* ---------- Kontrolläget: ?kontroll i adressen ---------- */

  // Det som motorn kan se i data men inte rita rätt: okända blocktyper och figurer, länkar till okända hjälpmedel, och
  // numrerade avsnitt som inte slutar med en länk till öva/självskattning (varning).
  function strukturkoll(bok, ut) {
    const ids = hjalpmedel().map(x => x.id);
    for (const p of bok.poster) {
      const b = p.b, kalla = `${bok.id}, ”${p.avsnitt.titel}”`;
      if (!b) continue;
      if (!blocktyper[b.typ] && b.typ !== 'sidbrytning' && b.typ !== 'uppgift') ut.problem.push(`${kalla}: okänd blocktyp ”${b.typ}”`);
      if (b.typ === 'figur' && !figurer[b.namn]) ut.problem.push(`${kalla}: figuren ”${b.namn}” finns inte`);
      // bilden (2026-12-05): fil, måtten och beskrivningen (alt-texten) krävs
      if (b.typ === 'bild' && (!b.fil || !(b.bredd > 0) || !(b.hojd > 0) || !b.beskrivning)) ut.problem.push(`${kalla}: bilden ”${b.fil || ''}” saknar fil, bredd, hojd eller beskrivning`);
      if (b.typ === 'bild' && b.guide !== undefined && !(Array.isArray(b.guide) && b.guide.length && b.guide.every(x => typeof x === 'string' && x.trim())))
        ut.problem.push(`${kalla}: bildens guide (”${b.fil || ''}”) ska vara en lista med punkter (text)`);
      // en övning (arbetsorder 2026-11-23): ett id (elevens svar sparas på det), facit på varje rad, och prompten med platshållaren
      if (b.typ === 'uppgift') ut.problem.push(`${kalla}: övningen ”${b.id || ''}” har ett okänt slag ”${b.slag}” (kryss, lucktext, flerval, urval, matchning, oppen, bild, citat eller tabell) eller inga rader`);
      if (b.uppgift && bok.poster.find(x => x.b && x.b.uppgift === b.uppgift) === p) {
        const U = b.uppgift, namn = `${kalla}: övningen ”${U.id || '(utan id)'}”`;
        if (!U.id) ut.problem.push(`${namn} saknar id (elevens svar sparas på det)`);
        // urvalet: minst två alternativ, de rätta bland dem (minst ett, inga dubbletter), och hogst minst så många som de rätta
        if (U.slag === 'urval') {
          const n = U.alternativ.length, r = Array.isArray(U.svar) ? U.svar : [];
          if (n < 2) ut.problem.push(`${namn}: urvalet har färre än två alternativ`);
          if (!r.length || !r.every(i => Number.isInteger(i) && i >= 0 && i < n) || new Set(r).size !== r.length) ut.problem.push(`${namn}: svar ska vara de rätta alternativens index (0–${n - 1}), minst ett`);
          if (U.hogst !== undefined && !(Number.isInteger(U.hogst) && U.hogst >= r.length)) ut.problem.push(`${namn}: hogst ska vara ett heltal, minst lika många som de rätta`);
        }
        // matchningen: minst två begrepp, varje rad (och exempelrad) ett begrepp bland dem, och inget begrepp två gånger i facit
        if (U.slag === 'matchning') {
          const n = Array.isArray(U.alternativ) ? U.alternativ.length : 0, f = U.rader.map(x => x.svar);
          if (n < 2) ut.problem.push(`${namn}: matchningen har färre än två begrepp`);
          U.rader.forEach((x, k) => { if (!(Number.isInteger(x.svar) && x.svar >= 0 && x.svar < n)) ut.problem.push(`${namn}: rad ${x.etikett || k + 1} saknar facit (svar: begreppets index, 0–${Math.max(n - 1, 0)})`); });
          if (new Set(f).size !== f.length) ut.problem.push(`${namn}: samma begrepp står två gånger i facit – det kan inte bli rätt på båda`);
          if (!U.rader.some(x => !x.exempel)) ut.problem.push(`${namn}: matchningen har bara exempelrader`);
        }
        if (U.slag === 'kryss') {
          // kolumn-kryss: varje block har 2–3 kolumner, och varje rad ett facit bland dem
          let nr = 0;
          (Array.isArray(U.delar) ? U.delar : [{ kolumner: U.kolumner, staplad: U.staplad, rader: U.rader }]).forEach((del, di) => {
            const k = Array.isArray(del.kolumner) ? del.kolumner.length : 0;
            if (k < 2) ut.problem.push(`${namn}${U.delar ? `, block ${di + 1}` : ''}: kolumner ska vara två eller fler namn, t.ex. ['Ja', 'Nej']`);
            // (staplad kryssruta, 2026-11-26: staplad är true eller saknas)
            if (del.staplad !== undefined && del.staplad !== true) ut.problem.push(`${namn}${U.delar ? `, block ${di + 1}` : ''}: staplad ska vara true eller saknas`);
            if (!Array.isArray(del.rader) || !del.rader.length) ut.problem.push(`${namn}${U.delar ? `, block ${di + 1}` : ''}: inga rader`);
            (del.rader || []).forEach(x => { nr++; if (!(Number.isInteger(x.svar) && x.svar >= 0 && x.svar < k)) ut.problem.push(`${namn}: rad ${nr} saknar facit (svar: kolumnens index, 0–${Math.max(k - 1, 1)})`); });
          });
        }
        // flervalet: varje rad har minst två alternativ och ett facit bland dem
        if (U.slag === 'flerval') U.rader.forEach((x, k) => {
          const n = Array.isArray(x.alternativ) ? x.alternativ.length : 0;
          if (n < 2) ut.problem.push(`${namn}: rad ${k + 1} har färre än två alternativ`);
          else if (!(Number.isInteger(x.svar) && x.svar >= 0 && x.svar < n)) ut.problem.push(`${namn}: rad ${k + 1} saknar facit (svar: alternativets index, 0–${n - 1})`);
        });
        // citatet: stycken (text, eller en lista med punkter); tabellen: rader av celler, lika många som kolumnernas namn
        const text = t => typeof t === 'string' && t.trim();
        if (U.slag === 'citat' && !(Array.isArray(U.rader) && U.rader.every(t => text(t) || (Array.isArray(t) && t.length && t.every(text))))) ut.problem.push(`${namn}: citatet saknar text`);
        if (U.slag === 'tabell') {
          const bredd = Array.isArray(U.rubriker) ? U.rubriker.length : (U.rader[0] || []).length;
          if (!U.rader.every(rad => Array.isArray(rad) && rad.length === bredd && rad.every(c => typeof c === 'string'))) ut.problem.push(`${namn}: tabellens rader ska ha lika många celler (text) som kolumnerna`);
        }
        if (U.slag === 'lucktext') U.rader.forEach((x, k) => {
          const s = [].concat(x.svar || []).filter(Boolean);
          if (!s.length) ut.problem.push(`${namn}: lucka ${k + 1} saknar facit`);
          else if (!(U.ordbank || []).some(o => normSvar(o) === normSvar(s[0]))) ut.problem.push(`${namn}: facit ”${s[0]}” i lucka ${k + 1} står inte bland begreppen`);
        });
        if (U.slag === 'bild') {
          const B = U.bild || {};
          if (!B.fil || !(B.bredd > 0) || !(B.hojd > 0)) ut.problem.push(`${namn}: bilden behöver fil, bredd och hojd (bildens mått i pixlar)`);
          if (!B.beskrivning) ut.problem.push(`${namn}: bilden behöver en beskrivning (för den som inte ser den)`);
          if (!B.kalla) ut.problem.push(`${namn}: bilden behöver en källa (kalla)`);
        }
        if (U.slag === 'oppen' && !(typeof U.prompt === 'string' && U.platshallare && U.prompt.includes(U.platshallare)))
          ut.problem.push(`${namn}: prompten saknar platshållaren (platshallare), där elevens svar ska stå`);
        if (U.slag === 'oppen' && U.ettFalt !== undefined && U.ettFalt !== true) ut.problem.push(`${namn}: ettFalt är true eller saknas`);
      }
      if (b.typ === 'lank') [].concat(b.till || []).filter(id => !ids.includes(id))
        .forEach(id => ut.problem.push(`${kalla}: länk till okänt hjälpmedel ”${id}”`));
      // en länk till en annan bok: boken finns på den här avsnittssidan, och avsnittet finns i den
      // (rutan "Vill du gå vidare?", arbetsorder 13: länken går till ett avsnitts början, och texten är avsnittets nummer
      // och titel)
      const vid = b.typ === 'vidare' ? `rutan ”${VIDARE_RUBRIK}”: ` : '';
      // (och länkarna i löptexten, [text](#bok/ankare), 2026-11-11)
      const iText = [...JSON.stringify(b, (k, v) => k === 'grupp' ? undefined : v).matchAll(BOKLANK_INLINE)].map(m => ({ text: m[1], bok: m[2], ankare: m[3] || null }));
      iText.forEach(l => (ut.textlankar || (ut.textlankar = [])).push({ text: bok.text, niva: bok.niva, mal: l.bok, ankare: l.ankare, lanktext: l.text }));
      [].concat(b.typ === 'bokref' ? b.lankar.filter(l => l.bok) : b.typ === 'boklank' ? [{ bok: b.bok, text: b.bok }] : b.typ === 'vidare' ? b.lankar.filter(l => !l.href) : [], iText).forEach(l => {
        const ex = extraFor(l.bok);
        if (!ex) ut.problem.push(`${kalla}: ${vid}länken ”${l.text}” går till boken ”${l.bok}”, som inte finns på avsnittssidan`);
        else if (l.ankare && harInnehall(ex.slag.niva.id, l.bok)) {
          const mal = byggBok(ex.slag.niva.id, l.bok).ankare.get(l.ankare);
          if (!mal) ut.problem.push(`${kalla}: ${vid}länken ”${l.text}” går till ”${l.ankare}”, som inte finns i ${ex.titel}`);
          else if (vid && (mal.typ !== 'avsnittsstart' || `${mal.avsnitt.nummer}. ${mal.avsnitt.titel}` !== l.text))
            ut.problem.push(`${kalla}: ${vid}länken ”${l.text}” går till ”${mal.avsnitt.nummer ? mal.avsnitt.nummer + '. ' : ''}${mal.avsnitt.titel}”` + (mal.typ !== 'avsnittsstart' ? ' (inte ett avsnitts början)' : ''));
        }
      });
      // En läsplats (ett block-id) slås upp bland adresserna först: samma namn som en annan rubriks adress ger fel plats
      const a = bok.ankare.get(p.id);
      if (a && a !== p) ut.problem.push(`${kalla}: blockets id ”${p.id}” är också adressen till rubriken ”${renText(a.b ? a.b.text : a.avsnitt.titel)}” – byt id`);
    }
    // Gränsen för väg 3 (efterpasset, 2026-11-24): en bok med till får inte ha figurer eller formler. En utfyllnadssida
    // flyttar sidorna efter den ett steg, och då kan en figur hamna på ett annat uppslag än stycket (uppslagsregeln).
    bok.avsnitt.filter(a => a.till && !['vanster', 'hoger'].includes(a.till)).forEach(a => ut.problem.push(`${bok.id}, ”${a.titel}”: till ska vara 'vanster' eller 'hoger', inte ”${a.till}”`));
    bok.poster.filter(p => p.typ === 'sidbrytning' && p.b && p.b.till && !['vanster', 'hoger'].includes(p.b.till))
      .forEach(p => ut.problem.push(`${bok.id}, ”${p.avsnitt.titel}”: en sidbrytning har till ”${p.b.till}” – 'vanster' eller 'hoger'`));
    if (harTill(bok) && bok.poster.some(p => MED_UPPSLAG.includes(p.typ)))
      ut.problem.push(`${bok.id}: boken har både vänster- och högersidor (till) och figurer eller formler – det klarar efterpasset inte (se PLATTFORMS-ANDRINGAR)`);
    // Länken till hjälpmedlen står sist i det sista numrerade avsnittet (och i Sammanfattningen), inte i varje avsnitt.
    // En djupdykning behöver ingen länk.
    const numrerade = ddFor(bok.text) ? [] : bok.delar.filter(d => d.avsnitt.nummer), d = numrerade[numrerade.length - 1];
    const sista = d && d.poster.filter(p => p.typ !== 'upphov').pop();
    if (d && (!sista || sista.typ !== 'lank')) ut.varningar.push(`${bok.id}: det sista avsnittet ”${d.avsnitt.titel}” slutar inte med en länk till hjälpmedlen`);
  }

  // Varje bok bryts i Chromebookens två mått och i det här fönstret (på mobilen: mobilens mått). Rött: en sida som
  // inte får plats, ett brott mot brytningsreglerna eller en tunn sida (under 40 %, utom sist i ett avsnitt eller
  // före en sidbrytning).
  function kontrollera() {
    const ut = { problem: problem.slice(), varningar: [], nivaer: {}, textlankar: [] };
    // Grindens prov (2026-11-11): textens egna hjälpmedel (föreläsning och musikvideo per avsnitt), och länkarna i
    // löptexten (fylls i av strukturkoll)
    ut.textHjalpmedel = Object.fromEntries((info.texter || []).map(t => [t.id, Object.fromEntries(HJALPMEDEL
      .map(([id]) => [id, textHjalpmedel(t.id, id) && textHjalpmedel(t.id, id).href]).filter(([, v]) => v))]));
    if (kapitel && kapitel.illustration && !illustrationer[kapitel.illustration]) ut.problem.push(`kapitel.js: illustrationen ”${kapitel.illustration}” finns inte (Bok.illustration i figurer.js)`);
    ut.omslag = !!kapitel;
    const mobil = matchMedia(MOBIL).matches;
    const storlekar = MALSKARMAR.map(([n, B, H]) => [n, B, H, false]);
    // Mobilen: boken har en list överst (44 px) och en längst ner (52 px), se bok.css
    storlekar.push(mobil ? ['mobilen (det här fönstret)', innerWidth, innerHeight - 96, true] : ['det här fönstret', innerWidth, innerHeight, false]);
    let antalFel = 0;
    const rader = [];
    // Varje bok: en per nivå, och per text om delkapitlet har texter (nyckeln då "text/nivå"); varje djupdykning
    for (const x of allaBocker()) {
      const t = { id: x.t, titel: x.titel }, n = x.n;
      const nyck = bokNyckel(t.id, n.id), namn = ddFor(t.id) ? `${ddFor(t.id).slag.niva.namn} ”${t.titel}”` : (t.id ? t.titel + ', ' : '') + nivaNamn(n.id);
      if (!(nyck in nivadata)) { ut.nivaer[nyck] = 'saknas'; rader.push(`${namn}: saknas`); continue; }
      if (!harInnehall(n.id, t.id)) { ut.nivaer[nyck] = 'tom – kommer'; rader.push(`${namn}: tom – kommer`); continue; }
      const bok = byggBok(n.id, t.id), matt = {};
      strukturkoll(bok, ut);
      for (const [mnamn, B, H, m] of storlekar) {
        const g = geometri(B, H, m), r = bryt(bok, g), { brott, tunna, varningar } = regelkoll(r, bok);
        varningar.forEach(x => ut.varningar.push(`${namn}, ${mnamn}: ${x}`));
        const for_stora = r.sidor.filter(s => s.over).map(s => ({ sida: s.nr, px: s.over }));
        // Elevens brytning litar på räkningen (provar bara nära 40 %-gränsen); den ska bli densamma som den provade
        const spar = x => x.sidor.map(s => s.poster.map(p => p.id).join(',')).join('|');
        if (spar(paginera(bok, g, false)) !== spar(r)) brott.push('elevens snabba brytning skiljer sig från den provade (räkningen stämmer inte)');
        antalFel += for_stora.length + brott.length + tunna.length;
        brott.concat(tunna).forEach(x => ut.problem.push(`${namn}, ${mnamn}: ${x}`));
        matt[mnamn] = { storlek: `${Math.round(B)}×${Math.round(H)}`, text: g.fs.toFixed(2) + ' px', uppslag: g.uppslag, sidor: r.sidor.length,
          ms: r.ms, for_stora, brott, tunna, minstFylld: Math.round(100 * Math.min(...r.sidor.filter(s => s.typ !== 'innehall' && !s.sist).map(s => s.fyll), 1)) };
      }
      ut.nivaer[nyck] = { sidor: Math.max(...Object.values(matt).map(m => m.sidor)), matt };
      rader.push(`${namn}: ` + Object.entries(matt).map(([mnamn, m]) =>
        `${mnamn} (${m.storlek}, ${m.text}) ${m.sidor} sidor, ` + (m.for_stora.length ? 'får inte plats – ' + m.for_stora.map(f => `sida ${f.sida} (+${f.px} px)`).join(', ') : 'alla får plats')).join('; '));
    }
    // Grindens prov: rubrikernas adresser i boken som visas (adress → block)
    // (rubrikernas adresser räknas per nivå: avsnitt-id-n är den n:te rubriken i avsnittet på just den nivån)
    if (nivaId) { ut.ankare = [...byggBok(nivaId).ankare].map(([a, p]) => [adress(a).slice(1), p.id]); ut.niva = nivaId; }
    else {
      // en sida utan nivåer (bara fristående böcker): adresserna i den första boken med innehåll
      const ex = fristaende().find(d => harInnehall(d.slag.niva.id, d.t));
      if (ex) ut.ankare = [...byggBok(ex.slag.niva.id, ex.t).ankare].map(([a, p]) => [ex.t + '/' + a, p.id]);
    }
    ut.gron = !ut.problem.length && !antalFel;
    document.body.dataset.kontroll = JSON.stringify(ut);
    let p = document.querySelector('.kontrollpanel');
    if (!p) { p = h('div', { class: 'kontrollpanel' }); document.body.append(p); }
    p.classList.toggle('fel', !ut.gron);
    p.replaceChildren(h('strong', null, 'Kontroll: '), ut.gron ? 'grönt' : 'rött',
      ...rader.map(r => h('div', null, r)),
      ...ut.problem.map(r => h('div', { class: 'kp-fel' }, r)),
      ...ut.varningar.map(r => h('div', { class: 'kp-varning' }, r)));
    if (oppen) { aktuell = null; layout(); rita(null); }
  }

  function visaFel(e) {
    console.error(e);
    document.body.append(h('div', { class: 'felmeddelande' }, h('strong', null, 'Boken kunde inte visas. '), e.message));
  }

  /* ---------- Det som innehållet anropar ---------- */

  window.Bok = {
    delkapitel(uppgifter) {
      info = Object.assign({ nivaer: NIVAER, standardniva: 'standard' }, uppgifter);
      if (info.texter && !info.texter.length) delete info.texter;
      if (info.texter) info.texter.forEach((t, i) => {
        if (!t.id || !/^[a-z0-9-]+$/.test(t.id) || info.texter.findIndex(x => x.id === t.id) !== i) anmal(`delkapitel.js: text ${i + 1} behöver ett eget id (a–z, 0–9, -), det blir mappen innehall/<id>/`);
        if (!t.titel) anmal(`delkapitel.js: texten ”${t.id}” saknar titel`);
      });
      SLAG.forEach(s => (info[s.lista] || []).forEach((d, i, l) => {
        if (!d.id || !/^[a-z0-9-]+$/.test(d.id) || l.findIndex(x => x.id === d.id) !== i) anmal(`delkapitel.js: ${s.lista}: bok ${i + 1} behöver ett eget id (a–z, 0–9, -)`);
        if (!d.titel || !d.fil) anmal(`delkapitel.js: ${s.lista}: boken ”${d.id}” behöver titel och fil`);
      }));
      // som i plattformens andra böcker: "Fysik – Kraft och rörelse – 1. Repetition"
      const smulor = (info.smulor || [info.amne]).map(x => typeof x === 'string' ? x : x.text);
      document.title = smulor.concat(delkapitelNamn()).filter(Boolean).join(' – ');
      const adress = new URLSearchParams(location.search);
      kontroll = adress.has('kontroll');
      provaRubrikSist = kontroll && adress.get('prova') === 'rubrik-sist';   // grindens negativa prov, se paginera
      provaLangsam = kontroll && adress.get('prova') === 'langsam';
      provaRuta = kontroll && ['formel-skild', 'exempel-delat', 'svar-ensam', 'prova-delad', 'exempel-mellanled', 'punktlista-delad', 'rader-mellanled', 'punkt-ensam'].includes(adress.get('prova')) ? adress.get('prova') : null;
      provaVidare = kontroll && adress.get('prova') === 'vidare-fel';           // rutan "Vill du gå vidare?" (arbetsorder 13)
    provaTextlank = kontroll && adress.get('prova') === 'textlank-fel';       // en länk i löptexten (2026-11-11)
      provaExempelHelt = kontroll && adress.get('prova') === 'exempel-helt';    // exempelregeln avstängd (arbetsorder 13)
      provaListaHel = kontroll && adress.get('prova') === 'punktlista-hel';     // …för punktlistor (arbetsorder 31)
      // Bladvändning På (blad) eller Av (direkt); den som valt "Snabb" (före 2026-11-04) får På
      vandning = lager.hamta(nyckel('vandning'), 'blad') === 'direkt' ? 'direkt' : 'blad';
      helskarm = lager.hamta(nyckel('lashelskarm'), true);
      reglage = lager.hamta(nyckel('lasreglage'), 'alltid');
      byggHubb();
      byggBokram();
      Promise.all([laddaKapitel(), ...allaBocker().map(x => laddaNiva(x.n, x.t))]).then(() => {
        // Texten: den i adressen (?text=), den eleven läste senast, annars den första som har innehåll
        if (info.texter) textId = [adress.get('text'), lager.hamta(nyckel('text'), null), ...info.texter.map(t => t.id)]
          .find(t => t && info.texter.some(x => x.id === t) && info.nivaer.some(n => harInnehall(n.id, t))) || info.texter[0].id;
        const id = [adress.get('niva'), lager.hamta(nyckel('niva'), null), info.standardniva, ...info.nivaer.map(n => n.id)].find(x => x && harInnehall(x));
        if (id) satsNiva(id);
        ritaHubb();
        // En adress som pekar på en rubrik (#atomer-2) öppnar boken där. Hubben läggs under i historiken, så att
        // Stäng och bakåt leder dit och inte bort från delkapitlet.
        const mal = platsIAdressen();
        if (mal && (nivaId || extraFor(mal.split('/')[0]))) { history.replaceState(null, '', utanHash()); oppnaAdress(mal); }
        // Brytningen mäter texten: när typsnitten har laddats görs den om (och sparas), och först då kontrolleras boken.
        // Omslagets typsnitt laddas med (Marcellus används bara där), så att titeln mäts i rätt typsnitt.
        const typsnitt = !document.fonts ? [] : [document.fonts.ready,
          ...(kapitel ? ['30px "Marcellus SC"', '50px "Marcellus"'].map(f => document.fonts.load(f).catch(() => {})) : [])];
        Promise.all(typsnitt).then(() => {
          typsnittKlara = true;
          Object.values(bocker).forEach(b => { b.brytningar = {}; });
          if (oppen) { aktuell = null; layout(); rita(null); }
          if (kontroll) requestAnimationFrame(kontrollera);
        });
        document.body.dataset.klar = '1';
      }).catch(visaFel);
    },
    niva(id, data) {
      const s = document.currentScript, t = (s && s.dataset.text) || '';
      try { nivadata[bokNyckel(t, id)] = normalisera(id, data, nivaFil(t, id)); } catch (e) { anmal(e.message); }
    },
    // Kapitlets kapitel.js: det som är gemensamt för delkapitlen – omslagets överrad, titel, illustration och upphov
    kapitel(uppgifter) {
      kapitel = Object.assign({}, uppgifter);
      ['titel', 'illustration'].forEach(k => { if (!kapitel[k]) anmal(`kapitel.js: omslaget saknar ${k}`); });
    },
    blocktyp(namn, fn) { blocktyper[namn] = fn; },
    uppgiftRattning,                                 // övningarnas rättning (ren funktion), för grinden
    kopieraTillAI,                                   // AI-återkopplingen (PILOT 2026-12-04: också elevbokens AI-hjälp)
    pdfModell: () => info ? pdfModell() : null,      // Ladda ned PDF (PILOT 2026-12-04): avsnittet som dokumentets modell
    figur(namn, fn) { figurer[namn] = fn; },
    illustration(namn, fn) { illustrationer[namn] = fn; },
    get sida() { return nr; },
    get plats() { return plats; },                 // läsplatsen: ett block (post-id), 'innehall' eller 'omslag'
    get oppen() { return oppen; },
    sidaFor: x => oppen ? sidaFor(x) : null,       // sidan med ett block eller en rubrik, i den öppna boken
    // Bok.matSidor() bryter boken i Chromebookens fönstermått (eller {sb, sh, fs}) och returnerar sidorna som inte
    // får plats och brotten mot reglerna.
    matSidor(storlek) {
      if (!nivaId) return [];
      const g = storlek ? Object.assign({ uppslag }, storlek) : geometri(MALSKARMAR[0][1], MALSKARMAR[0][2], false);
      const bok = byggBok(nivaId), r = paginera(bok, g);
      if (oppen) { aktuell = null; layout(); rita(null); }
      // sidor: blocken (post-id) på varje sida – grinden jämför brytningen innan och efter att bilderna laddats
      return { for_stora: r.sidor.filter(s => s.over).map(s => ({ sida: s.nr, px: s.over })), ...regelkoll(r, bok),
        sidor: r.sidor.map(s => s.poster.filter(iFlodet).map(p => p.id)),
        bilder: [...r.bildB.keys()].map(e => { const p = bok.poster.find(q => q.el === e), m = p && r.matt.get(p);
          return { post: e.dataset.post, laddad: e.querySelector('img').naturalWidth > 0, bredd: r.bildB.get(e), hojd: m ? Math.round(10 * (m.bottom - m.top)) / 10 : null }; }) };
    },
    // Brytningens tid (ms) för varje bok (text × nivå med innehåll), som för eleven (inte strikt), utan sparad
    // brytning. Ett varv bryter boken i vart och ett av Chromebookens två mått och räknar det längsta av de två. Först
    // ett uppvärmningsvarv som inte räknas, sedan `varv` mätvarv (minst 5): medianen och det längsta per bok.
    // Sidans väntande layout (till exempel efter ett nytt fönstermått) görs före varje brytning, så att den inte räknas in.
    brytTid(varv = 5) {
      // (en sida med bara fristående böcker har ingen vald nivå, men böcker att mäta)
      if (!allaBocker().some(x => harInnehall(x.n.id, x.t))) return null;
      varv = Math.max(5, varv);
      const median = a => { const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
      const rund = x => Math.round(10 * x) / 10;
      // varje bok: texterna på varje nivå och djupdykningarna
      const ut = allaBocker().filter(x => harInnehall(x.n.id, x.t)).map(({ t, n }) => {
        const bok = byggBok(n.id, t);
        const ettVarv = () => Math.max(...MALSKARMAR.map(([, B, H]) => { void document.body.offsetHeight; return paginera(bok, geometri(B, H, false), false).ms; }));
        ettVarv();                                                     // uppvärmning, räknas inte
        const tider = Array.from({ length: varv }, ettVarv);
        return { bok: bokNyckel(t, n.id), median: rund(median(tider)), max: rund(Math.max(...tider)), varv: tider };
      });
      if (oppen) { aktuell = null; layout(); rita(null); }
      return { bocker: ut, median: Math.max(...ut.map(b => b.median)), max: Math.max(...ut.map(b => b.max)) };
    },
    // Sidindelningen för varje bok med innehåll, för jämförelsen före och efter en ändring i brytningen
    // (verktyg/brytning-jamfor.js, 2026-11-08): Chromebookens två mått och det här fönstret (mobilen: mobilens mått),
    // elevens brytning och kontrollägets provade. Varje sida: blockens id, och för en provad sida fyllnaden och det som
    // inte får plats. Ändrar inget i boken.
    sidindelning() {
      const mobil = matchMedia(MOBIL).matches;
      const storlekar = MALSKARMAR.map(([n, B, H]) => [n, B, H, false]);
      storlekar.push(mobil ? ['mobilen (det här fönstret)', innerWidth, innerHeight - 96, true] : ['det här fönstret', innerWidth, innerHeight, false]);
      // (en punktlistas punkter räknas som listan: dess id en gång per sida, arbetsorder 16)
      // (och raderna i rader i följd som blocket, arbetsorder 21)
      // (och ett citats stycken som citatet, 2026-11-25)
      const ids = s => s.poster.map(p => p.typ === 'punktdel' || p.typ === 'raddel' || (p.typ === 'uppgiftscitat' && p.ruta) ? p.ruta.id : p.id).filter((x, i, a) => x !== a[i - 1]);
      const spar = r => r.sidor.map(s => ids(s).join(',') + (s.over ? ` +${s.over}` : '') + (s.fyll !== undefined ? ` ${s.fyll.toFixed(4)}` : ''));
      const ut = {};
      for (const x of allaBocker().filter(x => harInnehall(x.n.id, x.t))) {
        const bok = byggBok(x.n.id, x.t), m = {};
        for (const [mnamn, B, H, mb] of storlekar) { const g = geometri(B, H, mb); m[mnamn] = { elev: spar(paginera(bok, g, false)), provad: spar(paginera(bok, g, true)) }; }
        ut[bokNyckel(x.t, x.n.id)] = m;
      }
      if (oppen) { aktuell = null; layout(); rita(null); }
      return ut;
    },
    gaTill: n => { if (oppen) gaTill(n, { hopp: true }); else oppnaBok(n); }
  };
})();
