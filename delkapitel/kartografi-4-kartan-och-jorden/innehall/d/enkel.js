/* Kartografi & vår värld, delkapitel 4 Kartan och jorden – text d, Enkel.
 * Ordagrant ur kallor/d-enkel.md, samma omvandling som Jordklotet. */
Bok.niva('enkel', {
  avsnitt: [
    { id: 'kartan-i-datorn-bestar', titel: "Kartan i datorn består av lager", block: [
      {"typ":"rubrik","text":"Varje lager visar en sak"},
      {"typ":"text","text":"Öppna kartan i mobilen. Du kan välja vad du vill se: vägar, bussar, affärer eller en bild från en satellit. Platsen är densamma, men kartan ser olika ut."},
      {"typ":"text","text":"Tänk på genomskinliga plastark:"},
      {"typ":"punkter","punkter":["På det första arket är vägarna ritade.","På det andra är husen ritade.","På det tredje är sjöarna ritade."]},
      {"typ":"text","text":"Lägg arken på varandra. Nu ser du allt på en gång! I datorn kallas varje ark för ett *lager*. Du kan slå på och stänga av lagren."},
      {"typ":"rubrik","text":"GIS kopplar ihop kartor och fakta"},
      {"typ":"text","text":"*GIS* är datorprogram som visar kartor med fakta bakom. Bokstäverna står för geografiska informationssystem."},
      {"typ":"text","text":"Klicka på en skola på kartan. Då får du veta vad den heter, vilka årskurser som finns och hur många elever som går där."},
      {"typ":"text","text":"Fakta som hör till en plats kallas *geodata*. De kan komma från GPS, satelliter eller listor hos kommunen."},
      {"typ":"text","text":"Du kan också fråga kartan. Till exempel: Vilka skolor ligger nära en busshållplats? Datorn letar och visar svaret."}
    ] },
    { id: 'med-gis-kan-man', titel: "Med GIS kan man planera samhället", block: [
      {"typ":"rubrik","text":"Var ska den nya skolan ligga?"},
      {"typ":"text","text":"Någon måste bestämma var det ska finnas hus, vägar, skolor och natur. Det kallas *samhällsplanering*. I Sverige är det mest kommunerna som gör det."},
      {"typ":"text","text":"Anta att en kommun ska bygga en skola. Den ska ligga:"},
      {"typ":"punkter","punkter":["nära där många barn bor","nära en busshållplats","inte där det kan bli översvämning","inte bredvid en stor väg"]},
      {"typ":"text","text":"Varje krav blir ett lager i datorn. Lägg alla fyra på varandra. Då syns de platser som passar."},
      {"typ":"text","text":"Men datorn bestämmer inte. Kanske finns det två bra platser. Då måste politikerna välja. De som bor där får säga vad de tycker."},
      {"typ":"figur","namn":"bild","bild":"../../img/kartografi/gis-ny-skola.webp","bredd":1448,"hojd":1080,"beskrivning":"Fyra små kartor över samma ort visar ett krav var: många barn, nära buss, översvämning och mycket trafik. Grönt klarar kravet, rött klarar det inte. En stor karta visar alla fyra lagren tillsammans. Fyra gula områden klarar alla krav.","bildtext":"Fyra krav blir fyra lager."},
      {"typ":"ruta","rubrik":"Titta på bilden – Var passar skolan?","fundera":"Fundera: Vilket gult område skulle du välja?","punkter":["Titta på ett lager i taget.","Grönt är bra. Rött är inte bra.","Hitta de gula områdena på den stora kartan."]},
      {"typ":"rubrik","text":"Kiruna måste flytta"},
      {"typ":"text","text":"Staden Kiruna ligger längst upp i Sverige. Under marken finns järnmalm. När man bryter malmen kan marken ovanför spricka och sjunka. Därför måste en stor del av staden flytta."},
      {"typ":"text","text":"Med GIS kan man se vilka hus som står på farlig mark. Man kan också planera när varje område ska vara tomt. Flytten ska vara klar senast 2035."},
      {"typ":"text","text":"Kartan visar husen. Men den visar inte hur det känns att lämna sitt hem. Det måste man fråga människorna om."}
    ] },
    { id: 'gis-hjalper-oss-men', titel: "GIS hjälper oss men har också risker", block: [
      {"typ":"rubrik","text":"GIS används varje dag"},
      {"typ":"punkter","punkter":["*Ambulansen* hittar den snabbaste vägen.","*Bussbolaget* ser var bussarna är.","*Forskare* ser hur skogar och glaciärer förändras."]},
      {"typ":"rubrik","text":"Vem får veta var du är?"},
      {"typ":"text","text":"Mobilen kan spara var du har varit. Med många sådana platser kan någon räkna ut var du bor, var du går i skolan och vad du gör på fritiden. Det kan användas till bra saker, men också till att övervaka dig eller visa reklam."},
      {"typ":"text","text":"Datorn kan dessutom ha fel. Om en ny väg saknas i systemet kan du få åka en onödig omväg."},
      {"typ":"text","text":"Fråga därför: Vilka lager är med? Vad saknas? Vem har valt?"},
      {"typ":"ruta","rubrik":"Det viktigaste","punkter":["En digital karta har lager. Varje lager visar en sak.","GIS är kartor med fakta bakom.","Med GIS kan en kommun hitta en bra plats för en skola.","Datorn visar vad som går. Människor bestämmer.","Tänk på vem som får veta var du är."]},
      {"typ":"lank","till":["ova","sjalvskattning","elevbok"]}
    ] }
  ]
});
