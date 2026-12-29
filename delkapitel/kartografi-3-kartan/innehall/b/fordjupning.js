/* Kartografi & vår värld, delkapitel 3 Kartan – text b, Fördjupning.
 * Ordagrant ur kallor/b-fordjupning.md, samma omvandling som Jordklotet. */
Bok.niva('fordjupning', {
  avsnitt: [
    { id: 'ytan-forminskas-mer-an', titel: "Ytan förminskas mer än sträckan", block: [
      {"typ":"rubrik","text":"Dubbla sidor ger fyra gånger så stor yta"},
      {"typ":"text","text":"En åker är ritad som en rektangel på en karta i skala 1:10 000. Den är 3 centimeter lång och 2 centimeter bred. Hur stor är åkern i verkligheten?"},
      {"typ":"text","text":"Många räknar ut arean på kartan, 6 kvadratcentimeter, och tar sedan 6 gånger 100 meter. Men en area kan inte räknas om som en sträcka. Gör om varje sida först:"},
      {"typ":"text","text":"3 · 100 m = 300 m"},
      {"typ":"text","text":"2 · 100 m = 200 m"},
      {"typ":"text","text":"300 · 200 = 60 000 m²"},
      {"typ":"text","text":"Åkern är 60 000 kvadratmeter, eller 6 hektar."},
      {"typ":"text","text":"Förklaringen är att både längden och bredden förminskas. Dubbla sidorna på en kvadrat, så får fyra av de gamla kvadraterna plats i den nya. På samma sätt är en sträcka i skala 1:10 000 förminskad 10 000 gånger, men en yta är förminskad 10 000 · 10 000 gånger. Det är hundra miljoner gånger. Därför säger man att *areaskalan* är längdskalan i kvadrat."},
      {"typ":"rubrik","text":"Det går att ta reda på en skala som saknas"},
      {"typ":"text","text":"Ibland saknas skalan, till exempel på en gammal karta eller en skärmbild. Då behöver du en sträcka som du vet längden på. Anta att en rak väg är 1 kilometer i verkligheten och 4 centimeter på kartan."},
      {"typ":"text","text":"1 km = 100 000 cm"},
      {"typ":"text","text":"100 000 / 4 = 25 000"},
      {"typ":"text","text":"Skalan är alltså 1:25 000."}
    ] },
    { id: 'strecket-pa-kartan-har', titel: "Strecket på kartan har en egen bredd", block: [
      {"typ":"rubrik","text":"Ingen karta är exakt"},
      {"typ":"text","text":"Ett smalt streck på en karta är ungefär en halv millimeter brett. Hur brett blir det i verkligheten?"},
      {"typ":"punkter","punkter":["I skala 1:10 000: 0,5 · 10 000 mm = 5 000 mm = 5 m","I skala 1:50 000: 0,5 · 50 000 mm = 25 000 mm = 25 m","I skala 1:1 000 000: 0,5 · 1 000 000 mm = 500 000 mm = 500 m"]},
      {"typ":"text","text":"På en karta över hela Sverige täcker alltså ett smalt streck en halv kilometer. En väg som är 10 meter bred går inte att rita i rätt bredd. Kartritaren ritar den bredare och flyttar ibland husen bredvid, så att de inte hamnar under vägen."},
      {"typ":"rubrik","text":"Zoomen gör inte kartan noggrannare"},
      {"typ":"text","text":"I en kartapp kan du förstora hur mycket som helst. Men om kartan bygger på uppgifter som är osäkra på 25 meter blir den inte säkrare av att du zoomar in. Den bara ser säkrare ut. En gräns som är ritad efter en karta i liten skala kan hamna mitt i ett hus när man förstorar den."},
      {"typ":"text","text":"Fråga därför inte bara vilken skala du ser på skärmen, utan också i vilken skala uppgifterna samlades in."}
    ] },
    { id: 'en-kust-har-ingen', titel: "En kust har ingen bestämd längd", block: [
      {"typ":"rubrik","text":"Kortare steg ger längre kust"},
      {"typ":"text","text":"Hur lång är Storbritanniens kust? Frågan verkar enkel, men svaret beror på hur man mäter."},
      {"typ":"text","text":"Tänk dig att du går runt kusten på en karta med en passare. Om varje steg är 200 kilometer blir kusten ungefär 2 400 kilometer lång. Tar du i stället steg på 50 kilometer blir den ungefär 3 400 kilometer. De långa stegen går rakt över vikarna, medan de korta följer med in i dem. Med ännu kortare steg kommer varje udde med, sedan varje klippa och till sist varje sten."},
      {"typ":"text","text":"Det kallas *kustlinjeparadoxen*. En paradox är något som verkar omöjligt men ändå stämmer. Kusten blir längre ju noggrannare man mäter, och det finns ingen självklar plats att sluta på."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/kustlinjeparadoxen.webp","bredd":1448,"hojd":980,"beskrivning":"Storbritanniens kust mätt på två sätt. Med steg på 200 kilometer blir kusten ungefär 2 400 kilometer. Med steg på 50 kilometer följer mätningen fler vikar, och kusten blir ungefär 3 400 kilometer.","bildtext":"Storbritanniens kust mätt med två steglängder. Längderna är avrundade och beror på vilken karta man mäter på."},
      {"typ":"rubrik","text":"Två länder kan mäta samma gräns olika"},
      {"typ":"text","text":"Den brittiske forskaren Lewis Fry Richardson upptäckte problemet i mitten av 1900-talet, när han jämförde uppgifter om gränser. Spanien uppgav att gränsen mot Portugal var 1 214 kilometer lång. Portugal uppgav 987 kilometer för samma gräns."},
      {"typ":"text","text":"Ingen av dem behövde ha räknat fel. De kan ha mätt på kartor i olika skala, eller med olika långa steg. När du jämför kuster, gränser eller floder måste du därför veta att de är mätta på samma sätt. Annars jämför du inte länderna, utan mätmetoderna."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["Räkna om sidorna först när du ska räkna ut en area.","Areaskalan är längdskalan i kvadrat.","Ett smalt streck på en karta kan vara hundratals meter brett i verkligheten.","En karta blir inte noggrannare av att man förstorar den.","Kortare steg ger en längre kust. Jämför bara längder som är mätta på samma sätt."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
