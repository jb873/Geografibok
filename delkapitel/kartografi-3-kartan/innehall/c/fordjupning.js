/* Kartografi & vår värld, delkapitel 3 Kartan – text c, Fördjupning.
 * Ordagrant ur kallor/c-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'hojdkurvorna-gar-att-rakna', titel: "Höjdkurvorna går att räkna på", block: [
      {"typ":"rubrik","text":"En profil visar berget från sidan"},
      {"typ":"text","text":"Med höjdkurvor kan du rita hur ett berg ser ut från sidan. En sådan bild kallas *profil*. Så här gör du:"},
      {"typ":"punkter","punkter":["Rita en rak linje över kartan, tvärs över berget.","Lägg kanten av ett papper längs linjen och markera varje ställe där den korsar en höjdkurva. Skriv höjden vid varje märke.","Rita ett diagram med sträckan på x-axeln och höjden på y-axeln, och sätt ut punkterna.","Bind ihop punkterna med en mjuk linje."]},
      {"typ":"text","text":"Ofta ritar man höjden i större skala än sträckan, för annars skulle berget se nästan platt ut. Då ser det brantare ut än det är. Därför måste man läsa av båda axlarna."},
      {"typ":"rubrik","text":"Lutningen är ett tal"},
      {"typ":"text","text":"Du kan också räkna ut hur brant en stig är. *Lutningen* är höjdskillnaden delad med sträckan på kartan. Anta att två stigar går 60 meter uppåt från bergets fot. Den korta är 300 meter och den långa är 1 000 meter."},
      {"typ":"text","text":"60 / 300 = 0,20 = 20 procent"},
      {"typ":"text","text":"60 / 1 000 = 0,06 = 6 procent"},
      {"typ":"text","text":"Den korta stigen är alltså mer än tre gånger så brant. För den som sitter i rullstol är även den långa för brant. En ramp i en byggnad får normalt inte luta mer än ungefär 8 procent, och ofta ska den luta mindre än så. Kartan kan alltså visa vem som kommer fram."}
    ] },
    { id: 'samma-ide-visar-vadret', titel: "Samma idé visar vädret", block: [
      {"typ":"rubrik","text":"Isolinjer binder ihop lika värden"},
      {"typ":"text","text":"Höjdkurvan är en av många *isolinjer*. Iso betyder lika på grekiska. En isolinje går genom platser som har samma värde."},
      {"typ":"punkter","punkter":["En *isoterm* går genom platser med samma temperatur.","En *isobar* går genom platser med samma lufttryck."]},
      {"typ":"text","text":"Den tyske naturforskaren Alexander von Humboldt gjorde den första kartan med isotermer 1817. Han såg att linjerna inte följer breddgraderna. Västra Europa är varmare än östra Nordamerika på samma avstånd från ekvatorn. Skillnaden hade varit svår att upptäcka i en tabell, men på kartan syntes den direkt."},
      {"typ":"rubrik","text":"Tätt mellan isobarerna betyder blåst"},
      {"typ":"text","text":"På en väderkarta kan du läsa isobarer nästan som höjdkurvor. Om de ligger tätt ändras lufttrycket mycket på en kort sträcka. Då strömmar luften snabbt, och det blåser hårt. Om de ligger glest är det lugnare."},
      {"typ":"text","text":"Sambandet liknar det för höjdkurvor. Där är det marken som lutar mycket på en kort sträcka. Här är det lufttrycket som förändras mycket. Den som har förstått den ena kartan kan alltså läsa den andra."}
    ] },
    { id: 'hojden-maste-raknas-fran', titel: "Höjden måste räknas från något", block: [
      {"typ":"rubrik","text":"Sjökortet har kurvor nedåt"},
      {"typ":"text","text":"På ett sjökort finns samma idé som på den topografiska kartan, men under vattnet. En *djupkurva* går genom platser som är lika djupa. Om djupkurvorna ligger tätt sluttar botten brant."},
      {"typ":"text","text":"Skillnaden mellan kartorna är vad misstag kan leda till. En vandrare som läser fel får en jobbig backe. En kapten som läser fel kan köra på grund. Därför skrivs djupet ofta ut med siffror också, och små grund ritas ut även om de är så små att de annars skulle ha tagits bort på en karta i samma skala."},
      {"typ":"rubrik","text":"Noll meter är ett beslut"},
      {"typ":"text","text":"\"Meter över havet\" låter enkelt, men havet står aldrig helt stilla. Vattnet stiger och sjunker med vind, lufttryck och tidvatten. Därför har människor bestämt en nollnivå som alla höjder räknas från. De svenska kartornas nollnivå hör ihop med en gammal mätpunkt i Amsterdam."},
      {"typ":"text","text":"I Sverige rör sig också marken. Inlandsisen tryckte ner landet, och det höjer sig fortfarande. Vid Höga kusten stiger marken med ungefär en centimeter om året. Kartans höjder måste därför mätas om ibland."},
      {"typ":"text","text":"Man måste också komma överens om vad som ska mätas. Kina och Nepal hade länge olika höjder för Mount Everest, bland annat för att Kina mätte till berget och Nepal till snön ovanpå. År 2020 enades de om 8 848,86 meter. Också en exakt siffra på en karta bygger alltså på val som människor har gjort."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["En profil visar ett berg från sidan. Den ritas med hjälp av höjdkurvor.","Lutningen är höjdskillnaden delad med sträckan.","Isolinjer binder ihop platser med samma värde. Höjdkurvor, djupkurvor, isotermer och isobarer är exempel.","Tätt mellan isobarerna betyder att det blåser hårt.","Höjden räknas från en nollnivå som människor har bestämt."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
