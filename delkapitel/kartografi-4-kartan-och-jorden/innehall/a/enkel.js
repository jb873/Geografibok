/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text a, Enkel.
 * Ordagrant ur kallor/a-enkel.md, samma omvandling som Jordklotet. */
Bok.niva('enkel', {
  avsnitt: [
    { id: 'ett-lage-kan-beskrivas', titel: "Ett läge kan beskrivas på två sätt", block: [
      {"typ":"rubrik","text":"\"Vid den stora stenen\" räcker inte alltid"},
      {"typ":"text","text":"Tänk dig att någon stukar foten i skogen och inte kan gå. Du ringer 112."},
      {"typ":"text","text":"\"Var är ni?\" frågar personen som svarar."},
      {"typ":"text","text":"Vad ska du säga? Här finns ingen gata. Alla träd ser likadana ut."},
      {"typ":"text","text":"Man kan säga var något ligger på två sätt:"},
      {"typ":"punkter","punkter":["*Relativt läge* betyder att du jämför med något annat. \"Vi är två kilometer norr om sjön.\"","*Absolut läge* betyder att du säger exakt var det är, med siffror. Siffrorna passar bara på en enda plats i hela världen."]},
      {"typ":"rubrik","text":"Gradnätet är ett rutnät runt jorden"},
      {"typ":"text","text":"Tänk på ett schackbräde. Säger någon B4 vet du precis vilken ruta det är. Du behöver bara en bokstav och en siffra."},
      {"typ":"text","text":"Jorden har också ett rutnät. Det heter *gradnätet*. Linjerna finns på kartor och jordglober. Men du kan inte se dem på marken, för de är påhittade."}
    ] },
    { id: 'tva-siffror-pekar-ut', titel: "Två siffror pekar ut en plats", block: [
      {"typ":"rubrik","text":"Latituden säger hur långt norrut eller söderut"},
      {"typ":"text","text":"Börja vid ekvatorn. Den går runt jorden på mitten."},
      {"typ":"text","text":"*Latitud* säger hur långt norr eller söder om ekvatorn du är. Man räknar i grader:"},
      {"typ":"punkter","punkter":["Ekvatorn är 0 grader.","Nordpolen är 90 grader nord.","Sydpolen är 90 grader syd."]},
      {"typ":"text","text":"Västervik ligger på ungefär 58 grader nord. Det är alltså mer än halvvägs från ekvatorn till Nordpolen."},
      {"typ":"text","text":"Men det räcker inte. Många platser ligger på 58 grader nord. Du behöver en siffra till."},
      {"typ":"rubrik","text":"Longituden säger hur långt österut eller västerut"},
      {"typ":"text","text":"*Longitud* säger hur långt österut eller västerut du är. Men var ska man börja räkna? Det har människor bestämt. Man börjar vid en linje genom London. Den heter *nollmeridianen*."},
      {"typ":"text","text":"Linjerna för longitud går från pol till pol, ungefär som klyftorna på en apelsin. Alla möts vid polerna."},
      {"typ":"text","text":"Nu har du två siffror. De kallas *koordinater*. Så här skriver man Västerviks koordinater:"},
      {"typ":"text","text":"57,76° N, 16,64° O"},
      {"typ":"text","text":"N betyder nord och O betyder ost, alltså öster. Latituden står alltid först. Om du byter plats på siffrorna hamnar du i havet söder om Asien!"},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/latitud-longitud.webp","bredd":1448,"hojd":690,"beskrivning":"Tre jordglober. Den första visar latitud: linjer runt jorden, med ekvatorn vid 0 grader och linjer vid 30 och 60 grader. Den andra visar longitud: linjer från pol till pol, med nollmeridianen vid 0 grader. Den tredje visar hur latitudens och longitudens linjer möts i Västervik, 57,76 grader nord och 16,64 grader ost.","bildtext":"Latitud, longitud och båda tillsammans."},
      {"typ":"ruta","rubrik":"Titta på bilden – Tre jordglober","fundera":"Fundera: Varför räcker det inte med en siffra?","punkter":["Hitta ekvatorn på den första jordgloben.","Hitta nollmeridianen på den andra.","Var möts linjerna på den tredje?"]}
    ] },
    { id: 'gps-raknar-ut-var', titel: "GPS räknar ut var du är", block: [
      {"typ":"rubrik","text":"Telefonen lyssnar på satelliter"},
      {"typ":"text","text":"I mobilens karta finns en blå prick. Det är du! Men hur vet mobilen det?"},
      {"typ":"text","text":"Den använder *GPS*. Det är ungefär 30 satelliter som åker runt jorden, högt över våra huvuden."},
      {"typ":"punkter","punkter":["Satelliterna skickar signaler hela tiden.","Mobilen mäter hur lång tid signalerna tar på vägen. Då vet den hur långt bort satelliterna är.","Med minst fyra satelliter kan mobilen räkna ut var du är."]},
      {"typ":"text","text":"Många tror att satelliten ser dig. Det gör den inte. Mobilen lyssnar bara. Men appar i mobilen kan berätta för andra var du är. Därför ska du tänka efter vilka appar som får veta det."},
      {"typ":"rubrik","text":"GPS är bra men inte perfekt"},
      {"typ":"text","text":"GPS fungerar bäst ute, där du ser himlen. Då visar pricken nästan helt rätt. Inomhus, i tät skog och mellan höga hus kan den visa fel."},
      {"typ":"text","text":"GPS fungerar även utan täckning. Men då kanske du inte kan se kartan. Ladda därför ner den innan du går. Och om batteriet tar slut är det bra att ha en karta av papper."},
      {"typ":"text","text":"Den som ringer 112 kan öppna mobilen och läsa upp siffrorna. Latituden först, sedan longituden. Då vet hjälpen precis vart de ska. Ofta kan de som svarar på 112 se var mobilen är, men inte alltid. Därför är det bra att kunna säga det själv."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Relativt läge jämför med något annat. Absolut läge är exakta siffror.","Latitud är hur långt norr eller söder om ekvatorn.","Longitud är hur långt öster eller väster om nollmeridianen.","Latituden står alltid först.","Mobilen lyssnar på satelliter och räknar ut var du är."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
