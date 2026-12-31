/* Färdighetsträning, ordagrant ur ../kallor/Ova-Kartografi-3-och-4-fardighetstraning-v2.md. Rättas direkt; facit ritas aldrig. Id:na är nycklar för elevernas svar – byt dem aldrig. */
Bok.niva('repetitionsbok', {
 "avsnitt": [
  {
   "id": "fardighet-1",
   "titel": "Räkna med skala",
   "block": [
    {
     "typ": "text",
     "text": "Ta först reda på vad 1 centimeter på kartan är i verkligheten."
    },
    {
     "typ": "uppgift",
     "id": "geo-kart3-f1",
     "slag": "flerval",
     "rader": [
      {
       "text": "Kartan har skalan 1:10 000. Vägen är 7 cm på kartan. Hur lång är den?",
       "alternativ": [
        "70 m",
        "350 m",
        "700 m",
        "7 km"
       ],
       "svar": 2
      },
      {
       "text": "Kartan har skalan 1:50 000. Stigen är 4 cm på kartan. Hur lång är den?",
       "alternativ": [
        "200 m",
        "500 m",
        "2 km",
        "20 km"
       ],
       "svar": 2
      },
      {
       "text": "Kartan har skalan 1:1 000 000. Det är 3,5 cm mellan två städer. Hur långt är det?",
       "alternativ": [
        "3,5 km",
        "35 km",
        "350 km",
        "3 500 km"
       ],
       "svar": 1
      },
      {
       "text": "Du ska vandra 4 km. Hur långt är det på en karta i skala 1:50 000?",
       "alternativ": [
        "2 cm",
        "4 cm",
        "8 cm",
        "20 cm"
       ],
       "svar": 2
      },
      {
       "text": "Vilken skala är störst?",
       "alternativ": [
        "1:10 000",
        "1:50 000",
        "1:1 000 000"
       ],
       "svar": 0
      }
     ]
    }
   ]
  },
  {
   "id": "fardighet-2",
   "titel": "Läsa höjdkurvor",
   "till": "vanster",
   "block": [
    {
     "typ": "text",
     "text": "Använd kartan. Siffrorna visar höjden i meter."
    },
    {
     "typ": "uppgift",
     "id": "geo-kart3-f2-bild",
     "slag": "bild",
     "bild": {
      "fil": "../../../img/kartografi/ovning-hojdkurvor.webp",
      "bredd": 1448,
      "hojd": 860,
      "beskrivning": "Höjdkurvor kring två höjder, med 5 meter mellan kurvorna. Den vänstra höjden är brant åt höger och långsträckt åt vänster. Dess översta kurva ligger på 45 meter, och därinnanför är toppen markerad. A ligger på kurvan 10 meter och B på 40 meter. På den högra höjden ligger C på kurvan 30 meter och D på 10 meter. En blå stig går från A till toppen, och en kortare röd stig går till toppen från andra sidan.",
      "kalla": "Egen karta. Höjderna är påhittade."
     }
    },
    {
     "typ": "sidbrytning"
    },
    {
     "typ": "uppgift",
     "id": "geo-kart3-f2",
     "slag": "flerval",
     "rader": [
      {
       "text": "Vilken plats ligger högst?",
       "alternativ": [
        "A",
        "B",
        "C",
        "D"
       ],
       "svar": 1
      },
      {
       "text": "Hur många meter högre ligger C än D?",
       "alternativ": [
        "5 m",
        "10 m",
        "20 m",
        "30 m"
       ],
       "svar": 2
      },
      {
       "text": "Hur hög är toppen?",
       "alternativ": [
        "Mellan 35 och 40 m",
        "Mellan 45 och 50 m",
        "Mellan 50 och 55 m"
       ],
       "svar": 1
      },
      {
       "text": "Båda stigarna börjar på 10 meters höjd och går till toppen. Vilken är brantast?",
       "alternativ": [
        "Den blå",
        "Den röda",
        "De är lika branta"
       ],
       "svar": 1
      }
     ]
    }
   ]
  }
 ]
});
