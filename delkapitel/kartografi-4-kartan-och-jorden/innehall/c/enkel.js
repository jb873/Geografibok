/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text c, Enkel.
 * Ordagrant ur kallor/c-enkel.md, samma omvandling som Jordklotet. */
Bok.niva('enkel', {
  avsnitt: [
    { id: 'jorden-gar-inte-att', titel: "Jorden går inte att platta till", block: [
      {"typ":"rubrik","text":"Apelsinskalet går sönder"},
      {"typ":"text","text":"Skala en apelsin. Försök sedan lägga skalet platt på bordet. Vad händer? Det spricker!"},
      {"typ":"text","text":"Samma problem får den som ska rita en karta över hela jorden. Jorden är rund, men papperet är platt. Något måste dras ut eller gå sönder."},
      {"typ":"text","text":"Därför är alla världskartor lite fel. Bara en jordglob visar allt rätt."},
      {"typ":"rubrik","text":"En kartprojektion är ett sätt att göra klotet platt"},
      {"typ":"text","text":"Man har kommit på många sätt att göra den runda jorden till en platt karta. Ett sådant sätt kallas *kartprojektion*."},
      {"typ":"text","text":"Den som gör kartan måste välja. Ska länderna ha rätt storlek? Eller rätt form? Allt kan inte bli rätt på samma gång."},
      {"typ":"text","text":"På en karta över en ort märker du inget fel. Men på en världskarta blir felen stora."},
      {"typ":"rubrik","text":"Cylinder, kon och plan"},
      {"typ":"text","text":"Tänk att du håller ett papper mot en jordglob. Du kan göra det på tre sätt:"},
      {"typ":"punkter","punkter":["*Cylinder:* Du rullar papperet som ett rör runt jordgloben. Kartan blir bäst nära ekvatorn.","*Kon:* Du gör en strut av papperet och sätter den som en hatt på jordgloben. Kartan blir bäst mitt emellan ekvatorn och polen, till exempel över Europa.","*Plan:* Du håller papperet platt mot en enda punkt. Kartan blir bäst runt den punkten, till exempel Nordpolen."]},
      {"typ":"text","text":"Kartan blir alltid bäst där papperet rör vid jordgloben. Längre bort blir det mer fel."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/cylinder-kon-plan.webp","bredd":1448,"hojd":960,"beskrivning":"Tre jordglober med papper och kartan som papperet ger under. En cylinder rör vid ekvatorn och ger en världskarta som är bäst nära ekvatorn. En kon rör vid en breddgrad och ger en karta över Europa som är bäst längs den breddgraden. Ett plant papper rör vid Nordpolen och ger en karta som är bäst runt polen. Rött visar var papperet rör vid jordgloben.","bildtext":"Papperet runt jordgloben och kartan det ger."},
      {"typ":"ruta","rubrik":"Titta på bilden – Tre sätt","fundera":"Fundera: Vilket sätt passar för en karta över Nordpolen?","punkter":["Hitta det röda på varje jordglob.","Där rör papperet vid jordgloben.","Hitta det röda på kartan under."]}
    ] },
    { id: 'tre-varldskartor-med-olika', titel: "Tre världskartor med olika fel", block: [
      {"typ":"rubrik","text":"Mercator visar rätt riktning men fel storlek"},
      {"typ":"text","text":"År 1569 gjorde Gerhard Mercator en karta för sjömän. På den är det lätt att se åt vilket håll man ska segla."},
      {"typ":"text","text":"Men kartan har ett stort fel. Länder långt från ekvatorn ser alldeles för stora ut."},
      {"typ":"text","text":"Titta på Grönland och Afrika. På kartan ser de nästan lika stora ut. På riktigt är Afrika 14 gånger större!"},
      {"typ":"text","text":"Sverige ser också för stort ut. På kartan är Sverige större än Madagaskar. På riktigt är det tvärtom."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/mercator-equal-earth.webp","bredd":1448,"hojd":733,"beskrivning":"Världen på två kartor. På Mercators karta från 1569 ser Grönland nästan lika stort ut som Afrika, och Sverige ser större ut än Madagaskar. På Equal Earth från 2018 har alla rätt storlek. I verkligheten är Afrika 30, Grönland 2,2, Madagaskar 0,59 och Sverige 0,45 miljoner kvadratkilometer.","bildtext":"Samma länder på två kartor."},
      {"typ":"ruta","rubrik":"Titta på bilden – Rätt eller fel storlek?","fundera":"Fundera: Vilken karta visar storleken rätt?","punkter":["Jämför Grönland och Afrika på den första kartan.","Jämför dem på den andra kartan.","Läs den verkliga storleken under kartorna."]},
      {"typ":"rubrik","text":"Andra kartor gör andra val"},
      {"typ":"punkter","punkter":["*Equal Earth* visar rätt storlek. Du kan jämföra vilka länder du vill. En sådan karta kallas *ytriktig karta*. Men formerna är lite fel.","*Robinson* har lite fel i allt, men inget riktigt stort fel. Bara nära polerna blir det mycket fel."]},
      {"typ":"text","text":"Vilken är bäst? Det beror på vad du ska göra. Ska du jämföra hur stora länder är? Välj en ytriktig karta."}
    ] },
    { id: 'kartan-paverkar-hur-du', titel: "Kartan påverkar hur du ser världen", block: [
      {"typ":"rubrik","text":"Vem ligger i mitten?"},
      {"typ":"text","text":"I Sverige har många kartor Europa i mitten. I Japan ligger ofta Japan nära mitten. Vem har rätt?"},
      {"typ":"text","text":"Båda! Jorden är rund, så den har ingen mitt på ytan. Den som gör kartan väljer."},
      {"typ":"text","text":"Din *världsbild* är hur du tänker dig världen. Om ditt land alltid är i mitten kan du tro att andra länder ligger långt bort från allt. Men för dem som bor där är det ju du som bor långt bort."},
      {"typ":"rubrik","text":"Storlek kan uppfattas som betydelse"},
      {"typ":"text","text":"Om något ser litet ut kan man tro att det inte är så viktigt. På många kartor ser Afrika för litet ut. Men Afrika är jättestort, och där bor mer än en miljard människor."},
      {"typ":"text","text":"År 2026 bad FN alla skolor och länder att använda ytriktiga kartor när storleken är viktig. Det var länder i Afrika som kom med förslaget."},
      {"typ":"text","text":"Fråga därför varje gång du ser en världskarta:"},
      {"typ":"punkter","punkter":["Vad visar den rätt?","Vad visar den fel?","Vad ligger i mitten?"]},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Jorden är rund. Därför blir alla platta världskartor lite fel.","En kartprojektion är ett sätt att göra jorden platt.","Kartan blir bäst där papperet rör vid jordgloben.","På Mercators karta ser länder långt från ekvatorn för stora ut.","En ytriktig karta visar rätt storlek."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
