/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – en bok per text (A–D), bokmotorn i bokskal/.
 * Kapitlets sida är delkapitel/kartografi/index.html. Bara data här: titel, texter och hjälpmedel.
 * Innehållet ligger i innehall/<text>/<nivå>.js, ordagrant ur kallor/<text>-<nivå>.md. */
Bok.delkapitel({
  id: 'geografi-kartografi-4-kartan-och-jorden',
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' }, { text: 'Kartografi & vår värld', href: '../kartografi/index.html' }],
  nummer: 4,
  titel: 'Kartan och jorden',
  undertitel: 'Gradnät, tidszoner, projektioner och GIS',
  overrad: 'Kartografi & vår värld',
  texter: [
    { id: 'a', titel: "Gradnät, läge och GPS" },
    { id: 'b', titel: "Tidszoner" },
    { id: 'c', titel: "Kartprojektioner och världsbild" },
    { id: 'd', titel: "GIS och samhällsplanering" }
  ],
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: 'ova/index.html' },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
