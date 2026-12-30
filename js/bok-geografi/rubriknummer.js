/* Rubriknummer – numret först i en underrubrik ("3a") i brödtextens typsnitt och i guld, som numret i avsnittsrubriken.
 * Från Kemiboken (js/bok-kemi/rubriknummer.js, 38f61a8; Joachim 2026-12-30). I Marcellus SC läses "3a" annars som "3A".
 * Registreras med Bok.blocktyp och ersätter motorns underrubrik; motorn ändras inte. Motorns symboler är inte åtkomlig
 * utifrån, så den står här som en kopia: ändras den i bokskal/bok.js ska kopian följa med. Guldet: ova.css. */
(function () {
  'use strict';
  if (!window.Bok || !Bok.blocktyp) return;

  // kopia av motorns ENHETER, SYM_ORD, SYM och symboler (bokskal/bok.js)
  const ENHETER = ['km/h', 'm/s²', 'm/s', 'g/cm³', 'kg/m³', 'kg/dm³', 'kWh', 'cm³', 'dm³', 'm³', 'mm²', 'cm²', 'm²', '°C',
    'kPa', 'hPa', 'MPa', 'Pa', 'kHz', 'Hz', 'dB', 'kN', 'mN', 'N', 'kJ', 'MJ', 'J', 'kW', 'MW', 'W', 'kg', 'mg', 'g', 'ton',
    'km', 'dm', 'cm', 'mm', 'nm', 'm', 'min', 'ms', 'h', 's', 'dl', 'cl', 'ml', 'l', 'K', 'mA', 'A', 'kV', 'V', 'Ω', '%'];
  const SYM_ORD = [...new Set([...ENHETER.filter(e => !['min', 'ton'].includes(e)), 'N/kg', 'g', 'm', 'F', 'v', 's', 't'])]
    .sort((a, b) => b.length - a.length).map(e => e.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&'));
  const SYM = new RegExp(`(?<![\\p{L}\\p{N}/])(?:${SYM_ORD.join('|')})(?![\\p{L}\\p{N}/²³])`, 'gu');
  const symboler = html => html.split(/(<[^>]*>)/).map((d, i) => i % 2 ? d : d.replace(SYM, x => `<span class="sym">${x}</span>`)).join('');

  // numret: ett eller två siffror och högst en bokstav, följt av mellanslag eller rubrikens slut ("1a", "3a …", "12";
  // inte "1800-talet" eller "2,5 g")
  const NR = /^(\d{1,2}[a-zåäö]?)(?=\s|$)/;

  Bok.blocktyp('underrubrik', (d, ctx) => {
    const { h, inline } = ctx, text = String(d.text == null ? '' : d.text), m = NR.exec(text);
    if (!m) return h('h3', { class: 'b-rubrik', html: symboler(inline(text)) });
    const rest = text.slice(m[1].length);
    return h('h3', { class: 'b-rubrik' }, h('span', { class: 'nr rubrik-nr' }, m[1]), rest && h('span', { html: symboler(inline(rest)) }));
  });
})();
