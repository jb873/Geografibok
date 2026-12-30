/* Plugg till prov, Kartografi & vår värld, pluggbok I: Jordklotet och geografens arbete (delkapitel 1–2).
 * Byggd som pluggböckerna i Kemiboken (regeln Öva och Plugg till prov, 2026-12-30): bara fristående böcker (nivaer: [],
 * flikar: false), korten överst och inledningen under dem. Motorn är bokskal/. Texterna: kallor/. */

/* Uppgift 1–5 låg förut i Öva i Jordklotet, i böckerna Frågor och Namngeografi. Det eleven har svarat där kopieras hit en
 * gång. Ett svar som redan finns i pluggboken skrivs aldrig över, och de gamla svaren ligger kvar. */
(function () {
  'use strict';
  const HIT = 'bok:geografi-plugg-till-prov-kartografi-1:', KLART = HIT + 'svar-kopierade';
  const FRAN = [
    ['bok:geografi-kartografi-1-jordklotet:ovning-fragor/ovningsbok:', /^geo-kart1-(u9|u10|u11a|u12)(-r\d+|-forts)?:svar$/],
    ['bok:geografi-kartografi-1-jordklotet:ovning-namngeografi/ovningsbok:', /^geo-kart1-(n1|n2)(-r\d+)?:svar$/]
  ];
  try {
    if (localStorage.getItem(KLART) !== null) return;
    Object.keys(localStorage).forEach(k => FRAN.forEach(([fran, vilka]) => {
      const slut = k.startsWith(fran) ? k.slice(fran.length) : '';
      if (!vilka.test(slut)) return;
      const ny = HIT + 'repetition-uppgifter-kartografi-1/repetitionsbok:' + slut;
      if (localStorage.getItem(ny) === null) localStorage.setItem(ny, localStorage.getItem(k));
    }));
    localStorage.setItem(KLART, 'true');
  } catch (e) { /* privat läge: inget är sparat */ }
})();

Bok.delkapitel({
  id: 'geografi-plugg-till-prov-kartografi-1',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../index.html' },
           { text: 'Kartografi & vår värld', href: '../kartografi/index.html' },
           { text: 'Plugg till prov', href: '../kartografi/plugg-till-prov/index.html' }],
  nummer: 1,   // pluggbokens plats på sidan Plugg till prov (I, II, III)
  titel: "Jordklotet och geografens arbete",
  undertitel: null,
  overrad: 'Kartografi & vår värld · Plugg till prov',
  nivaer: [],
  flikar: false,
  // Texten under korten, ordagrant ur kallor/Plugg-Kartografi-1-temasida-v1.md
  inledning: {
    delar: [
      { rubrik: "1. Beskrivning av området", block: [{ typ: 'lista', punkter: [
        "Hur jorden rör sig och delas in, och hur geografen arbetar för att förstå den.",
        "Delkapitel 1–2 i Kartografi och vår värld: Jordklotet och Så arbetar geografen."
      ] }] },
      { rubrik: "2. Centralt innehåll", block: [{ typ: 'lista', punkter: [
        "Dygn, år och skottår, och varför jordaxelns lutning ger årstider.",
        "Ekvatorn, vändkretsarna och polcirklarna, midnattssol och polarnatt.",
        "Skillnaden mellan kontinent och världsdel, och de fem världshaven.",
        "Norden, Skandinavien och Skandinaviska halvön.",
        "Sveriges landsdelar, landskap, län, regioner och kommuner.",
        "Namngeografi i Norden och Sverige.",
        "Geografens fyra frågor, och hur natur och människa påverkar varandra.",
        "Källkritik, mönster, modeller och teorier.",
        "Fältstudier, flyg- och satellitbilder, tabeller och diagram."
      ] }] },
      { rubrik: "3. Kärnbegrepp", block: [{ typ: 'lista', punkter: [
        "jordaxeln, dygn, år, skottår, årstider, solhöjd",
        "poler, ekvatorn, norra halvklotet, södra halvklotet, zenit, vändkretsar, polcirklar",
        "sommarsolstånd, vintersolstånd, dagjämning, midnattssol, polarnatt",
        "kontinent, världsdel, världshav",
        "Norden, Skandinavien, Skandinaviska halvön, självstyrande område",
        "landsdel, landskap, kommun, region, län, länsstyrelse",
        "naturgeografi, kulturgeografi, naturlandskap, kulturlandskap, geologi, meteorologi, klimatologi, demografi",
        "frågeställning, källkritik, äkthet, aktualitet, beroende, tendens, referat, citat, plagiat",
        "mönster, modell, hypotes, teori, samband",
        "fältstudie, observation, resultat, slutsats, felkälla, flygbild, satellitbild",
        "enhet, stapeldiagram, linjediagram, cirkeldiagram"
      ] }] }
    ]
  },
  // Korten. Id:na är nycklarna för det eleven sparat – byt dem aldrig. Podd är dimmad tills podden finns (tom bok).
  repetitionsbocker: [
    { id: 'lasa-kartografi-1', titel: 'Läsa', boktitel: "Jordklotet och geografens arbete", fil: 'innehall/lasa.js' },
    { id: 'podd-kartografi-1', titel: 'Podd', fil: 'innehall/podd.js' },
    { id: 'uppgifter-kartografi-1', titel: 'Uppgifter', fil: 'innehall/uppgifter.js' }
  ],
  hjalpmedel: {}
});
