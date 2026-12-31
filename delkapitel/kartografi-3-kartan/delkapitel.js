/* Kartografi & vår värld, delkapitel 3 Kartan – en bok per text (A–D), bokmotorn i bokskal/.
 * Kapitlets sida är delkapitel/kartografi/index.html. Bara data här: titel, texter och hjälpmedel.
 * Innehållet ligger i innehall/<text>/<nivå>.js, ordagrant ur kallor/<text>-<nivå>.md. */
Bok.delkapitel({
  id: 'geografi-kartografi-3-kartan',
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' }, { text: 'Kartografi & vår värld', href: '../kartografi/index.html' }],
  nummer: 3,
  titel: 'Kartan',
  undertitel: 'Skala, höjdkurvor och tematiska kartor',
  overrad: 'Kartografi & vår värld',
  texter: [
    { id: 'a', titel: "Vad en karta är" },
    { id: 'b', titel: "Skala" },
    { id: 'c', titel: "Olika typer av kartor" },
    { id: 'd', titel: "Tematiska kartor" }
  ],
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: 'ova/index.html' },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
