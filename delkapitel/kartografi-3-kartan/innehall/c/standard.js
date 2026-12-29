/* Kartografi & vår värld, delkapitel 3 Kartan – text c, Standard.
 * Ordagrant ur kallor/c-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'kartan-valjs-efter-vad', titel: "Kartan väljs efter vad du vill veta", block: [
      {"typ":"rubrik","text":"Två stora grupper av kartor"},
      {"typ":"text","text":"Anta att du ska vandra till en utsiktsplats på ett berg. På en vägkarta hittar du vägen till bergets fot, men stigen upp finns inte med. Kartan visar inte heller var det finns blöt mark eller hur brant berget är. För att planera vandringen behöver du en annan typ av karta."},
      {"typ":"text","text":"Det finns många sorters kartor, men de flesta hör till någon av två grupper. Den första gruppen visar vad som finns på en plats, till exempel vägar, sjöar och berg. Sådana kartor använder du för att hitta och ta dig fram. De kallas ibland *referenskartor*. Den andra gruppen är *tematiska kartor*. De visar ett enda ämne, till exempel väder eller hur många som bor på olika platser. Dem får du läsa om i nästa text."},
      {"typ":"rubrik","text":"Kartor som hjälper dig att hitta"},
      {"typ":"text","text":"Tabellen visar fyra vanliga referenskartor. De kan visa samma plats, men var och en tar med det som användaren behöver."},
      {"typ":"tabell","rubriker":["Karta","Visar särskilt","Passar när du ska"],"rader":[["Vägkarta","vägar, orter och vägnummer","köra bil eller cykla"],["Topografisk karta","natur, höjder, stigar, vägar och hus","vandra eller planera ett bygge"],["Orienteringskarta","stenar, stigar, branter och hur tät skogen är","orientera i skogen"],["Sjökort","djup, grund, farleder och fyrar","köra båt"]],"kolumner":[{},{},{}]},
      {"typ":"text","text":"Samma färg kan betyda olika saker. På en orienteringskarta är vit färg skog där det är lätt att springa, och grönt är tät skog. Titta därför alltid i teckenförklaringen."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/fyra-kartor.webp","bredd":1448,"hojd":1270,"beskrivning":"Samma påhittade kust på fyra kartor. Vägkartan visar väg 88, orten och havet. Den topografiska kartan visar också skog, åker, höjdkurvor, en bäck, en stig och hus. Orienteringskartan visar stenar, branter, stigar och tät skog och har en bana med kontroller. Sjökortet visar nästan inget på land men djup i meter, ett grund, en farled och en fyr.","bildtext":"Varje karta tar med det som användaren behöver. Skogen är grön på den topografiska kartan men vit på orienteringskartan. Kusten är påhittad."},
      {"typ":"text","text":"Alla fyra kan finnas både på papper och i mobilen. En *digital karta* kan du söka i och zooma in. Den kan också uppdateras när en ny väg har byggts. En papperskarta visar ett större område på en gång, och den fungerar även när batteriet är slut."},
      {"typ":"rubrik","text":"En topografisk karta visar hur landskapet ser ut"},
      {"typ":"text","text":"En *topografisk karta* visar hur landskapet ser ut. På den finns både sådant som naturen har skapat, till exempel sjöar, skogar och berg, och sådant som människor har byggt, till exempel vägar och hus."},
      {"typ":"text","text":"På många topografiska kartor visas skog med grön eller vit färg, öppen mark med gul färg och vatten med blå färg. Bruna linjer används ofta för att visa landskapets höjder."},
      {"typ":"text","text":"Topografiska kartor används inte bara av vandrare. Räddningstjänsten kan använda dem för att hitta fram till platser där det saknas större vägar. Den som planerar att bygga en ny väg behöver också veta hur landskapet ser ut och var det finns naturliga hinder."}
    ] },
    { id: 'hojdkurvor-visar-berg-pa', titel: "Höjdkurvor visar berg på ett platt papper", block: [
      {"typ":"rubrik","text":"En höjdkurva binder ihop platser på samma höjd"},
      {"typ":"text","text":"Stigen finns på den topografiska kartan, men hur kan du se hur brant berget är? På kartan syns berget uppifrån, och papperet är platt. För att visa landskapets höjder använder man linjer."},
      {"typ":"text","text":"Tänk dig en rund ö med en sluttande bergssida mitt i en sjö. Rita en linje där öns strand möter vattnet och tänk dig sedan att vattenytan sänks fem meter. Då blir en större del av ön synlig, och du kan rita en ny linje längs den nya stranden. Om du fortsätter att sänka vattnet och rita nya linjer får du till slut flera ringar innanför varandra, när du ser ön uppifrån."},
      {"typ":"text","text":"En sådan linje kallas *höjdkurva*. Alla platser längs samma höjdkurva ligger lika högt över havet. Om du följer en höjdkurva runt ett berg går du därför varken uppåt eller neråt."},
      {"typ":"text","text":"Höjdskillnaden mellan två höjdkurvor som ligger intill varandra kallas *ekvidistans*. Om ekvidistansen är fem meter betyder det att nästa höjdkurva ligger fem meter högre eller lägre. Du hittar uppgiften om ekvidistansen på kartan."},
      {"typ":"rubrik","text":"Tätt mellan kurvorna betyder brant"},
      {"typ":"text","text":"Om höjdkurvorna ligger tätt måste du gå en kort sträcka för att komma fem meter högre upp. Då är sluttningen brant. Om höjdkurvorna ligger långt ifrån varandra behöver du gå en längre sträcka för att komma lika mycket högre upp. Då är marken flackare."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/hojdkurvor-berg.webp","bredd":1448,"hojd":1090,"beskrivning":"Ett berg från sidan och samma berg på kartan under. Den vänstra sidan är flack, och där ligger höjdkurvorna långt isär. Den högra sidan är brant, och där ligger de tätt. Det är 5 meter mellan kurvorna. En kort stig går rakt uppför den branta sidan, och en lång stig går runt berget till utsiktsplatsen.","bildtext":"De streckade linjerna visar vilken höjdkurva som hör till vilken höjd. Berget är ritat drygt fyra gånger högre än i verkligheten, så att formen syns."},
      {"typ":"text","text":"Anta att ekvidistansen är fem meter och att stigen upp till utsiktsplatsen korsar tolv höjdkurvor."},
      {"typ":"text","text":"12 · 5 m = 60 m"},
      {"typ":"text","text":"Då går stigen ungefär 60 meter uppåt. Ofta finns det flera vägar upp. En kort stig som går rakt uppför berget korsar kurvor som ligger tätt, och den blir brant. En längre stig som går snett uppför har glesare mellan kurvorna och blir flackare. Höjdskillnaden är ändå lika stor."},
      {"typ":"text","text":"Med hjälp av höjdkurvorna kan du alltså planera vandringen innan du går. Du ser var det blir jobbigt, hur högt du ska och vilken stig som passar dig bäst."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Referenskartor visar vad som finns på en plats. Tematiska kartor visar ett enda ämne.","Vägkarta, topografisk karta, orienteringskarta och sjökort är referenskartor för olika behov.","En höjdkurva går genom platser som ligger lika högt över havet.","Ekvidistansen är höjdskillnaden mellan två höjdkurvor.","Tätt mellan kurvorna betyder brant. Långt mellan dem betyder flackt."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
