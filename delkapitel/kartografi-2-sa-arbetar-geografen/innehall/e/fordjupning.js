/* Kartografi & vår värld, delkapitel 2 Så arbetar geografen – text e, Fördjupning.
 * Ordagrant ur kallor/e-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'man-kan-inte-mata', titel: "Man kan inte mäta allt", block: [
      {"typ":"text","text":"En klass räknade bilar, cyklar och gående på tre platser i sin ort under tio minuter. Men i en ort finns det hundratals gator, och ett dygn har 1 440 minuter. Den som gör en fältstudie måste därför nästan alltid nöja sig med en liten del."},
      {"typ":"rubrik","text":"Stickprovet ska likna helheten"},
      {"typ":"text","text":"En mindre del som får stå för helheten kallas ett *stickprov*. Om stickprovet liknar helheten säger man att det är *representativt*. Då kan resultatet säga något även om det som man inte har mätt."},
      {"typ":"text","text":"Anta att klassen intervjuar 20 personer på torget klockan 7.50 om hur de brukar ta sig till centrum. De flesta svarar att de går eller åker buss. Men de som kör bil till jobbet är inte på torget då, och de som är hemma på dagen har inte kommit än. Stickprovet är inte representativt för hela orten."},
      {"typ":"rubrik","text":"Urvalet kan göras på olika sätt"},
      {"typ":"text","text":"Om du själv väljer vem du ska fråga är det lätt att välja dem som ser vänliga ut. Ett *systematiskt urval* minskar det problemet. Då kan man till exempel fråga var femte person som går förbi, vem det än är. Men resultatet påverkas fortfarande av var och när man frågar."},
      {"typ":"text","text":"I naturen kan man använda en *transekt*. Det är en rak linje genom ett landskap, till exempel från vattnet och upp mot skogen. Med jämna mellanrum, kanske var femte meter, antecknar man vilka växter som finns. På så sätt ser man hur växterna förändras steg för steg, och man slipper lockas till de ställen som ser mest intressanta ut. Eftersom det spelar roll var linjen går är det bra att göra flera."}
    ] },
    { id: 'siffrorna-kan-anvandas-fel', titel: "Siffrorna kan användas fel", block: [
      {"typ":"rubrik","text":"En kort mätning räcker inte till allt"},
      {"typ":"text","text":"Vid infarten passerade 84 bilar på 10 minuter. Hur många blir det på en timme?"},
      {"typ":"text","text":"84 · 6 = 504 bilar"},
      {"typ":"text","text":"Uträkningen stämmer bara om trafiken är lika tät hela timmen. Det är den knappast, för klassen mätte när många var på väg till jobbet. Att räkna om till ett helt dygn på samma sätt skulle ge över 12 000 bilar, vilket troligen är alldeles för mycket. På natten är det få som kör."},
      {"typ":"rubrik","text":"Medelvärde och median kan ge olika svar"},
      {"typ":"text","text":"Klassen upprepar mätningen fem tisdagar. Så här många bilar passerade infarten:"},
      {"typ":"text","text":"84, 79, 91, 38, 83"},
      {"typ":"text","text":"Medelvärdet är summan delad med antalet mätningar."},
      {"typ":"text","text":"375 / 5 = 75 bilar"},
      {"typ":"text","text":"Medianen är värdet i mitten när talen står i storleksordning: 38, 79, 83, 84, 91. Medianen är alltså 83 bilar."},
      {"typ":"text","text":"Varför skiljer de sig åt? Ett av värdena, 38, är mycket lägre än de andra. Ett sådant värde kallas en *avvikare*. När eleverna undersöker saken visar det sig att det var lov den tisdagen. Avvikaren drar ner medelvärdet men påverkar knappt medianen. Om klassen vill veta hur det brukar vara en vanlig skoldag är medianen det bästa måttet här."},
      {"typ":"text","text":"Avvikaren ska inte bara tas bort. Den tyder på att skollovet påverkar trafiken. En enda lovdag räcker inte för att veta säkert, men det är en bra fråga att undersöka vidare."}
    ] },
    { id: 'en-bra-matning-mater', titel: "En bra mätning mäter rätt sak på ett säkert sätt", block: [
      {"typ":"rubrik","text":"Reliabilitet och validitet är inte samma sak"},
      {"typ":"text","text":"*Reliabilitet* handlar om hur pålitlig mätningen är. Om två grupper räknar samma bilar samtidigt och får 84 och 83 tyder det på hög reliabilitet. Får de 84 och 61 behöver de ta reda på om de har räknat på olika sätt."},
      {"typ":"text","text":"*Validitet* handlar om ifall man mäter det man vill veta. Anta att frågan är hur farlig en korsning är. Då räcker det inte att räkna bilar, även om man räknar helt rätt. Många bilar som kör långsamt kan vara mindre farliga än några få som kör fort. Mätningen har hög reliabilitet men låg validitet."},
      {"typ":"rubrik","text":"Den som undersöker kan påverka"},
      {"typ":"text","text":"Elever i gula västar vid vägkanten kan få bilister att sakta ner. Den som intervjuas kan svara det som låter bäst, till exempel att hen brukar cykla. Undersökningen förändrar då det som undersöks."},
      {"typ":"text","text":"Det går inte att undvika helt, men man kan tänka på det. Man kan stå så att man inte märks för mycket och ställa neutrala frågor. Och man kan berätta öppet om det i sin rapport. Bristerna försvinner inte för det, men läsaren kan bedöma hur säkert resultatet är."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Ett stickprov ska vara representativt, alltså likna helheten.","Systematiskt urval och transekter gör att du inte själv väljer vad som kommer med.","En avvikare påverkar medelvärdet mer än medianen, och den kan leda till en ny fråga.","Reliabilitet är hur pålitligt man mäter. Validitet är om man mäter rätt sak.","Den som undersöker kan påverka resultatet och ska berätta om det."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
