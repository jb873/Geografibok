/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – text g, Enkel.
 * Ordagrant ur kallor/g-enkel.md, samma omvandling som Jordklotet. */
Bok.niva('enkel', {
  avsnitt: [
    { id: 'tabellen-ordnar-siffrorna', titel: "Tabellen ordnar siffrorna", block: [
      {"typ":"text","text":"Du ser siffror överallt: i nyheterna, i skolan och i sportresultaten. Den som kan läsa tabeller och diagram förstår mer, och är svårare att lura. Här lär du dig hur man gör."},
      {"typ":"rubrik","text":"Rader och kolumner"},
      {"typ":"text","text":"Kommer du ihåg klassen som räknade trafiken? När de kom tillbaka var papperen fulla av streck. Då skrev de in siffrorna i en *tabell*:"},
      {"typ":"tabell","rubriker":["Plats","Bilar","Cyklar","Gående"],"rader":[["Infarten","84","6","10"],["Torget","22","18","96"],["Bostadsgatan","9","11","14"]],"kolumner":[{},{"mitt":true},{"mitt":true},{"mitt":true}]},
      {"typ":"text","text":"En *rad* går från sida till sida. En *kolumn* går uppifrån och ner."},
      {"typ":"text","text":"Hur många cyklar åkte över torget? Gör så här:"},
      {"typ":"punkter","punkter":["Sätt fingret på raden Torget.","Dra fingret åt höger tills du kommer till Cyklar.","Läs siffran: 18."]},
      {"typ":"rubrik","text":"Börja alltid med rubriken"},
      {"typ":"text","text":"Titta inte på siffrorna först. Ta reda på det här:"},
      {"typ":"punkter","punkter":["*Rubriken:* Vad handlar det om?","*Enheten:* Vad är det man räknar? Bilar, meter eller procent?","*Tiden:* När är det från?","*Källan:* Vem har räknat?"]},
      {"typ":"text","text":"Siffran 84 betyder ingenting om du inte vet vad det är. Är det 84 bilar? 84 meter? 84 år? Det som räknas kallas *enhet*. Här är det bilar."},
      {"typ":"text","text":"I en tabell ser du de exakta siffrorna. Men det kan vara svårt att se vad som är mest och minst. Då är det bra att rita ett *diagram*. Det visar siffrorna som en bild."}
    ] },
    { id: 'diagrammet-visar-monstret', titel: "Diagrammet visar mönstret", block: [
      {"typ":"rubrik","text":"Axlarna berättar vad som mäts"},
      {"typ":"text","text":"Ett diagram har ofta två linjer som siffrorna och namnen står på. De kallas axlar. Den som ligger ner heter *x-axel*. Den som står upp heter *y-axel*."},
      {"typ":"text","text":"Klassen ritar en stapel för varje plats. Så här läser du av hur många bilar som körde vid infarten:"},
      {"typ":"punkter","punkter":["Hitta Infarten på x-axeln, längst ner.","Följ stapeln upp till toppen.","Gå rakt åt vänster till y-axeln och läs siffran.","Säg hela svaret: \"Det körde 84 bilar vid infarten på tio minuter.\""]},
      {"typ":"rubrik","text":"Välj diagram efter frågan"},
      {"typ":"text","text":"Det finns tre vanliga sorter:"},
      {"typ":"text","text":"*Stapeldiagram* använder du när du vill jämföra. Var är det flest bilar? Den högsta stapeln visar svaret."},
      {"typ":"text","text":"*Linjediagram* använder du när något förändras med tiden. Klassen räknade bilar flera gånger på en förmiddag. Linjen gick först brant uppåt och sedan neråt."},
      {"typ":"text","text":"*Cirkeldiagram* använder du när du vill visa delar av något helt. Tänk på en pizza. Av alla som var på torget gick de flesta. De får den största pizzabiten. Alla bitar tillsammans är 100 procent."},
      {"typ":"text","text":"Tänk alltid på vad du vill visa. Sedan väljer du diagram."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/tre-diagram.webp","bredd":1448,"hojd":800,"beskrivning":"Tre diagram med klassens siffror. Stapeldiagram, var är det flest bilar: infarten 84, torget 22, bostadsgatan 9. Linjediagram, när är det flest bilar vid infarten: 18 klockan 6.45, 84 klockan 7.45, 47 klockan 8.45, 26 klockan 9.45 och 24 klockan 10.45. Cirkeldiagram, hur tar man sig fram på torget: gående 71 procent, bilar 16 procent och cyklar 13 procent.","bildtext":"Tre sorters diagram med klassens siffror."},
      {"typ":"ruta","rubrik":"Titta på bilden – Tre diagram","fundera":"Fundera: Vad skulle du vilja visa i ett diagram?","punkter":["Läs frågan över varje diagram.","Vilken stapel är högst?","När är linjen högst?"]}
    ] },
    { id: 'beratta-vad-diagrammet-visar', titel: "Berätta vad diagrammet visar", block: [
      {"typ":"rubrik","text":"Beskriv först, förklara sedan"},
      {"typ":"text","text":"När du ska berätta om ett diagram kan du följa de här stegen:"},
      {"typ":"punkter","punkter":["Vad händer i stort? Går det upp eller ner?","Vad är högst och vad är lägst?","Är det något som sticker ut?","Varför tror du att det är så?"]},
      {"typ":"text","text":"Så här kan man skriva om klassens linjediagram: \"Först ökar bilarna och sedan minskar de. Flest bilar är det klockan 7.45. Jag tror att det beror på att många kör till jobbet då.\""},
      {"typ":"text","text":"De två första meningarna är det man ser. Den sista är vad man tror. Blanda inte ihop dem."},
      {"typ":"rubrik","text":"Ett diagram kan lura ögat"},
      {"typ":"text","text":"En vecka räknar klassen 84 bilar. Nästa vecka räknar de 80. Det är nästan lika många."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/y-axeln-kan-lura.webp","bredd":1448,"hojd":800,"beskrivning":"Två stapeldiagram med samma siffror, 84 bilar vecka 1 och 80 bilar vecka 2. I det vänstra börjar y-axeln på 0, och staplarna är nästan lika höga. I det högra börjar y-axeln på 78, och den första stapeln är tre gånger så hög som den andra.","bildtext":"Samma siffror i två diagram."},
      {"typ":"ruta","rubrik":"Titta på bilden – Vilket diagram lurar dig?","fundera":"Fundera: Varför vill någon rita som till höger?","punkter":["Läs siffrorna över staplarna.","Vilken siffra börjar y-axeln på till vänster?","Vilken siffra börjar den på till höger?"]},
      {"typ":"text","text":"Men om y-axeln börjar på 78 i stället för på noll händer något konstigt. Då blir den ena stapeln tre gånger så hög som den andra! Det ser ut som en jättestor skillnad, fast det bara är fyra bilar."},
      {"typ":"text","text":"Titta därför alltid på vilken siffra y-axeln börjar med. Någon kan vilja att det ska se mer ut än det är."},
      {"typ":"text","text":"Nu vet du hur en geograf arbetar. Geografen frågar, undersöker, letar mönster och visar vad hen har kommit fram till."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Läs rubriken först, och ta reda på vad siffrorna räknar.","En rad går från sida till sida och en kolumn uppifrån och ner.","Staplar jämför, linjer visar tid och cirklar visar delar.","Säg först vad du ser. Säg sedan varför du tror att det är så.","Titta på var y-axeln börjar, så att du inte blir lurad."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
