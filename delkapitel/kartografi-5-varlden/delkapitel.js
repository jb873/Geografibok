/* Kartografi & vår värld, delkapitel 5 Världen – en bok per text (A–D), bokmotorn i bokskal/.
 * Kapitlets sida är delkapitel/kartografi/index.html. Bara data här: titel, texter och hjälpmedel.
 * Innehållet ligger i innehall/<text>/<nivå>.js, ordagrant ur kallor/<text>-<nivå>.md. */
Bok.delkapitel({
  id: 'geografi-kartografi-5-varlden',
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' }, { text: 'Kartografi & vår värld', href: '../kartografi/index.html' }],
  nummer: 5,
  titel: 'Världen',
  undertitel: 'Länder, regioner, berg, floder och städer',
  overrad: 'Kartografi & vår värld',
  texter: [
    { id: 'a', titel: "Länder och gränser" },
    { id: 'b', titel: "Regioner" },
    { id: 'c', titel: "Europa, Asien och Afrika" },
    { id: 'd', titel: "Nord- och Sydamerika, Oceanien och polarområdena" }
  ],
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: 'ova/index.html' },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
