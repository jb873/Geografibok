/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text c, Standard.
 * Ordagrant ur kallor/c-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'jorden-gar-inte-att', titel: "Jorden går inte att platta till", block: [
      {"typ":"rubrik","text":"Apelsinskalet går sönder"},
      {"typ":"text","text":"I ett svenskt klassrum hänger ofta en världskarta med Europa i mitten. I Japan ligger i stället Japan och Stilla havet nära mitten på många kartor. Länder kan också se olika stora ut på olika kartor. Vilken karta visar egentligen världen rätt?"},
      {"typ":"text","text":"Tänk dig att du skalar en apelsin och försöker lägga ut hela skalet på ett bord. Eftersom skalet är runt kommer det att spricka när du försöker platta till det. Om skalet hade varit töjbart skulle du i stället behöva dra ut vissa delar."},
      {"typ":"text","text":"Samma problem uppstår när man ska rita jordens yta på ett platt papper. Bara en jordglob kan visa jordens former, storlekar, avstånd och riktningar rätt på samma gång."},
      {"typ":"rubrik","text":"En kartprojektion är ett sätt att göra klotet platt"},
      {"typ":"text","text":"Ett sätt att föra över jordens runda yta till en platt karta kallas en *kartprojektion*. Det finns flera olika kartprojektioner, men ingen kan visa hela jordytan utan att något förändras. Kartritaren måste därför välja vad som ska bli rätt och vad som får bli fel."},
      {"typ":"text","text":"På en karta över en ort märker du knappast att jordytan är rund. Om kartan däremot ska visa hela jordklotet blir skillnaderna mellan kartan och verkligheten betydligt större. Länder kan till exempel se mycket större eller mer utdragna ut än de egentligen är."},
      {"typ":"rubrik","text":"Cylinder, kon och plan"},
      {"typ":"text","text":"Tänk dig att du håller ett papper mot en jordglob och försöker föra över jordglobens innehåll till papperet. Du kan forma och placera papperet på olika sätt. Det hjälper dig att förstå tre vanliga grupper av kartprojektioner:"},
      {"typ":"punkter","punkter":["*Cylinderprojektion:* Papperet rullas till ett rör runt jordgloben och rör vid ekvatorn. Kartan blir bäst nära ekvatorn. Cylinderprojektioner används ofta till världskartor.","*Konisk projektion:* Papperet formas till en strut som placeras över jordgloben. Kartan blir bäst längs den breddgrad där papperet rör vid jordgloben. Den passar bra för kartor över till exempel Europa eller USA.","*Planprojektion:* Papperet hålls platt mot jordgloben och rör vid den i en enda punkt. Kartan blir bäst runt den punkten. Planprojektioner används ofta för kartor över Arktis och Antarktis."]},
      {"typ":"text","text":"Samma regel gäller för alla tre. Felen är minst där papperet rör vid jordgloben, och de växer ju längre bort man kommer. I verkligheten räknas kartorna ut med matematik. Papperet är bara ett sätt att förstå."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/cylinder-kon-plan.webp","bredd":1448,"hojd":960,"beskrivning":"Tre jordglober med papper och kartan som papperet ger under. En cylinder rör vid ekvatorn och ger en världskarta som är bäst nära ekvatorn. En kon rör vid en breddgrad och ger en karta över Europa som är bäst längs den breddgraden. Ett plant papper rör vid Nordpolen och ger en karta som är bäst runt polen. Rött visar var papperet rör vid jordgloben.","bildtext":"Det röda visar var papperet rör vid jordgloben. Där är kartan som bäst."}
    ] },
    { id: 'tre-varldskartor-med-olika', titel: "Tre världskartor med olika fel", block: [
      {"typ":"rubrik","text":"Mercator visar rätt riktning men fel storlek"},
      {"typ":"text","text":"År 1569 presenterade kartritaren Gerhard Mercator en världskarta som var särskilt användbar för sjöfarare. Kartan bygger på en cylinderprojektion. En rak linje på kartan motsvarar en färd i en och samma kompassriktning. Det gjorde det lättare för sjöfarare att planera sina resor."},
      {"typ":"text","text":"Nackdelen är att områden förstoras alltmer ju längre bort från ekvatorn de ligger. Grönland och Afrika kan därför se nästan lika stora ut på kartan. I verkligheten är Afrika ungefär 14 gånger större än Grönland."},
      {"typ":"text","text":"Även Sverige ser större ut än Madagaskar på Mercators karta. I verkligheten är Madagaskar större än Sverige. Det beror på att Sverige ligger betydligt längre från ekvatorn och därför förstoras mer på kartan."},
      {"typ":"rubrik","text":"Andra kartor gör andra val"},
      {"typ":"text","text":"En *ytriktig karta* visar alla områden i rätt storlek i förhållande till varandra. Det betyder däremot inte att områdenas former eller avstånden mellan dem blir rätt."},
      {"typ":"punkter","punkter":["Equal Earth är en ytriktig kartprojektion från 2018. Länderna visas i rätt storlek jämfört med varandra, men deras former är något förändrade.","Robinsons projektion är en kompromiss där både storlekar och former förändras för att ge en balanserad bild av världen. Felen är störst nära polerna."]},
      {"typ":"text","text":"Ingen kartprojektion passar bäst till allt. Den som ska jämföra olika länders storlek behöver en ytriktig karta. Den som ska planera en färd med samma kompassriktning har större nytta av Mercators karta."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/mercator-equal-earth.webp","bredd":1448,"hojd":733,"beskrivning":"Världen på två kartor. På Mercators karta från 1569 ser Grönland nästan lika stort ut som Afrika, och Sverige ser större ut än Madagaskar. På Equal Earth från 2018 har alla rätt storlek. I verkligheten är Afrika 30, Grönland 2,2, Madagaskar 0,59 och Sverige 0,45 miljoner kvadratkilometer.","bildtext":"På Mercators karta växer ytorna mot polerna. På Equal Earth har alla länder rätt storlek jämfört med varandra."}
    ] },
    { id: 'kartan-paverkar-hur-du', titel: "Kartan påverkar hur du ser världen", block: [
      {"typ":"rubrik","text":"Vem ligger i mitten?"},
      {"typ":"text","text":"Eftersom jorden är rund finns det ingen naturlig mittpunkt på jordytan. Kartritaren väljer därför vilken del av världen som ska placeras i mitten. En karta med Europa i mitten och en karta med Japan nära mitten är alltså lika riktiga."},
      {"typ":"text","text":"Din *världsbild* är hur du föreställer dig att världen ser ut och vad du uppfattar som viktigt i den. Om du alltid ser kartor där ditt eget land ligger nära mitten kan det påverka hur du tänker om andra delar av världen. Områden som ligger nära kartans kanter kan uppfattas som mer avlägsna än de egentligen är."},
      {"typ":"rubrik","text":"Storlek kan uppfattas som betydelse"},
      {"typ":"text","text":"Även storleken på olika områden kan påverka vår världsbild. Om Afrika ser förhållandevis litet ut på en karta kan det bidra till att världsdelen uppfattas som mindre betydelsefull. I Afrika bor det mer än en miljard människor."},
      {"typ":"text","text":"År 2026 uppmanade FN:s generalförsamling regeringar, skolor och andra organisationer att använda ytriktiga kartor när områdenas storlek är viktig. Initiativet kom från afrikanska länder. Mercators karta förbjöds inte, eftersom den fortfarande är användbar för andra ändamål."},
      {"typ":"text","text":"Alla världskartor bygger alltså på val som någon har gjort. Ställ därför tre frågor när du ser en: Vad visar kartan rätt? Vad visar den fel? Vilken del av världen ligger i mitten? Jämför gärna med en jordglob."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Jordens runda yta går inte att göra platt utan att något blir fel.","En kartprojektion är ett sätt att föra över jordens yta till en platt karta.","Cylinder, kon och plan är tre grupper av projektioner. Felen är minst där papperet rör vid jordgloben.","Mercators karta visar rätt kompassriktning. En ytriktig karta visar rätt storlek.","Kartan kan påverka din världsbild. Fråga vad den visar rätt, vad den visar fel och vad som ligger i mitten."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
