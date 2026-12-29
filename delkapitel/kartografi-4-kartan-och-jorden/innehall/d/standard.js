/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text d, Standard.
 * Ordagrant ur kallor/d-standard.md, samma omvandling som Jordklotet. */
Bok.niva('standard', {
  avsnitt: [
    { id: 'kartan-i-datorn-bestar', titel: "Kartan i datorn består av lager", block: [
      {"typ":"rubrik","text":"Varje lager visar en sak"},
      {"typ":"text","text":"När du använder en kartapp kan du välja vilken information som ska visas. Du kan till exempel visa busslinjer, restauranger och cykelvägar eller byta till en satellitbild. Det är fortfarande samma område, men kartan ändras efter vad du väljer."},
      {"typ":"text","text":"Tänk dig flera genomskinliga ark som läggs ovanpå varandra. På det första arket finns vägarna, på det andra finns husen och på det tredje finns sjöarna. När arken läggs ihop ser du hur vägarna, husen och sjöarna ligger i förhållande till varandra."},
      {"typ":"text","text":"I en digital karta kallas varje sådant ark för ett *lager*. Ett lager innehåller en viss typ av geografisk information. Genom att visa eller dölja olika lager kan du välja vilken information du behöver för tillfället."},
      {"typ":"rubrik","text":"GIS kopplar ihop kartor och fakta"},
      {"typ":"text","text":"*GIS* står för geografiska informationssystem. Det är digitala system som används för att samla in, spara, undersöka och visa information om olika platser. Med GIS kan man göra mer än att bara titta på en karta."},
      {"typ":"text","text":"Till det som visas på kartan kan man koppla uppgifter från en tabell. En skola kan till exempel visas som en punkt på kartan. Till punkten kan det finnas uppgifter om skolans namn, vilka årskurser som finns där och hur många elever som går på skolan."},
      {"typ":"text","text":"Information som är knuten till ett geografiskt läge kallas *geodata*. Det kan vara uppgifter om var en byggnad ligger, hur högt ett område ligger över havet eller hur många människor som bor i ett bostadsområde. Uppgifterna kan komma från GPS, satellitbilder, mätningar och olika register."},
      {"typ":"text","text":"Eftersom GIS kombinerar geografiska lägen med andra uppgifter kan man ställa frågor till systemet. Vilka skolor ligger mindre än 500 meter från en busshållplats? Genom att jämföra skolornas lägen med busshållplatsernas kan datorn visa vilka skolor som uppfyller kravet."}
    ] },
    { id: 'med-gis-kan-man', titel: "Med GIS kan man planera samhället", block: [
      {"typ":"rubrik","text":"Var ska den nya skolan ligga?"},
      {"typ":"text","text":"När ett samhälle växer behöver man planera hur marken ska användas. Man måste bestämma var det ska finnas bostäder, skolor och vägar, men också vilka naturområden som ska bevaras. Det kallas *samhällsplanering*. I Sverige är det mest kommunernas ansvar."},
      {"typ":"text","text":"Anta att en kommun behöver bygga en ny skola. För att hitta en bra plats ställer den upp fyra krav:"},
      {"typ":"punkter","punkter":["Skolan ska ligga nära områden där många barn bor.","Det ska finnas en busshållplats i närheten så att eleverna kan åka kollektivt till skolan.","Marken ska inte ligga i ett område där det finns stor risk för översvämningar.","Skolan ska inte ligga alldeles intill en väg med mycket trafik."]},
      {"typ":"text","text":"Till varje krav hör ett kartlager med information. Genom att jämföra lagren kan GIS visa vilka områden som klarar alla fyra krav. Resten kan kommunen välja bort."},
      {"typ":"text","text":"Men datorn bestämmer inte var skolan ska byggas. Om flera platser uppfyller kraven behöver kommunen också undersöka kostnaderna och vilka andra intressen som finns. Invånarna får möjlighet att lämna synpunkter, och politikerna fattar det slutliga beslutet."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/gis-ny-skola.webp","bredd":1448,"hojd":1080,"beskrivning":"Fyra små kartor över samma ort visar ett krav var: många barn, nära buss, översvämning och mycket trafik. Grönt klarar kravet, rött klarar det inte. En stor karta visar alla fyra lagren tillsammans. Fyra gula områden klarar alla krav.","bildtext":"De gula områdena är uträknade ur de fyra lagren. Orten är påhittad."},
      {"typ":"rubrik","text":"Kiruna måste flytta"},
      {"typ":"text","text":"I Kiruna bryts stora mängder järnmalm ur berggrunden. När gruvbrytningen fortsätter förändras berget och marken ovanför kan spricka och sjunka. Därför behöver stora delar av staden flyttas till säkrare områden."},
      {"typ":"text","text":"Med hjälp av GIS kan man jämföra kartor över gruvans påverkan på marken med kartor över bostäder, skolor och vägar. Då blir det tydligt vilka byggnader som berörs. Kartorna kan också visa när olika områden beräknas behöva tömmas."},
      {"typ":"text","text":"Planeringen av stadsflytten började för drygt 20 år sedan, och fler områden har visat sig påverkas än man först trodde. Enligt planen ska flytten vara klar senast 2035, men den kan behöva fortsätta även efter det."},
      {"typ":"text","text":"Kartan visar vilka hus och bostadsområden som behöver försvinna, men den berättar inte hur människorna upplever förändringen. För den som måste lämna sitt hem kan det vara svårt. För att förstå det behöver man prata med dem som berörs."}
    ] },
    { id: 'gis-hjalper-oss-men', titel: "GIS hjälper oss men har också risker", block: [
      {"typ":"rubrik","text":"GIS används varje dag"},
      {"typ":"text","text":"GIS används i många yrken. Här är tre exempel:"},
      {"typ":"punkter","punkter":["Räddningstjänsten kan använda GIS för att hitta den snabbaste vägen till en olycksplats och undvika avstängda vägar.","Bussbolag kan se var bussarna befinner sig och undersöka vilka områden som behöver fler avgångar.","Forskare kan jämföra geografiska uppgifter från olika tidpunkter för att följa hur skogar, glaciärer och städer förändras."]},
      {"typ":"rubrik","text":"Vem får veta var du är?"},
      {"typ":"text","text":"En mobiltelefon kan samla in uppgifter om vilka platser du besöker. Om många sådana uppgifter sätts samman kan de visa var du bor, var du går i skolan och vilka platser du brukar besöka på fritiden. Informationen kan användas för att förbättra tjänster, men också för övervakning och riktad reklam."},
      {"typ":"text","text":"När samhället blir beroende av digitala system blir det samtidigt mer sårbart. Om systemen slutar fungera kan det bli svårare att leda ambulanser till rätt plats eller hålla ordning på busstrafiken."},
      {"typ":"text","text":"Resultatet blir aldrig bättre än uppgifterna i systemet. Om en ny väg saknas i systemet kan datorn föreslå en onödigt lång färdväg. Därför behöver den som använder GIS alltid fråga vilka lager som finns med, vilka som saknas och vem som har valt informationen."},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["En digital karta består av lager. Varje lager visar en sorts information.","GIS kopplar ihop platser på kartan med fakta om dem.","Med GIS kan en kommun hitta platser som klarar flera krav på samma gång.","Datorn visar vad som är möjligt, men människor fattar besluten.","GIS gör nytta men kan också användas för att övervaka människor."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
