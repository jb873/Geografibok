/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – text f, Fördjupning.
 * Ordagrant ur kallor/f-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'en-satellitbild-ar-en', titel: "En satellitbild är en mätning", block: [
      {"typ":"text","text":"En vanlig digitalkamera mäter ljus och gör en bild som liknar det vi ser. En satellit fungerar på ett liknande sätt, men den kan också mäta ljus som våra ögon inte uppfattar. Den mäter hur mycket ljus som kommer från varje liten ruta på marken och skickar hem siffrorna. Sedan blir de en bild i datorn."},
      {"typ":"rubrik","text":"Rutans storlek avgör vad som syns"},
      {"typ":"text","text":"Bilden är uppbyggd av små rutor, *pixlar*. Hur stor yta på marken som varje pixel visar kallas bildens *upplösning*. De europeiska satelliterna Sentinel-2 har som bäst en upplösning på 10 meter. Varje pixel visar då en yta på 100 kvadratmeter."},
      {"typ":"text","text":"En fotbollsplan är ungefär 105 meter lång och 68 meter bred."},
      {"typ":"text","text":"105 · 68 = 7 140 m²"},
      {"typ":"text","text":"7 140 / 100 ≈ 71 pixlar"},
      {"typ":"text","text":"Fotbollsplanen syns, men målen gör det inte. En bil täcker mindre än en tiondel av en pixel. Den kan påverka pixelns färg lite, men den går inte att känna igen. För att räkna bilar behövs en bild med mycket högre upplösning, till exempel en flygbild."},
      {"typ":"rubrik","text":"Banan avgör hur ofta bilden kommer"},
      {"typ":"text","text":"Sentinel-2 går på knappt 800 kilometers höjd. Satelliterna kommer tillbaka till samma plats ungefär var femte dag, och ännu oftare så långt norrut som i Sverige. Är det molnigt just då syns marken inte, och då får man vänta till nästa gång."},
      {"typ":"text","text":"Många vädersatelliter går i stället på ungefär 36 000 kilometers höjd över ekvatorn. Där tar ett varv lika lång tid som jordens egen rotation. Satelliten följer därför med jorden och ser samma sida hela tiden. Den kan ta en ny bild flera gånger i timmen, men på det avståndet syns färre detaljer."},
      {"typ":"text","text":"Den som väljer bild måste alltså välja vad som är viktigast: detaljer, stort område eller täta bilder. Det går sällan att få allt på en gång."}
    ] },
    { id: 'vaxter-avslojas-av-ljus', titel: "Växter avslöjas av ljus som vi inte ser", block: [
      {"typ":"rubrik","text":"Friska blad reflekterar infrarött ljus"},
      {"typ":"text","text":"Friska blad ser gröna ut, eftersom de reflekterar en del av det gröna ljuset men tar upp det mesta av det röda. Det som vi inte ser är att de reflekterar ännu mer av det *nära infraröda* ljuset. Tänk på regnbågen, där färgerna ligger i ordning från violett till rött. Nära infrarött ligger strax utanför det röda, där våra ögon inte ser något."},
      {"typ":"text","text":"En satellit kan mäta det. Forskarna väljer själva vilka färger de vill använda. I en vanlig sorts bild med falska färger får det infraröda ljuset röd färg. Därför blir en växande gröda klarröd och barrskog mörkröd, medan asfalt och bar jord blir grå eller blågrön. Vatten blir nästan svart, eftersom det tar upp det infraröda ljuset."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/falska-farger.webp","bredd":1448,"hojd":880,"beskrivning":"Samma landskap i två satellitbilder. I vanliga färger är skogen mörkgrön, grödan ljusgrön, den bara jorden och hygget bruna, staden grå och vattnet blått. I falska färger är skogen mörkröd, grödan klarröd, den bara jorden, hygget och staden grå eller blågröna och vattnet nästan svart.","bildtext":"Hygget och den bara jorden skiljer sig tydligt från skogen i falska färger. Landskapet är påhittat och färgerna är förenklade."},
      {"typ":"rubrik","text":"Ett tal kan visa hur grönt det är"},
      {"typ":"text","text":"Forskarna kan också räkna på ljuset. De jämför hur stor andel av det nära infraröda ljuset och av det röda ljuset som marken reflekterar. Resultatet kallas *NDVI*, ett vegetationsindex:"},
      {"typ":"text","text":"NDVI = (nära infrarött − rött) / (nära infrarött + rött)"},
      {"typ":"text","text":"Anta att en skog reflekterar 45 procent av det infraröda ljuset och 5 procent av det röda:"},
      {"typ":"text","text":"(0,45 − 0,05) / (0,45 + 0,05) = 0,40 / 0,50 = 0,8"},
      {"typ":"text","text":"Anta att en bar åker reflekterar 30 procent av det infraröda och 20 procent av det röda:"},
      {"typ":"text","text":"(0,30 − 0,20) / (0,30 + 0,20) = 0,10 / 0,50 = 0,2"},
      {"typ":"text","text":"Talet ligger mellan −1 och 1. Ett högt tal tyder på mycket grön växtlighet, men det säger inte säkert att växterna är friska. Olika växter har olika värden, och värdet ändras med årstiden. Därför jämför man samma skog vid samma tid på året. Om värdet då har sjunkit från 0,8 till 0,5 har något hänt, till exempel torka, insekter eller avverkning."}
    ] },
    { id: 'langa-serier-visar-det', titel: "Långa serier visar det långsamma", block: [
      {"typ":"rubrik","text":"Arkivet är lika viktigt som den nya bilden"},
      {"typ":"text","text":"Den första Landsatsatelliten sköts upp 1972. Sedan dess har nya satelliter i samma serie tagit över, och de gamla bilderna finns kvar. Därför kan forskare i dag följa en skog, en glaciär eller en stad i mer än femtio år."},
      {"typ":"text","text":"När den första satelliten sköts upp kunde ingen veta vilka frågor vi skulle ställa i dag. Bilderna fick ett värde som ingen hade planerat för."},
      {"typ":"rubrik","text":"Datorn måste kontrolleras på marken"},
      {"typ":"text","text":"Datorer kan nu gå igenom tusentals bilder och markera var skogen har försvunnit. Men datorn känner bara igen mönster i siffrorna. En mörk yta kan vara en sjö, men den kan också vara skuggan av ett moln."},
      {"typ":"text","text":"Därför besöker forskare ett antal platser och jämför med bilden. Om datorn har rätt på 90 av 100 platser är träffsäkerheten 90 procent. Det låter bra, men det räcker inte att veta hur ofta datorn har rätt. Anta att skogen är avverkad på 10 av platserna. En dator som alltid svarar \"skogen finns kvar\" får också 90 rätt av 100, trots att den missar varje avverkning. Därför måste forskarna också undersöka vilka fel datorn gör."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["En satellitbild är byggd av mätningar. Varje pixel visar en ruta på marken.","Detaljer, stort område och täta bilder går sällan att få samtidigt.","Friska växter reflekterar mycket nära infrarött ljus, som satelliten kan mäta.","NDVI är ett tal som visar hur mycket grön växtlighet det finns.","Långa bildserier och kontroller på marken gör slutsatserna säkrare."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
