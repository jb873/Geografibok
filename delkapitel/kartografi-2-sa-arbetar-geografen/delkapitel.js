/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – en bok per text (A–G), bokmotorn i bokskal/.
 * Kapitlets sida är delkapitel/kartografi/index.html. Bara data här: titel, texter, övningsbok och hjälpmedel.
 * Innehållet ligger i innehall/<text>/<nivå>.js, ordagrant ur kallor/<text>-<nivå>.md. */
Bok.delkapitel({
  id: 'geografi-kartografi-2-sa-arbetar-geografen',
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' }, { text: 'Kartografi & vår värld', href: '../kartografi/index.html' }],
  nummer: 2,
  titel: 'Så arbetar geografen',
  undertitel: 'Frågor, källor, fältstudier, bilder och diagram',
  overrad: 'Kartografi & vår värld',
  texter: [
    { id: 'a', titel: "Vad är geografi?" },
    { id: 'b', titel: "Geografen binder ihop vetenskaperna" },
    { id: 'c', titel: "Frågeställning, källkritik och referat" },
    { id: 'd', titel: "Mönster, modeller och teorier" },
    { id: 'e', titel: "Fältstudier" },
    { id: 'f', titel: "Flyg- och satellitbilder" },
    { id: 'g', titel: "Diagram och tabeller" }
  ],
  // Fliken Öva: övningsboken, och under den flipcards (ova.html)
  ovningsbocker: [
    { id: 'fragor', titel: 'Frågor', fil: 'innehall/ovningar/fragor.js' }
  ],
  villVetaMer: [
    { href: 'djupdykning-kongbergen.html', ikon: '⛰️', titel: "Bergen som aldrig fanns", sammanfattning: "I nästan hundra år visade kartorna en bergskedja som inte fanns. Hur kunde så många ha fel samtidigt?" },
    { href: 'djupdykning-atta-miljarder.html', ikon: '👥', titel: "Hur räknar man åtta miljarder människor?", sammanfattning: "Ingen har räknat alla. Ändå vet vi ungefär hur många vi är. Hur går det till?" },
    { href: 'djupdykning-vem-kontrollerar.html', ikon: '🔍', titel: "Vem kontrollerar forskarna?", sammanfattning: "Ett fel slank in i en av världens viktigaste klimatrapporter. Så upptäcktes det." }
  ],
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: 'ova.html' },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
