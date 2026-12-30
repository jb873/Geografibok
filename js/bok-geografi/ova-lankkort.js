/* Öva-sidans länkkort, från Kemiboken (js/bok-kemi/ova-lankkort.js, 38f61a8). Kort i Öva som inte är en bok i motorn, till
 * exempel Begreppskort, ställs i kortraden (repetitionsböckerna) varje gång motorn ritar den, och ser ut som motorns kort
 * (ova.css). Har sidan ingen bok, som Öva i Jordklotet, står en tom kortrad i sidan.
 *
 *   window.OVA_LANKKORT = [{ titel, href, efter, helt }]   före Bok.delkapitel
 *
 * Utan efter står kortet först. Med efter (en repetitionsboks id i delkapitel.js) står det direkt efter bokens kort.
 * Inbäddad (?embed=1, fliken Öva) får länken samma läge, så att sidan stannar i fliken. Med helt: true (geografins tillägg,
 * Joachim 2026-12-30: kartan i Namngeografi) öppnas sidan i hela fönstret. */
(function () {
  'use strict';
  const kort = () => window.OVA_LANKKORT || [];
  const GRID = '.vill-veta-mer.repetitionsbocker .fordj-kort-grid';
  function lank(k, inbaddad) {
    const a = document.createElement('a'), text = document.createElement('span'), titel = document.createElement('span');
    a.className = 'ova-lankkort';
    a.href = k.href + (inbaddad && !k.helt ? '?embed=1' : '');
    if (k.helt) a.target = '_top';
    text.className = 'fordj-kort-text'; titel.className = 'fordj-kort-titel'; titel.textContent = k.titel;
    text.append(titel); a.append(text);
    return a;
  }
  function satt() {
    const grid = document.querySelector(GRID);
    if (!grid || !kort().length || grid.querySelector(':scope > .ova-lankkort')) return;
    const inbaddad = document.documentElement.classList.contains('inbaddad');
    const forst = [];
    kort().forEach(k => {
      const fore = k.efter && grid.querySelector(`:scope > [data-text="repetition-${k.efter}"]`);
      if (fore) fore.after(lank(k, inbaddad)); else forst.push(lank(k, inbaddad));
    });
    grid.prepend(...forst);
  }
  // motorn ritar korten när sidan byggts och på nytt när en bok stängs (replaceChildren): korten sätts tillbaka då
  new MutationObserver(satt).observe(document.documentElement, { childList: true, subtree: true });
})();
