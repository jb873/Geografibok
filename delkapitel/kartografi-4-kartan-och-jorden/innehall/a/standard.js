/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text a, Standard.
 * Ordagrant ur kallor/a-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'ett-lage-kan-beskrivas', titel: "Ett läge kan beskrivas på två sätt", block: [
      {"typ":"rubrik","text":"\"Vid den stora stenen\" räcker inte alltid"},
      {"typ":"text","text":"Tänk dig att någon stukar foten mitt i skogen och inte kan gå vidare. Du ringer 112 och får frågan var ni är. Men där finns ingen gatuadress, och träden och stenarna liknar dem på många andra platser."},
      {"typ":"text","text":"Ett sätt att beskriva läget är att säga att ni är två kilometer norr om sjön. När du beskriver var något ligger i förhållande till något annat anger du dess *relativa läge*. Det kan till exempel vara att affären ligger mittemot skolan eller att en stad ligger vid kusten. Sådana beskrivningar är lätta att förstå om man känner till området."},
      {"typ":"text","text":"Ett annat sätt är att ange platsens *absoluta läge*. Då använder man siffror för att peka ut en bestämd plats på jordytan. Fördelen är att den som ska hitta dit inte behöver känna till omgivningen. Både absoluta och relativa lägen är därför användbara, men i olika situationer."},
      {"typ":"rubrik","text":"Gradnätet är ett rutnät runt jorden"},
      {"typ":"text","text":"Tänk dig ett schackbräde där raderna har siffror och kolumnerna har bokstäver. Om någon säger B4 vet du vilken ruta personen menar. Det räcker alltså med två uppgifter för att hitta rätt ruta på hela brädet."},
      {"typ":"text","text":"Jorden har ett liknande system som kallas *gradnätet*. Det består av tänkta linjer som går runt jorden i olika riktningar. Linjerna korsar varandra och gör det möjligt att ange var en plats ligger. De finns inritade på många kartor och jordglober, men naturligtvis inte ute i landskapet."}
    ] },
    { id: 'tva-siffror-pekar-ut', titel: "Två siffror pekar ut en plats", block: [
      {"typ":"rubrik","text":"Latituden säger hur långt norrut eller söderut"},
      {"typ":"text","text":"För att beskriva hur långt norrut eller söderut en plats ligger utgår man från ekvatorn. Platsens *latitud*, som också kallas breddgrad, anger dess läge norr eller söder om ekvatorn i grader. Ekvatorn ligger på noll grader, Nordpolen på 90 grader nord och Sydpolen på 90 grader syd."},
      {"typ":"text","text":"Breddgradernas linjer går runt jorden i öst-västlig riktning. De är parallella och möts aldrig. Ekvatorn är den längsta av dessa linjer, och ju närmare polerna man kommer, desto kortare blir de."},
      {"typ":"text","text":"När du förflyttar dig en breddgrad rakt norrut eller söderut färdas du ungefär 111 kilometer. Västervik ligger ungefär på 58 grader nord. Därför kan vi uppskatta hur långt det är från staden till ekvatorn."},
      {"typ":"text","text":"58 · 111 km = 6 438 km"},
      {"typ":"text","text":"Det är alltså ungefär 6 400 kilometer från Västervik till ekvatorn. Men breddgraden räcker inte för att hitta Västervik. Många andra platser ligger nämligen lika långt norr om ekvatorn."},
      {"typ":"rubrik","text":"Longituden säger hur långt österut eller västerut"},
      {"typ":"text","text":"För att kunna bestämma läget behöver vi också veta hur långt österut eller västerut platsen ligger. Då använder vi *longituden*, som också kallas längdgrad. Utgångspunkten är en tänkt linje från Nordpolen till Sydpolen som kallas *nollmeridianen*."},
      {"typ":"text","text":"Till skillnad från ekvatorn har nollmeridianens placering bestämts av människor. Vid ett internationellt möte 1884 kom många länder överens om att utgå från en linje genom Greenwich i London. Därifrån räknar man upp till 180 grader åt öster och 180 grader åt väster."},
      {"typ":"text","text":"Längdgradernas linjer går från pol till pol. De ligger längst ifrån varandra vid ekvatorn och närmar sig varandra ju längre norrut eller söderut man kommer. Vid polerna möts alla längdgrader."},
      {"typ":"text","text":"Tillsammans bildar latituden och longituden platsens *koordinater*. Man skriver latituden först och longituden därefter. Västerviks läge kan till exempel anges som 57,76° N, 16,64° O. Om du byter plats på siffrorna och skriver 16,64° N, 57,76° O hamnar du i Arabiska havet."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/latitud-longitud.webp","bredd":1448,"hojd":690,"beskrivning":"Tre jordglober. Den första visar latitud: linjer runt jorden, med ekvatorn vid 0 grader och linjer vid 30 och 60 grader. Den andra visar longitud: linjer från pol till pol, med nollmeridianen vid 0 grader. Den tredje visar hur latitudens och longitudens linjer möts i Västervik, 57,76 grader nord och 16,64 grader ost.","bildtext":"Latituden räknas från ekvatorn och longituden från nollmeridianen. Där linjerna möts finns bara en plats."}
    ] },
    { id: 'gps-raknar-ut-var', titel: "GPS räknar ut var du är", block: [
      {"typ":"rubrik","text":"Telefonen lyssnar på satelliter"},
      {"typ":"text","text":"När du öppnar en kartapp visar en blå prick ofta var du befinner dig. För att bestämma platsen kan telefonen använda *GPS*, ett system som bestämmer lägen med hjälp av satelliter. GPS består av omkring 30 satelliter som kretsar runt jorden på drygt 20 000 kilometers höjd."},
      {"typ":"text","text":"Så här bestämmer telefonen sitt läge:"},
      {"typ":"punkter","punkter":["Satelliterna sänder radiosignaler som berättar var de är och när signalerna skickades.","Telefonen mäter hur lång tid det har tagit för signalerna att nå fram. Med hjälp av tiden kan den beräkna avståndet till satelliterna.","Genom att använda signaler från minst fyra satelliter kan telefonen beräkna var den är och samtidigt rätta sin egen klocka."]},
      {"typ":"text","text":"Satelliterna behöver alltså inte veta var du befinner dig. Telefonen tar emot deras signaler och beräknar själv sitt läge. Däremot kan appar skicka information om din position vidare till andra, och därför kan du välja vilka appar som får tillgång till den."},
      {"typ":"rubrik","text":"GPS är bra men inte perfekt"},
      {"typ":"text","text":"Utomhus med fri sikt mot himlen kan en mobiltelefon ofta bestämma sitt läge på några meter när. Mellan höga hus, i tät skog och inomhus kan satelliternas signaler bli svagare eller störas. Då kan den blå pricken hamna fel på kartan."},
      {"typ":"text","text":"GPS fungerar även utan mobiltäckning, eftersom signalerna kommer direkt från satelliterna. Däremot kan kartan behöva laddas ner i förväg för att kunna visas utan internet. Telefonens batteri kan också ta slut, och därför är en papperskarta och en kompass bra att ha med sig."},
      {"typ":"text","text":"Den som ringer 112 från skogen kan läsa upp koordinaterna i telefonen, med latituden först. Larmcentralen kan ofta se var en mobil är, men inte alltid. Gradnätet gör att hjälpen kan hitta fram även till en plats som saknar adress."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Relativt läge beskriver en plats utifrån något annat. Absolut läge pekar ut platsen med siffror.","Latituden visar hur långt norr eller söder om ekvatorn en plats ligger.","Longituden visar hur långt öster eller väster om nollmeridianen en plats ligger.","I koordinater står latituden först och longituden sedan.","En telefon använder signaler från minst fyra satelliter för att räkna ut var den är."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
