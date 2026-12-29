/* Kartografi & vår värld, delkapitel 3 Kartan – text b, Standard.
 * Ordagrant ur kallor/b-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'kartan-ar-mindre-an', titel: "Kartan är mindre än verkligheten", block: [
      {"typ":"rubrik","text":"Skalan berättar hur mycket kartan är förminskad"},
      {"typ":"text","text":"Hur långt är det från skolan till badplatsen? På kartan kan du mäta det. En ort kan vara flera kilometer bred, men kartan ryms i handen. Då måste alla avstånd förminskas lika mycket. Annars skulle det inte gå att mäta på kartan."},
      {"typ":"text","text":"*Skala* är förhållandet mellan en sträcka på kartan och samma sträcka i verkligheten. På en karta över en ort kan det stå 1:10 000. Det läses \"ett till tiotusen\" och betyder att 1 centimeter på kartan är 10 000 centimeter i verkligheten."},
      {"typ":"rubrik","text":"Gör om centimeter till meter och kilometer"},
      {"typ":"text","text":"Ingen mäter en väg i centimeter. Därför behöver du kunna göra om till meter. Det går 100 centimeter på en meter, så du delar med 100."},
      {"typ":"text","text":"10 000 cm = 100 m"},
      {"typ":"text","text":"En centimeter på kartan är alltså 100 meter i verkligheten. Andra kartor är förminskade mycket mer:"},
      {"typ":"tabell","rubriker":["Skala","1 cm på kartan är i verkligheten","Passar för"],"rader":[["1:10 000","100 m","en ort"],["1:50 000","500 m","en vandring"],["1:1 000 000","10 km","ett land"]],"kolumner":[{},{"mitt":true},{}]},
      {"typ":"text","text":"På den sista kartan är 1 centimeter en miljon centimeter i verkligheten. Dela först med 100, så får du meter. Dela sedan med 1 000, så får du kilometer."},
      {"typ":"text","text":"1 000 000 cm = 10 000 m = 10 km"},
      {"typ":"text","text":"Ta alltid reda på vad 1 centimeter är först. Sedan är resten lätt."}
    ] },
    { id: 'sa-raknar-du-ut', titel: "Så räknar du ut avståndet", block: [
      {"typ":"rubrik","text":"Från kartan till verkligheten"},
      {"typ":"text","text":"Anta att vägen från skolan till badplatsen är 4,8 centimeter på kartan i skala 1:10 000. Där är 1 centimeter 100 meter."},
      {"typ":"text","text":"4,8 · 100 m = 480 m"},
      {"typ":"text","text":"Vägen svänger, och då är det svårt att mäta med linjal. Lägg i stället ett snöre längs vägen och mät snöret efteråt. Rakt fram, fågelvägen, är det kortare. Den sträckan är 3,7 centimeter på kartan."},
      {"typ":"text","text":"3,7 · 100 m = 370 m"},
      {"typ":"text","text":"Många kartor har också ett *skalstreck*. Det är ett streck som visar hur lång en sträcka är i verkligheten, till exempel 200 meter. Då kan du jämföra med strecket och slipper räkna. Skalstrecket stämmer även om du förstorar kartan, eftersom strecket blir större lika mycket som kartan. Siffrorna 1:10 000 stämmer inte längre då."},
      {"typ":"rubrik","text":"Från verkligheten till kartan"},
      {"typ":"text","text":"Ibland behöver du räkna åt andra hållet. Du ska vandra 3 kilometer och har en karta i skala 1:50 000. Där är 1 centimeter 500 meter i verkligheten. Gör först om till meter."},
      {"typ":"text","text":"3 km = 3 000 m"},
      {"typ":"text","text":"Räkna sedan ut hur många gånger 500 meter ryms i 3 000 meter."},
      {"typ":"text","text":"3 000 / 500 = 6"},
      {"typ":"text","text":"Vandringen blir alltså 6 centimeter på kartan."},
      {"typ":"text","text":"Fundera till sist på om svaret är rimligt. Om det blir 480 kilometer till badplatsen har du blandat ihop enheterna."}
    ] },
    { id: 'skalan-avgor-vad-som', titel: "Skalan avgör vad som får plats", block: [
      {"typ":"rubrik","text":"Stor skala visar detaljer, liten skala visar överblick"},
      {"typ":"text","text":"En karta i *stor skala*, till exempel 1:10 000, visar ett litet område med många detaljer. Där kan du se skolan och varje gata."},
      {"typ":"text","text":"En karta i *liten skala*, till exempel 1:1 000 000, visar ett stort område med få detaljer. Den passar när du vill få överblick över ett helt land."},
      {"typ":"text","text":"Det här är lätt att blanda ihop, eftersom siffran efter kolon är störst när skalan är liten. Tänk på hur stora sakerna är ritade. På ortskartan är skolan så stor att den syns. På en karta över Sverige är hela orten bara en prick."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/tre-skalor.webp","bredd":1448,"hojd":872,"beskrivning":"Samma ort i tre skalor. I 1:10 000 syns skolan, affären, badplatsen och varje hus, och 1 centimeter är 100 meter. I 1:50 000 är orten en liten samling hus vid en å och en sjö, och 1 centimeter är 500 meter. I 1:1 000 000 är orten en prick mellan skogen och havet, och 1 centimeter är 10 kilometer. En röd ram visar hur stort området från kartan före är.","bildtext":"Varje röd ram visar området från kartan före. Strecken är 1 centimeter på en tryckt karta, men på en skärm kan de bli längre eller kortare. Orten är påhittad."},
      {"typ":"rubrik","text":"Kartan förenklas när skalan blir mindre"},
      {"typ":"text","text":"När ett större område ska få plats måste kartritaren förenkla och välja bort. Det kallas *generalisering*. En slingrig å får färre svängar, och små vägar försvinner helt."},
      {"typ":"text","text":"En del saker ritas också bredare än de är. En väg som är 6 meter bred skulle knappt synas på en karta över en kommun, om den ritades i rätt skala."},
      {"typ":"text","text":"När du zoomar i en kartapp byter du skala. Ju närmare du kommer, desto fler namn, vägar och hus dyker upp. Vilken skala som är bäst beror på vad du ska göra. Den som ska hitta till badplatsen och den som ska resa genom Sverige behöver olika kartor."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Skalan visar förhållandet mellan kartan och verkligheten. 1:10 000 betyder att 1 cm är 10 000 cm.","Ta först reda på vad 1 cm på kartan är i verkligheten.","Med ett skalstreck kan du mäta utan att räkna.","Stor skala visar ett litet område med många detaljer. Liten skala visar ett stort område med få detaljer.","Generalisering är när kartan förenklas för att allt inte får plats."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
