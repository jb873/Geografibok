/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – text g, Standard.
 * Ordagrant ur kallor/g-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'tabellen-ordnar-siffrorna', titel: "Tabellen ordnar siffrorna", block: [
      {"typ":"rubrik","text":"Rader och kolumner"},
      {"typ":"text","text":"När klassen kommer tillbaka från sin fältstudie är protokollen fulla av streck. Eleverna vet vad strecken betyder, men ingen annan gör det. Därför räknar de ihop strecken och ordnar siffrorna i en *tabell*."},
      {"typ":"tabell","rubriker":["Plats","Bilar","Cyklar","Gående"],"rader":[["Infarten","84","6","10"],["Torget","22","18","96"],["Bostadsgatan","9","11","14"]],"kolumner":[{},{"mitt":true},{"mitt":true},{"mitt":true}]},
      {"typ":"text","text":"En *rad* går från sida till sida. En *kolumn* går uppifrån och ner. Säg att du vill veta hur många cyklar som passerade torget. Leta upp raden Torget och följ den åt höger till kolumnen Cyklar. Där står svaret: 18."},
      {"typ":"rubrik","text":"Börja alltid med rubriken"},
      {"typ":"text","text":"Innan du läser siffrorna behöver du veta vad de betyder. Leta efter fyra saker:"},
      {"typ":"punkter","punkter":["*Rubriken:* Vad handlar tabellen om?","*Enheten:* Vad räknas, till exempel antal, kilometer eller procent?","*Tiden:* Vilket år eller vilken tid gäller siffrorna?","*Källan:* Vem har tagit fram dem?"]},
      {"typ":"text","text":"Siffran 84 säger ingenting i sig själv. Den behöver en *enhet*, som berättar vad som räknas. Först när du vet att det är 84 bilar på tio minuter vid infarten betyder siffran något."},
      {"typ":"text","text":"I en tabell hittar du exakta siffror. Men om tabellen är stor är det svårt att se mönstret. Då hjälper det att göra ett *diagram*, som visar siffrorna som en bild."}
    ] },
    { id: 'diagrammet-visar-monstret', titel: "Diagrammet visar mönstret", block: [
      {"typ":"rubrik","text":"Axlarna berättar vad som mäts"},
      {"typ":"text","text":"De flesta diagram har två axlar. Den vågräta heter *x-axel* och den lodräta heter *y-axel*. Klassen gör ett diagram med en stapel för varje plats. På x-axeln står platserna och på y-axeln antalet bilar."},
      {"typ":"text","text":"Så här läser du av det. Hitta infarten på x-axeln. Följ stapeln upp till toppen, och gå sedan rakt åt vänster till y-axeln. Där läser du av siffran. Säg sedan hela svaret, med enhet: 84 bilar passerade infarten på tio minuter."},
      {"typ":"rubrik","text":"Välj diagram efter frågan"},
      {"typ":"text","text":"Olika diagram passar till olika frågor. Här är de tre vanligaste:"},
      {"typ":"punkter","punkter":["*Stapeldiagram* jämför olika saker. Infarten får en stapel för 84 bilar, torget 22 och bostadsgatan 9. Du ser direkt vilken som är högst.","*Linjediagram* visar hur något förändras över tid. Klassen räknar bilar vid infarten i tio minuter, med start klockan 6.45, 7.45, 8.45, 9.45 och 10.45. De får 18, 84, 47, 26 och 24. Linjen stiger brant och sjunker sedan.","*Cirkeldiagram* visar hur stor del av helheten något är. Av de 136 som passerade torget var ungefär 71 procent gående, 16 procent bilar och 13 procent cyklar. Delarna blir tillsammans 100 procent."]},
      {"typ":"text","text":"Fel diagram kan förvirra. Om du drar en linje mellan infarten, torget och bostadsgatan ser det ut som om något förändras på vägen mellan dem. Men det har klassen inte undersökt. När du jämför platser är staplar rätt val."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/tre-diagram.webp","bredd":1448,"hojd":800,"beskrivning":"Tre diagram med klassens siffror. Stapeldiagram, var är det flest bilar: infarten 84, torget 22, bostadsgatan 9. Linjediagram, när är det flest bilar vid infarten: 18 klockan 6.45, 84 klockan 7.45, 47 klockan 8.45, 26 klockan 9.45 och 24 klockan 10.45. Cirkeldiagram, hur tar man sig fram på torget: gående 71 procent, bilar 16 procent och cyklar 13 procent.","bildtext":"Varje diagram svarar på sin fråga. Siffrorna är klassens och är påhittade."}
    ] },
    { id: 'beratta-vad-diagrammet-visar', titel: "Berätta vad diagrammet visar", block: [
      {"typ":"rubrik","text":"Beskriv först, förklara sedan"},
      {"typ":"text","text":"Beskriv ett diagram i tre steg. Börja med det stora mönstret. Berätta sedan vad som är högst och lägst. Leta till sist efter något som sticker ut. Först därefter försöker du förklara varför det ser ut så."},
      {"typ":"text","text":"Så här kan en elev skriva om linjediagrammet:"},
      {"typ":"text","text":"\"Antalet bilar ökar först och minskar sedan under förmiddagen. Flest bilar passerar vid mätningen klockan 7.45 och minst klockan 6.45. Ökningen mellan de två mätningarna sticker ut. En tänkbar förklaring är att många kör till jobbet då.\""},
      {"typ":"text","text":"De tre första meningarna beskriver resultatet. Den sista är en slutsats. Diagrammet visar ju inte vart bilarna är på väg."},
      {"typ":"rubrik","text":"Ett diagram kan lura ögat"},
      {"typ":"text","text":"Klassen räknar 84 bilar en vecka och 80 veckan efter. Om y-axeln börjar på 78 i stället för på noll blir den ena stapeln tre gånger så hög som den andra. Ändå skiljer det bara fyra bilar."},
      {"typ":"text","text":"Alla siffror i ett sådant diagram är rätt, men bilden ger fel intryck. Titta därför alltid på axlarna, tiden och källan. Den som har gjort diagrammet kan ha en tendens och vilja att något ska se större eller mindre ut än det är."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/y-axeln-kan-lura.webp","bredd":1448,"hojd":800,"beskrivning":"Två stapeldiagram med samma siffror, 84 bilar vecka 1 och 80 bilar vecka 2. I det vänstra börjar y-axeln på 0, och staplarna är nästan lika höga. I det högra börjar y-axeln på 78, och den första stapeln är tre gånger så hög som den andra.","bildtext":"Skillnaden är fyra bilar i båda diagrammen. Bara y-axeln är ändrad."},
      {"typ":"text","text":"Nu har du följt hela geografens arbete. Geografen ställer en fråga, samlar in, letar efter mönster och visar sitt resultat. Och i varje steg granskar geografen det som har kommit fram."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Läs rubriken, enheten, tiden och källan innan du läser siffrorna.","En tabell ger exakta siffror. Ett diagram visar mönstret.","Staplar jämför, linjer visar förändring över tid och cirklar visar delar av en helhet.","Beskriv först vad diagrammet visar. Förklara sedan varför.","Kontrollera var y-axeln börjar, för ett diagram kan lura ögat."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
