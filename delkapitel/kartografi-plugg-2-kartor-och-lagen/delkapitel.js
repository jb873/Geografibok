/* Plugg till prov, Kartografi & vår värld, pluggbok II: Kartor och lägen (delkapitel 3–4).
 * Byggd som pluggböckerna i Kemiboken (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker (nivaer: [],
 * flikar: false), korten överst och inledningen under dem. Motorn är bokskal/. Texterna: kallor/. */

Bok.delkapitel({
  id: 'geografi-plugg-till-prov-kartografi-2',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' },
           { text: 'Kartografi & vår värld', href: '../kartografi/index.html' },
           { text: 'Plugg till prov', href: '../kartografi/plugg-till-prov/index.html' }],
  nummer: 2,   // pluggbokens plats på sidan Plugg till prov (I, II, III)
  titel: "Kartor och lägen",
  undertitel: null,
  overrad: 'Kartografi & vår värld · Plugg till prov',
  nivaer: [],
  flikar: false,
  // Texten under korten, ordagrant ur kallor/Plugg-Kartografi-2-temasida-v1.md
  inledning: {
    delar: [
      { rubrik: "1. Beskrivning av området", block: [{ typ: 'lista', punkter: [
        "Hur du läser och väljer kartor, och hur kartan hör ihop med den runda jorden.",
        "Delkapitel 3–4 i Kartografi och vår värld: Kartan och Kartan och jorden."
      ] }] },
      { rubrik: "2. Centralt innehåll", block: [{ typ: 'lista', punkter: [
        "Kartans delar, och varför en karta alltid är förenklad.",
        "Skala, och hur du räknar mellan kartan och verkligheten.",
        "Olika sorters kartor och vad de passar till.",
        "Höjdkurvor och ekvidistans.",
        "Tematiska kartor, och hur en karta kan lura dig.",
        "Gradnätet, latitud och longitud, och hur GPS fungerar.",
        "Tidszoner och datumgränsen.",
        "Kartprojektioner, och varför ingen platt världskarta är helt rätt.",
        "GIS och samhällsplanering."
      ] }] },
      { rubrik: "3. Kärnbegrepp", block: [{ typ: 'lista', punkter: [
        "mental karta, karta, teckenförklaring, symbol, norrpil",
        "skala, skalstreck, stor skala, liten skala, generalisering",
        "referenskarta, vägkarta, topografisk karta, orienteringskarta, sjökort, digital karta",
        "höjdkurva, ekvidistans",
        "tematisk karta, klimatkarta, befolkningskarta, geologisk karta",
        "relativt läge, absolut läge, gradnät, koordinater, GPS",
        "latitud, longitud, nollmeridianen",
        "tidszon, datumgränsen",
        "kartprojektion, cylinderprojektion, konisk projektion, planprojektion, ytriktig karta, världsbild",
        "GIS, geodata, lager, samhällsplanering"
      ] }] }
    ]
  },
  // Korten. Id:na är nycklarna för det eleven sparat – byt dem aldrig. Podd är dimmad tills podden finns (tom bok).
  repetitionsbocker: [
    { id: 'lasa-kartografi-2', titel: 'Läsa', boktitel: "Kartor och lägen", fil: 'innehall/lasa.js' },
    { id: 'podd-kartografi-2', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-kartografi-2', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' }
  ],
  hjalpmedel: {}
});
