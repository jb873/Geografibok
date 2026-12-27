/* Kartografi & vår värld, delkapitel 1 Jordklotet – en bok per text (A–E), bokmotorn i bokskal/.
 * Kapitlets sida är delkapitel/kartografi/index.html. Bara data här: titel, texter, övningsböcker och hjälpmedel.
 * Innehållet ligger i innehall/<text>/<nivå>.js, ordagrant ur kallor/<text>-<nivå>.md. */
Bok.delkapitel({
  id: 'geografi-kartografi-1-jordklotet',
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' }, { text: 'Kartografi & vår värld', href: '../kartografi/index.html' }],
  nummer: 1,
  titel: 'Jordklotet',
  undertitel: 'Jorden, världen, Norden och Sverige',
  overrad: 'Kartografi & vår värld',
  texter: [
    { id: 'a', titel: "År, dygn och årstider" },
    { id: 'b', titel: "Jordklotets indelning" },
    { id: 'c', titel: "Världsdelar, kontinenter och världshav" },
    { id: 'd', titel: "Norden" },
    { id: 'e', titel: "Sverige" }
  ],
  // Fliken Öva: två övningsböcker, och under dem flipcards (ova.html)
  ovningsbocker: [
    { id: 'fragor', titel: 'Frågor', fil: 'innehall/ovningar/fragor.js' },
    { id: 'namngeografi', titel: 'Namngeografi', fil: 'innehall/ovningar/namngeografi.js' }
  ],
  villVetaMer: [
    { href: 'djupdykning-jordaxeln.html', ikon: '🌍', titel: "Tänk om jordaxeln inte lutade?", sammanfattning: "Utan lutning försvinner årstiderna. Med 45 graders lutning får till och med Skåne midnattssol." },
    { href: 'djupdykning-eratosthenes.html', ikon: '📐', titel: "Mannen som mätte jorden med hjälp av skuggor", sammanfattning: "För mer än 2 000 år sedan räknade Eratosthenes ut hur stor jorden är, utan att lämna Egypten." },
    { href: 'djupdykning-antarktis.html', ikon: '🧊', titel: "Vem äger Antarktis?", sammanfattning: "Sju länder gör anspråk på kontinenten, men ingen får bestämma ensam. Hur fungerar det?" },
    { href: 'djupdykning-sapmi.html', ikon: '🦌', titel: "Ett folk som lever i fyra länder", sammanfattning: "Samerna fanns här långt före gränserna. Vad händer när en gräns dras rakt genom ett folks marker?" },
    { href: 'djupdykning-vastervik.html', ikon: '🌊', titel: "Hur såg Västervik ut för 10 000 år sedan?", sammanfattning: "Stora delar av trakten låg under vatten, och utanför bredde en enorm sötvattenssjö ut sig." }
  ],
  hjalpmedel: {
    forelasning:    { href: null },
    ova:            { href: 'ova.html' },
    sjalvskattning: { href: null },
    begreppslista:  { href: null },
    elevbok:        { href: 'elevbok.html' }
  }
});
