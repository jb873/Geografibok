/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text d, Fördjupning.
 * Ordagrant ur kallor/d-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'datorn-raknar-men-manniskor', titel: "Datorn räknar, men människor väljer reglerna", block: [
      {"typ":"rubrik","text":"Alla krav är inte lika viktiga"},
      {"typ":"text","text":"Anta att två platser klarar alla krav för en ny skola. Då kan kommunen ge varje plats poäng från 1 till 5 för hur bra den är:"},
      {"typ":"tabell","rubriker":["Krav","Plats A","Plats B"],"rader":[["Nära många barn","5","3"],["Nära buss","2","5"],["Långt från trafik","3","4"],["Summa","10","12"]],"kolumner":[{},{"mitt":true},{"mitt":true}]},
      {"typ":"text","text":"Plats B vinner. Men anta att politikerna tycker att närheten till barnen är viktigast och räknar den tre gånger. Det kallas att ge kravet större *vikt*."},
      {"typ":"text","text":"Plats A: 3 · 5 + 2 + 3 = 20"},
      {"typ":"text","text":"Plats B: 3 · 3 + 5 + 4 = 18"},
      {"typ":"text","text":"Nu vinner plats A. Ingen plats har flyttats och inga poäng har ändrats. Det enda nya är vad någon tycker är viktigt. När du ser ett förslag från ett GIS ska du därför fråga vilka krav som har räknats och hur mycket."},
      {"typ":"rubrik","text":"En cirkel på kartan är inte samma sak som en väg"},
      {"typ":"text","text":"\"Mindre än 500 meter från en busshållplats\" låter exakt. Det enklaste är att låta datorn rita en cirkel med radien 500 meter runt hållplatsen. En sådan zon kallas *buffert*. Alla som bor innanför räknas som nära."},
      {"typ":"text","text":"Men anta att det rinner en å genom cirkeln och att närmaste bro ligger långt bort. Då kan ett hus ligga 300 meter från hållplatsen fågelvägen men 1 400 meter bort längs vägarna. Ett bättre sätt är att låta datorn mäta längs vägarna. Då blir området inte en cirkel utan en ojämn form som följer gatorna."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/gis-buffert.webp","bredd":1448,"hojd":930,"beskrivning":"Två kartor över samma hållplats. På den första är en cirkel med radien 500 meter ritad, och ett hus på andra sidan ån ligger innanför. På den andra är området man når på 500 meter längs vägarna ritat. Det är ojämnt och slutar vid ån. Till huset är det 1 400 meter över bron.","bildtext":"Samma hållplats och samma avstånd, mätt på två sätt. Orten är påhittad."}
    ] },
    { id: 'den-som-inte-finns', titel: "Den som inte finns på kartan kan bli bortglömd", block: [
      {"typ":"rubrik","text":"Haiti ritades på tre veckor"},
      {"typ":"text","text":"Den 12 januari 2010 skakades Haiti av en jordbävning som dödade väldigt många människor. Räddningsarbetarna behövde kartor över huvudstaden Port-au-Prince, men de kartor som fanns på nätet visade nästan bara de största vägarna."},
      {"typ":"text","text":"Då började frivilliga över hela världen rita. De använde nya satellitbilder och lade in gator, sjukhus och tältläger i *OpenStreetMap*, en karta som vem som helst kan bidra till. På ungefär tre veckor hade omkring 600 personer ritat en karta som räddningsarbetarna kunde använda."},
      {"typ":"rubrik","text":"Varför fanns det ingen karta?"},
      {"typ":"text","text":"Företag gör gärna noggranna kartor där det finns många kunder. Fattiga områden kan därför bli dåligt kartlagda. Det märks när något händer: utan karta är det svårt att köra ambulanser, dra vattenledningar eller räkna hur många som behöver hjälp."},
      {"typ":"text","text":"En tom fläck på en karta betyder alltså inte att det är tomt där. Den kan betyda att ingen har tyckt att det varit värt att rita."}
    ] },
    { id: 'fyra-platser-kan-racka', titel: "Fyra platser kan räcka för att hitta dig", block: [
      {"typ":"rubrik","text":"Namnet är borta, men du syns ändå"},
      {"typ":"text","text":"Företag säger ofta att uppgifter om var mobiler har varit är *anonyma*, alltså att namnen är borttagna. År 2013 undersökte forskare sådana uppgifter om 1,5 miljoner människor. De såg att fyra platser och tidpunkter räckte för att skilja ut 95 procent av personerna från alla andra."},
      {"typ":"text","text":"Det beror på att våra vanor är så olika. Många bor i ditt område och många går på din skola. Men hur många bor där du bor, går på din skola, tränar där du tränar och var hos tandläkaren samma timme som du?"},
      {"typ":"rubrik","text":"Nytta och integritet vägs mot varandra"},
      {"typ":"text","text":"Samma uppgifter kan göra nytta. De kan visa var en ny busslinje behövs eller hur människor rör sig vid en olycka. I EU finns regler för hur personuppgifter får användas, och uppgifter om var en person har varit räknas dit."},
      {"typ":"text","text":"Frågan är svår, eftersom både nyttan och risken växer med mängden uppgifter. Hur mycket är du beredd att berätta om dig själv för att bussen ska gå i tid?"},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Resultatet av ett GIS beror på vilka krav som räknas och hur stor vikt de får.","En buffert mäter fågelvägen. Vägen i verkligheten kan vara mycket längre.","Områden som saknas på kartan kan bli bortglömda när hjälp eller service planeras.","Fyra platser och tidpunkter kan räcka för att peka ut en person, även utan namn.","GIS ställer nytta för samhället mot rätten att inte bli övervakad."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
