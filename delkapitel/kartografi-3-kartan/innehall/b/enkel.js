/* Kartografi & vår värld, delkapitel 3 Kartan – text b, Enkel.
 * Ordagrant ur kallor/b-enkel.md, samma omvandling som Jordklotet. */
Bok.niva('enkel', {
  avsnitt: [
    { id: 'kartan-ar-mindre-an', titel: "Kartan är mindre än verkligheten", block: [
      {"typ":"text","text":"Hur får man plats med en hel ort på ett papper? Man gör allting mindre, lika mycket överallt. Hur mycket mindre står på kartan. Det kallas skala."},
      {"typ":"rubrik","text":"Skalan berättar hur mycket kartan är förminskad"},
      {"typ":"text","text":"Hur långt är det från skolan till badplatsen? Det kan du mäta på en karta. Titta först efter några siffror. På en karta över en ort kan det stå 1:10 000."},
      {"typ":"text","text":"Det är kartans *skala*. Man säger \"ett till tiotusen\". Det betyder att 1 centimeter på kartan är 10 000 centimeter på riktigt."},
      {"typ":"rubrik","text":"Gör om centimeter till meter och kilometer"},
      {"typ":"text","text":"10 000 centimeter är svårt att tänka sig. Gör om det till meter. Det går 100 centimeter på en meter. Dela därför med 100."},
      {"typ":"text","text":"10 000 cm = 100 m"},
      {"typ":"text","text":"Nu blir det lättare. En centimeter på kartan är 100 meter på riktigt. Det är ungefär så långt som en fotbollsplan."},
      {"typ":"text","text":"Olika kartor har olika skala:"},
      {"typ":"tabell","rubriker":["Skala","1 cm på kartan är på riktigt","Passar för"],"rader":[["1:10 000","100 m","en ort"],["1:50 000","500 m","en vandring"],["1:1 000 000","10 km","ett land"]],"kolumner":[{},{"mitt":true},{}]}
    ] },
    { id: 'sa-raknar-du-ut', titel: "Så räknar du ut avståndet", block: [
      {"typ":"rubrik","text":"Från kartan till verkligheten"},
      {"typ":"text","text":"Så här gör du:"},
      {"typ":"punkter","punkter":["Ta reda på vad 1 centimeter är. Här är det 100 meter.","Mät vägen på kartan. Här är den 4,8 centimeter.","Räkna ut svaret."]},
      {"typ":"text","text":"4,8 · 100 m = 480 m"},
      {"typ":"text","text":"Vägen till badplatsen är alltså 480 meter."},
      {"typ":"text","text":"Om vägen svänger kan du använda ett snöre. Lägg snöret längs vägen på kartan. Räta sedan ut det och mät."},
      {"typ":"text","text":"På många kartor finns ett *skalstreck*. Det är ett streck som visar till exempel 200 meter. Då kan du jämföra med strecket och behöver inte räkna."},
      {"typ":"rubrik","text":"Från verkligheten till kartan"},
      {"typ":"text","text":"Du kan också räkna åt andra hållet. Du ska gå 3 kilometer. På en vandringskarta är 1 centimeter 500 meter. Hur lång blir vandringen på kartan?"},
      {"typ":"text","text":"Gör först om till meter."},
      {"typ":"text","text":"3 km = 3 000 m"},
      {"typ":"text","text":"Dela sedan med 500."},
      {"typ":"text","text":"3 000 / 500 = 6"},
      {"typ":"text","text":"Vandringen är 6 centimeter på kartan."},
      {"typ":"text","text":"Tänk alltid efter om svaret kan stämma. Kan det vara 480 kilometer till badplatsen? Nej, så långt är det ungefär från Göteborg till Stockholm med bil!"}
    ] },
    { id: 'skalan-avgor-vad-som', titel: "Skalan avgör vad som får plats", block: [
      {"typ":"rubrik","text":"Stor skala visar detaljer, liten skala visar överblick"},
      {"typ":"text","text":"En karta i *stor skala* visar ett litet område. Allt är ritat stort. Du ser husen och varje gata."},
      {"typ":"text","text":"En karta i *liten skala* visar ett stort område, till exempel hela Sverige. Allt är ritat litet. En hel stad är bara en prick."},
      {"typ":"text","text":"Så kan du komma ihåg det: Stor skala, sakerna är stora. Liten skala, sakerna är små."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/tre-skalor.webp","bredd":1448,"hojd":872,"beskrivning":"Samma ort i tre skalor. I 1:10 000 syns skolan, affären, badplatsen och varje hus, och 1 centimeter är 100 meter. I 1:50 000 är orten en liten samling hus vid en å och en sjö, och 1 centimeter är 500 meter. I 1:1 000 000 är orten en prick mellan skogen och havet, och 1 centimeter är 10 kilometer. En röd ram visar hur stort området från kartan före är.","bildtext":"Samma ort på tre kartor."},
      {"typ":"ruta","rubrik":"Titta på bilden – Var tog skolan vägen?","fundera":"Fundera: Vilken karta vill du ha om du ska gå till badplatsen?","punkter":["Hitta skolan på den första kartan.","Den röda ramen visar samma område som kartan före.","Hur ser orten ut på den sista kartan?"]},
      {"typ":"rubrik","text":"Kartan förenklas när skalan blir mindre"},
      {"typ":"text","text":"På en karta över Sverige får inte alla små vägar plats. Då tar man bort dem. En å med många svängar ritas med färre svängar. Det kallas *generalisering*. Det betyder att man förenklar."},
      {"typ":"text","text":"Prova i en kartapp. Zooma ut, så försvinner husen och de små vägarna. Zooma in, så kommer de tillbaka. Då byter du skala."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Skalan visar hur mycket mindre kartan är än verkligheten.","Ta först reda på vad 1 centimeter är på riktigt.","Mät på kartan och räkna sedan ut hur långt det är.","I stor skala är sakerna stora. I liten skala är sakerna små.","När allt inte får plats måste kartan förenklas."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
