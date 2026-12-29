/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – text g, Fördjupning.
 * Ordagrant ur kallor/g-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'samma-siffror-kan-ge', titel: "Samma siffror kan ge olika svar", block: [
      {"typ":"text","text":"Vilket land släpper ut mest koldioxid? Frågan låter enkel, men svaret beror på hur man räknar. Den som väljer mått väljer också vad läsaren får se."},
      {"typ":"rubrik","text":"Totalt eller per person"},
      {"typ":"text","text":"Här är utsläppen av koldioxid från fossila bränslen och industri år 2024, avrundade:"},
      {"typ":"tabell","rubriker":["Land","Hela landet, miljoner ton","Per person, ton"],"rader":[["Kina","12 400","8,7"],["USA","4 900","14,2"],["Indien","3 200","2,2"],["Qatar","100","33"],["Sverige","40","3,8"]],"kolumner":[{},{"mitt":true},{"mitt":true}]},
      {"typ":"text","text":"Källa: Global Carbon Budget via Our World in Data, hämtat i december 2026."},
      {"typ":"text","text":"Kina släpper ut mest av alla länder. Men Kina har också omkring 1,4 miljarder invånare. Delar man utsläppen med antalet invånare hamnar Qatar högst i tabellen, trots att landets totala utsläpp är små."},
      {"typ":"text","text":"*Totala tal* visar hur mycket något är sammanlagt. De behövs om man vill veta hur mycket koldioxid som hamnar i atmosfären under ett år. *Relativa tal*, till exempel per person, gör det möjligt att jämföra länder av olika storlek. Inget av måtten är fel. De svarar på olika frågor."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/utslapp-land-och-person.webp","bredd":1448,"hojd":760,"beskrivning":"Två diagram över utsläpp av koldioxid 2024. Hela landet, i miljoner ton: Kina 12 400, USA 4 900, Indien 3 200, Qatar 100 och Sverige 40. Per person, i ton: Qatar 33, USA 14,2, Kina 8,7, Sverige 3,8 och Indien 2,2.","bildtext":"Samma fem länder i två ordningar. Koldioxid från fossila bränslen och industri 2024, avrundat. Källa: Global Carbon Budget via Our World in Data."},
      {"typ":"rubrik","text":"Måttet lämnar alltid något utanför"},
      {"typ":"text","text":"Tabellen räknar utsläppen där de sker. Det kallas *territoriella utsläpp*. Om en fabrik i Kina tillverkar en telefon som säljs i Sverige räknas utsläppet i Kina. Man kan i stället räkna utsläppen till det land där varorna används. Det kallas *konsumtionsbaserade utsläpp*, och då blir Sveriges siffra högre och Kinas lägre. Utsläppen är desamma, men de räknas till olika länder. Därför måste läsaren få veta exakt vad som ingår."}
    ] },
    { id: 'index-visar-hur-snabbt', titel: "Index visar hur snabbt något växer", block: [
      {"typ":"rubrik","text":"Startåret blir 100"},
      {"typ":"text","text":"Sverige hade 7,0 miljoner invånare 1950 och 10,4 miljoner 2020. Nigeria hade 37 miljoner 1950 och 214 miljoner 2020. Länderna är så olika stora att det är svårt att se vilket som har växt snabbast i förhållande till sin storlek."},
      {"typ":"text","text":"Då kan man räkna med *index*. Man bestämmer att värdet startåret är 100 och räknar om de andra värdena:"},
      {"typ":"text","text":"index = värdet / startvärdet · 100"},
      {"typ":"text","text":"Sverige: 10,4 / 7,0 · 100 ≈ 149"},
      {"typ":"text","text":"Nigeria: 214 / 37 · 100 ≈ 578"},
      {"typ":"text","text":"Sveriges befolkning har alltså ökat med ungefär 49 procent. Nigerias har ökat med ungefär 478 procent. Se upp här: index 578 betyder att befolkningen är 5,78 gånger så stor, inte att den har ökat med 578 procent. I ett linjediagram börjar båda linjerna på 100, och då syns skillnaden direkt."},
      {"typ":"rubrik","text":"Startåret påverkar bilden"},
      {"typ":"text","text":"Den som väljer startår påverkar också resultatet. Börjar man ett år då värdet var ovanligt lågt ser ökningen större ut. Börjar man ett år då det var ovanligt högt ser den mindre ut. Fråga därför alltid varför diagrammet börjar just där."}
    ] },
    { id: 'ett-samband-ar-inte', titel: "Ett samband är inte en förklaring", block: [
      {"typ":"rubrik","text":"Spridningsdiagrammet letar efter samband"},
      {"typ":"text","text":"Ett *spridningsdiagram* visar två saker på en gång. Varje land blir en punkt. På x-axeln kan man ha landets inkomst per person och på y-axeln medellivslängden. Om punkterna i stort sett ligger högre ju längre åt höger man kommer finns ett *samband*, som också kallas korrelation. Alla punkter behöver inte följa mönstret. I länder med högre inkomster lever människor i genomsnitt längre."},
      {"typ":"text","text":"De punkter som ligger långt från de andra är ofta de mest intressanta. Varför lever människor längre i ett land än i ett annat med samma inkomst? Där börjar nästa undersökning."},
      {"typ":"rubrik","text":"Två saker kan följas åt av olika skäl"},
      {"typ":"text","text":"Ett samband visar att två saker följs åt, men inte varför. Det finns flera möjligheter. Högre inkomster kan ge bättre sjukvård, så att människor lever längre. Det kan också vara tvärtom: friska människor kan arbeta mer och få högre inkomster. Och båda kan bero på en tredje sak, till exempel att många går länge i skolan."},
      {"typ":"text","text":"Tänk dig att kommuner med många pizzerior också har många cykelstölder. Pizzorna är förstås inte orsaken. I kommuner med många invånare finns det mer av båda. Räknar man per invånare kanske sambandet försvinner."},
      {"typ":"text","text":"Därför nöjer sig geografen inte med diagrammet. Det visar var man ska leta efter förklaringen."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Totala tal och tal per person svarar på olika frågor.","Ta reda på exakt vad som ingår i ett mått.","Index sätter startvärdet till 100 och gör förändringar lätta att jämföra.","Ett spridningsdiagram visar om två saker följs åt.","Ett samband är inte samma sak som en orsak."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
