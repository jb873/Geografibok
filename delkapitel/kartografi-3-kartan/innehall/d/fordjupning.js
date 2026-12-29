/* Kartografi & vår värld, delkapitel 3 Kartan – text d, Fördjupning.
 * Ordagrant ur kallor/d-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'antal-eller-andel', titel: "Antal eller andel?", block: [
      {"typ":"rubrik","text":"Den stora kommunen vinner alltid"},
      {"typ":"text","text":"Två påhittade kommuner räknar sina bilar:"},
      {"typ":"tabell","rubriker":["Kommun","Invånare","Bilar"],"rader":[["Storköping","100 000","40 000"],["Småby","5 000","3 500"]],"kolumner":[{},{"mitt":true},{"mitt":true}]},
      {"typ":"text","text":"På en karta med cirklar får Storköping en mycket större cirkel. Där finns ju flest bilar. Men betyder det att människorna där är mer beroende av bilen?"},
      {"typ":"text","text":"40 000 / 100 000 = 0,40 = 40 bilar per 100 invånare"},
      {"typ":"text","text":"3 500 / 5 000 = 0,70 = 70 bilar per 100 invånare"},
      {"typ":"text","text":"Nu är det tvärtom. I Småby har människorna betydligt fler bilar i förhållande till hur många de är."},
      {"typ":"rubrik","text":"Välj siffra efter fråga"},
      {"typ":"text","text":"Den som ska bygga parkeringsplatser behöver veta *antalet* bilar. Den som vill veta hur viktig bilen är för invånarna behöver ett *relativt mått*, till exempel bilar per 100 invånare."},
      {"typ":"text","text":"Därför ska du misstro en karta som färglägger hela områden efter antal. Den visar ofta bara var det bor flest människor. Färger passar bäst för relativa mått, och cirklar passar bäst för antal."}
    ] },
    { id: 'den-som-drar-granserna', titel: "Den som drar gränserna styr bilden", block: [
      {"typ":"rubrik","text":"Samma siffror kan ge två olika kartor"},
      {"typ":"text","text":"På en karta med färger måste kartritaren också dela in värdena i grupper. Här är befolkningstätheten i fem påhittade kommuner:"},
      {"typ":"tabell","rubriker":["Kommun","Invånare per km²"],"rader":[["A","8"],["B","19"],["C","21"],["D","24"],["E","95"]],"kolumner":[{},{"mitt":true}]},
      {"typ":"text","text":"Anta att den första kartan har gränsen vid 20. Då blir A och B ljusa, och C, D och E mörka. Kommun B och C ser helt olika ut, trots att det bara skiljer två invånare per kvadratkilometer. Kommun C och E ser likadana ut, trots att E har mer än fyra gånger så många."},
      {"typ":"text","text":"Anta att den andra kartan har gränsen vid 50. Då är bara E mörk. Siffrorna är desamma, men mönstret är ett annat."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/tva-granser.webp","bredd":1448,"hojd":870,"beskrivning":"Fem påhittade kommuner på två kartor, med samma siffror: A 8, B 19, C 21, D 24 och E 95 invånare per kvadratkilometer. När gränsen går vid 20 är C, D och E mörka. När gränsen går vid 50 är bara E mörk.","bildtext":"Samma siffror på båda kartorna. Bara gränsen mellan färgerna är flyttad."},
      {"typ":"rubrik","text":"Välj gränser där siffrorna skiljer sig"},
      {"typ":"text","text":"Ingen av kartorna är fel, men den andra passar bättre till siffrorna. Den drar gränsen där det finns ett stort hopp, mellan 24 och 95. Ännu bättre är att använda fler färger, till exempel tre. Men med alltför många färger går det inte att se skillnad på dem."}
    ] },
    { id: 'kartan-kan-ritas-efter', titel: "Kartan kan ritas efter människor i stället för mark", block: [
      {"typ":"rubrik","text":"Stora ytor tar över"},
      {"typ":"text","text":"Norrbottens län är nästan en fjärdedel av Sveriges landyta, men bara drygt 2 procent av invånarna bor där. I Stockholms län, Västra Götalands län och Skåne län är det tvärtom. Tillsammans är de ungefär en tiondel av ytan, men där bor mer än hälften av alla i Sverige."},
      {"typ":"text","text":"På en vanlig karta ser du därför mest av de områden där få bor. Det spelar roll till exempel när en karta ska visa vad människor tycker eller hur de lever. En stor yta med en enda färg kan se ut som en majoritet utan att vara det."},
      {"typ":"rubrik","text":"Ett kartogram ändrar storleken"},
      {"typ":"text","text":"Ett sätt att lösa problemet är ett *kartogram*. Där får varje område en storlek efter ett värde, till exempel antalet invånare. I ett sådant kartogram krymper Norrbotten, och Stockholms län sväller."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/sverige-kartogram.webp","bredd":1448,"hojd":1150,"beskrivning":"Två kartor över Sveriges län. På den första är länen ritade efter landyta, och Norrbotten är störst. På den andra är länen ritade efter antal invånare. Där är Norrbotten smalt och litet, medan Stockholms län, Västra Götalands län och Skåne län är stora och runda.","bildtext":"Den högra kartan är uträknad efter invånarna i varje län 2025 (SCB). Storlekarna är ungefärliga, och Jämtland är ritat för stort."},
      {"typ":"text","text":"Det gör det lättare att jämföra människor, men svårare att känna igen landet. Avstånd och former stämmer inte längre. Den vanliga kartan svarar på frågan hur stor marken är. Kartogrammet svarar på frågan hur många det gäller."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Antal visar hur mycket det finns. Ett relativt mått visar hur mycket det finns i förhållande till något annat.","Färger passar bäst för relativa mått och cirklar för antal.","Gränserna mellan färgerna avgör vilket mönster som syns.","Stora områden syns mest på kartan, även om få bor där.","I ett kartogram visar områdets storlek ett värde i stället för markens yta."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
