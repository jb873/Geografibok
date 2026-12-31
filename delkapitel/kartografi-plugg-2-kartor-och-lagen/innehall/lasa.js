/* Läsa: sammanfattningen, ordagrant ur ../kallor/Plugg-Kartografi-2-Kartor-och-lagen-v1.md. */
Bok.niva('repetitionsbok', {
 "avsnitt": [
  {
   "id": "inledning",
   "titel": "Inledning",
   "numrerad": false,
   "block": [
    {
     "typ": "rubrik",
     "text": "Kartan är ett verktyg, och någon har gjort den"
    },
    {
     "typ": "text",
     "text": "Det här är en sammanfattning av delkapitel 3 och 4 i Kartografi och vår värld. Den första delen handlar om kartan: hur du läser den, hur du mäter på den och vilken karta du ska välja. Den andra handlar om hur kartan hör ihop med den runda jorden: hur en plats får sin adress, varför klockan är olika och varför ingen världskarta blir helt rätt. En tanke går igen hela vägen. En karta är alltid förenklad, och någon har valt vad den ska visa."
    },
    {
     "typ": "text",
     "text": "Det här repeterar du:"
    },
    {
     "typ": "punkter",
     "punkter": [
      "kartans delar, skalan och höjdkurvorna",
      "vilken karta som passar till vad",
      "latitud, longitud och tidszoner",
      "kartprojektioner och GIS"
     ]
    }
   ]
  },
  {
   "id": "kartan-forenklad",
   "titel": "Kartan är en förenklad bild av verkligheten",
   "numrerad": true,
   "block": [
    {
     "typ": "rubrik",
     "text": "Från kartan i huvudet till kartan på papper"
    },
    {
     "typ": "text",
     "text": "Din *mentala karta* är den bild av en plats eller av världen som du har i huvudet. Den byggs av det du har upplevt, lärt dig och sett i medier. Den kan vara fel, men den går att förbättra."
    },
    {
     "typ": "text",
     "text": "En *karta* är en förenklad och förminskad bild av ett område, oftast sedd rakt uppifrån. De flesta kartor har fem delar som hjälper dig att läsa den:"
    },
    {
     "typ": "punkter",
     "punkter": [
      "*Titeln* berättar vad kartan visar.",
      "*Teckenförklaringen* berättar vad färger och symboler betyder.",
      "*Symbolen* är ett tecken som står för något i verkligheten.",
      "*Norrpilen* visar åt vilket håll norr är.",
      "*Skalan* berättar hur mycket kartan är förminskad."
     ]
    },
    {
     "typ": "text",
     "text": "En karta är också en källa. Fråga vem som har gjort den, när och varför. Att något saknas på kartan betyder inte att det saknas i verkligheten."
    },
    {
     "typ": "rubrik",
     "text": "Skalan gör att du kan mäta"
    },
    {
     "typ": "text",
     "text": "*Skala* är förhållandet mellan en sträcka på kartan och samma sträcka i verkligheten. I skala 1:10 000 är 1 centimeter på kartan 10 000 centimeter i verkligheten, alltså 100 meter. Ta alltid reda på vad 1 centimeter är först:"
    },
    {
     "typ": "punkter",
     "punkter": [
      "1:10 000: 1 centimeter är 100 meter.",
      "1:50 000: 1 centimeter är 500 meter.",
      "1:1 000 000: 1 centimeter är 10 kilometer."
     ]
    },
    {
     "typ": "text",
     "text": "Från kartan till verkligheten multiplicerar du. En väg som är 4 centimeter i skala 1:50 000 är 4 · 500 meter, alltså 2 kilometer. Från verkligheten till kartan dividerar du. Med ett *skalstreck* kan du mäta utan att räkna."
    },
    {
     "typ": "text",
     "text": "En karta i *stor skala*, som 1:10 000, visar ett litet område med många detaljer. En karta i *liten skala*, som 1:1 000 000, visar ett stort område med få detaljer. När ett större område ska få plats måste kartan förenklas. Det kallas *generalisering*."
    },
    {
     "typ": "rubrik",
     "text": "Det här brukar proven pröva"
    },
    {
     "typ": "text",
     "text": "Du får ofta en karta och några påståenden och ska avgöra vilka som stämmer. Läs därför titeln, teckenförklaringen och skalan innan du svarar. En del frågor handlar om vad kartan kan visa och inte kan visa. Svara utifrån kartan, inte utifrån det du tror."
    }
   ]
  },
  {
   "id": "olika-kartor",
   "titel": "Olika kartor svarar på olika frågor",
   "numrerad": true,
   "block": [
    {
     "typ": "rubrik",
     "text": "Referenskartor hjälper dig att hitta"
    },
    {
     "typ": "text",
     "text": "*Referenskartor* visar vad som finns på en plats. Fyra vanliga är:"
    },
    {
     "typ": "punkter",
     "punkter": [
      "*Vägkartan* visar vägar och orter och passar när du ska köra bil eller cykla.",
      "*Den topografiska kartan* visar natur, höjder, stigar och hus och passar när du ska vandra.",
      "*Orienteringskartan* visar stenar, branter och hur tät skogen är.",
      "*Sjökortet* visar djup, grund, farleder och fyrar."
     ]
    },
    {
     "typ": "rubrik",
     "text": "Höjdkurvor visar hur högt och hur brant det är"
    },
    {
     "typ": "text",
     "text": "En *höjdkurva* går genom platser som ligger lika högt över havet. *Ekvidistansen* är höjdskillnaden mellan två kurvor intill varandra. Korsar stigen tolv kurvor och ekvidistansen är 5 meter går den ungefär 60 meter uppåt. Ligger kurvorna tätt är det brant, och ligger de långt ifrån varandra är det flackt."
    },
    {
     "typ": "rubrik",
     "text": "Tematiska kartor visar ett ämne"
    },
    {
     "typ": "text",
     "text": "En *tematisk karta* visar ett bestämt ämne, till exempel klimat, befolkning, bergarter, industrier eller risker. Temat visas med färger, prickar, cirklar, linjer eller pilar. En väderkarta kan visa vädret en viss dag, medan en *klimatkarta* visar hur vädret brukar vara under lång tid."
    },
    {
     "typ": "text",
     "text": "Läs en tematisk karta i fyra steg: läs titeln, läs teckenförklaringen, beskriv mönstret och fråga sedan varför. Jämför gärna två kartor, men dra inte slutsatser för fort. I Kongo-Kinshasa regnar det mycket, men många saknar ändå rent dricksvatten. För det behövs också brunnar, ledningar och rening."
    },
    {
     "typ": "text",
     "text": "Kartan kan lura dig. Ett område kan ha samma färg överallt fast nästan alla bor i några få städer. Fråga vem som har gjort kartan, hur gamla siffrorna är och vad som inte syns."
    },
    {
     "typ": "rubrik",
     "text": "Det här brukar proven pröva"
    },
    {
     "typ": "text",
     "text": "Proven kan visa flera sorters kartor och fråga vilken som passar till vad. De kan också visa två kartor från olika år eller om olika ämnen. Då ska du först beskriva skillnaden eller mönstret och sedan förklara det. Använd gärna mer än en karta i din förklaring."
    }
   ]
  },
  {
   "id": "lage-och-tid",
   "titel": "Varje plats har ett läge och en tid",
   "numrerad": true,
   "block": [
    {
     "typ": "rubrik",
     "text": "Gradnätet ger platsen en adress"
    },
    {
     "typ": "text",
     "text": "Ett *relativt läge* beskriver en plats i förhållande till något annat, till exempel norr om sjön. Ett *absolut läge* pekar ut platsen med siffror. Då används *gradnätet*, ett rutnät av tänkta linjer runt jorden."
    },
    {
     "typ": "text",
     "text": "*Latituden*, breddgraden, visar hur långt norr eller söder om ekvatorn platsen ligger, från 0 till 90 grader. En breddgrad är ungefär 111 kilometer. *Longituden*, längdgraden, visar hur långt öster eller väster om *nollmeridianen* platsen ligger, från 0 till 180 grader. Nollmeridianen går genom Greenwich i London, och den har människor bestämt."
    },
    {
     "typ": "text",
     "text": "Tillsammans bildar de platsens *koordinater*. Latituden skrivs först. Västervik ligger på 57,76° N, 16,64° O. Mottagaren i en telefon använder signaler från minst fyra *GPS*-satelliter för att räkna ut var den är."
    },
    {
     "typ": "rubrik",
     "text": "Tidszonerna beror på att jorden snurrar"
    },
    {
     "typ": "text",
     "text": "Jorden snurrar 360 grader på 24 timmar, alltså 15 grader i timmen. Därför är en *tidszon* ungefär 15 längdgrader bred. Gränserna följer ändå ofta länderna, eftersom det är praktiskt att ha samma tid i ett land. Kina har bara en officiell tid, medan USA har flera."
    },
    {
     "typ": "text",
     "text": "Österut lägger du till timmar och västerut drar du ifrån. Tokyo ligger 8 timmar före Sverige på vintern. När klockan är 16.00 här är den midnatt där. New York ligger 6 timmar efter. När klockan är 16.00 här är den 10.00 där. Ibland måste du också byta dag. Vid *datumgränsen* i Stilla havet byter man datum."
    },
    {
     "typ": "rubrik",
     "text": "Det här brukar proven pröva"
    },
    {
     "typ": "text",
     "text": "Koordinater har varit med i flera prov. Du får en karta med gradnät och ska para ihop latitud och longitud med rätt plats. Börja vid ekvatorn och nollmeridianen och gå åt rätt håll. Det är lätt att blanda ihop norr med söder, öster med väster eller latitud med longitud."
    }
   ]
  },
  {
   "id": "kartor-och-val",
   "titel": "Världskartan och datorkartan bygger på val",
   "numrerad": true,
   "block": [
    {
     "typ": "rubrik",
     "text": "Den runda jorden blir aldrig rätt på ett platt papper"
    },
    {
     "typ": "text",
     "text": "En *kartprojektion* är ett sätt att föra över jordens runda yta till en platt karta. Något blir alltid fel: former, storlekar, avstånd eller riktningar. Man brukar tala om tre grupper:"
    },
    {
     "typ": "punkter",
     "punkter": [
      "*Cylinderprojektion:* bäst nära ekvatorn, vanlig till världskartor.",
      "*Konisk projektion:* bäst längs en breddgrad, passar till exempel Europa.",
      "*Planprojektion:* bäst runt en punkt, passar Arktis och Antarktis."
     ]
    },
    {
     "typ": "text",
     "text": "Mercators karta visar rätt kompassriktning men gör områden långt från ekvatorn för stora. Därför kan Grönland se nästan lika stort ut som Afrika, fast Afrika är ungefär 14 gånger större. En *ytriktig karta* visar rätt storlek jämfört med andra områden, men då förändras formerna. Ingen projektion är bäst till allt. Kartan kan också påverka din *världsbild*, till exempel genom vad som ligger i mitten."
    },
    {
     "typ": "rubrik",
     "text": "GIS lägger lager på lager"
    },
    {
     "typ": "text",
     "text": "En digital karta består av *lager*, och varje lager visar en sorts information. *GIS*, geografiska informationssystem, kopplar ihop kartan med fakta om platser. Sådan information kallas *geodata*."
    },
    {
     "typ": "text",
     "text": "I *samhällsplanering* kan en kommun använda GIS för att hitta platser som klarar flera krav på samma gång. En skola ska kanske ligga nära barnen och en busshållplats, men inte där det kan bli översvämning. I Kiruna används GIS för att se vilka hus som måste flyttas när gruvan påverkar marken. Datorn visar vad som är möjligt, men människor fattar besluten."
    },
    {
     "typ": "text",
     "text": "GIS har också risker. Uppgifter om var du är kan användas för övervakning. Och resultatet blir aldrig bättre än uppgifterna i systemet."
    },
    {
     "typ": "rubrik",
     "text": "Det här brukar proven pröva"
    },
    {
     "typ": "text",
     "text": "Du kan få flera kartor och en fråga om vilken plats som passar bäst eller är mest utsatt. Välj en plats och motivera med det som kartorna visar. Ett bra svar tar upp flera orsaker och visar hur de hänger ihop. Kartprojektioner och tidszoner är ovanligare i de nationella proven, men de kan komma på kapitelprovet."
    }
   ]
  },
  {
   "id": "sammanfattning",
   "titel": "Sammanfattning",
   "numrerad": false,
   "block": [
    {
     "typ": "rubrik",
     "text": "Det viktigaste"
    },
    {
     "typ": "punkter",
     "punkter": [
      "En karta är en förenklad bild. Läs titeln, teckenförklaringen och skalan först.",
      "Ta reda på vad 1 centimeter är i verkligheten. Tätt mellan höjdkurvorna betyder brant.",
      "Latituden räknas från ekvatorn och longituden från nollmeridianen. Latituden skrivs först.",
      "Ingen platt världskarta är helt rätt. Någon har alltid valt vad kartan visar."
     ]
    }
   ]
  }
 ]
});
