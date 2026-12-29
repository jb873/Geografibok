/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text c, Fördjupning.
 * Ordagrant ur kallor/c-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'den-raka-vagen-ar', titel: "Den raka vägen är inte den kortaste", block: [
      {"typ":"rubrik","text":"Flygplanet till New York svänger norrut"},
      {"typ":"text","text":"Dra ett streck med linjal på Mercators karta från Stockholm till New York. Strecket går över Nordsjön, Skottland och Atlanten. Ändå flyger planen ofta en väg som på kartan ser ut som en stor båge åt norr, förbi Island och strax söder om Grönland."},
      {"typ":"text","text":"Bågen är den kortaste vägen. Prova med en jordglob: spänn ett snöre mellan de två städerna. Då lägger det sig längs bågen. En sådan väg kallas *storcirkel*."},
      {"typ":"punkter","punkter":["Med samma kompassriktning hela vägen: ungefär 6 800 kilometer","Längs storcirkeln: ungefär 6 300 kilometer"]},
      {"typ":"text","text":"Skillnaden är alltså ungefär 500 kilometer."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/vagen-till-new-york.webp","bredd":1448,"hojd":832,"beskrivning":"Två vägar mellan Stockholm och New York på en jordglob och på Mercators karta. Den kortaste vägen är 6 300 kilometer. Den är nästan rak på jordgloben men en båge på kartan. Vägen med samma kompassriktning är 6 800 kilometer. Den är rak på kartan men böjd på jordgloben.","bildtext":"Rött: kortaste vägen. Blått: samma kompassriktning."},
      {"typ":"rubrik","text":"Varför valde sjöfararna den längre vägen?"},
      {"typ":"text","text":"På ett segelfartyg på 1500-talet var det svårt att följa en storcirkel. Kompassriktningen ändras nämligen hela tiden längs den. På Mercators karta kunde sjöfararen dra ett rakt streck, läsa av en enda riktning och hålla den."},
      {"typ":"text","text":"I dag räknar datorn ut den nya riktningen hela tiden. Därför kan flygplan och fartyg följa den kortaste vägen."}
    ] },
    { id: 'felet-pa-mercators-karta', titel: "Felet på Mercators karta går att räkna ut", block: [
      {"typ":"rubrik","text":"Dubbelt så långt blir fyra gånger så stort"},
      {"typ":"text","text":"Mercator ville att formerna skulle bli rätt på varje liten plats. Längdgraderna möts vid polerna på jordgloben, men på kartan är de parallella. Kartan är alltså utdragen åt sidorna. För att formen ska stämma måste den dras ut lika mycket uppåt."},
      {"typ":"text","text":"Vid 60 grader nord är utdragningen dubbel. Då blir ytan:"},
      {"typ":"text","text":"2 · 2 = 4 gånger så stor"},
      {"typ":"text","text":"Vid mitten av Sverige, ungefär 62 grader nord, är Sverige ritat ungefär 4,5 gånger så stort som ett lika stort område vid ekvatorn. Vid 72 grader nord, mitt på Grönland, är det mer än 10 gånger. Närmare polen blir det ännu mer, och själva polen går inte att rita alls."},
      {"typ":"rubrik","text":"Samma idé fungerar när cylindern läggs ner"},
      {"typ":"text","text":"Ändå bygger de svenska kartorna från Lantmäteriet på en släkting till Mercators projektion. Skillnaden är att cylindern ligger ner. Då rör papperet inte vid ekvatorn utan följer en längdgrad som går rakt genom Sverige, 15 grader öst."},
      {"typ":"text","text":"Sverige är långt från norr till söder men smalt från väster till öster. Hela landet hamnar därför nära den linje där kartan är som bäst. Metoden kallas ofta *Gauss projektion* efter matematikern Carl Friedrich Gauss. Felen blir så små att de knappt märks när du mäter på kartan."}
    ] },
    { id: 'striden-om-varldskartan', titel: "Striden om världskartan", block: [
      {"typ":"rubrik","text":"Kartan blev politik"},
      {"typ":"text","text":"År 1973 visade den tyske historikern Arno Peters en ytriktig världskarta. Han menade att Mercators karta fick Europa att se för viktigt ut och länderna i söder för små. Många organisationer började använda hans karta. Många kartografer blev arga. De menade att länderna nära ekvatorn blev utdragna på höjden, att kartan inte var ny och att de länge själva hade varnat för Mercator som väggkarta."},
      {"typ":"text","text":"Båda sidor hade en poäng. Mercator gjorde sin karta för sjöfart, inte för att visa makt. Men en karta kan påverka hur människor tänker, även om det aldrig var meningen."},
      {"typ":"rubrik","text":"Frågan kom tillbaka i FN"},
      {"typ":"text","text":"År 2018 kom Equal Earth, en ytriktig karta med mer naturliga former än Peters karta. Åtta år senare röstade FN:s generalförsamling om ett förslag från afrikanska länder. Det uppmanar till ytriktiga kartor när storleken har betydelse. Nästan alla länder som röstade sa ja. USA röstade nej och menade att FN borde ägna sig åt viktigare frågor."},
      {"typ":"text","text":"Vad tycker du? Är valet av världskarta en liten fråga eller en viktig?"},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Den kortaste vägen på jordklotet är en storcirkel. På Mercators karta ser den ut som en båge.","Vid 60 grader nord ritar Mercators karta ytor fyra gånger för stora.","Svenska kartor använder en cylinder som ligger ner och rör vid en längdgrad genom Sverige.","Peters karta från 1973 gjorde valet av världskarta till en politisk fråga.","År 2026 uppmanade FN till ytriktiga kartor när storleken har betydelse."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
