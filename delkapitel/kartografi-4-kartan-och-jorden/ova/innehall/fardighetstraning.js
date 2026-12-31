/* Färdighetsträning, ordagrant ur ../kallor/Ova-Kartografi-3-och-4-fardighetstraning-v2.md. Rättas direkt; facit ritas aldrig. Id:na är nycklar för elevernas svar – byt dem aldrig. */
Bok.niva('repetitionsbok', {
 "avsnitt": [
  {
   "id": "fardighet-1",
   "titel": "Läsa koordinater",
   "till": "vanster",
   "block": [
    {
     "typ": "text",
     "text": "Para ihop varje plats på kartan med rätt koordinater. De tjocka linjerna är ekvatorn och nollmeridianen. En koordinat blir över."
    },
    {
     "typ": "uppgift",
     "id": "geo-kart4-f1-bild",
     "slag": "bild",
     "bild": {
      "fil": "../../../img/kartografi/ovning-gradnat.webp",
      "bredd": 1448,
      "hojd": 830,
      "beskrivning": "Världskarta med gradnät, 30 grader mellan linjerna, utan väderstreck. Ekvatorn och nollmeridianen är tjockare. Fem platser är märkta: A i södra Nordamerika, B mitt i Afrika på ekvatorn, C i östra Australien, D i nordöstra Europa och E i Sydamerika.",
      "kalla": "Egen karta, kartdata från Natural Earth"
     }
    },
    {
     "typ": "sidbrytning"
    },
    {
     "typ": "uppgift",
     "id": "geo-kart4-f1",
     "slag": "matchning",
     "alternativ": [
      "0°, 30° O",
      "30° N, 90° O",
      "30° N, 90° V",
      "30° S, 60° V",
      "30° S, 150° O",
      "60° N, 30° O"
     ],
     "rader": [
      {
       "text": "Plats A",
       "svar": 2
      },
      {
       "text": "Plats B",
       "svar": 0
      },
      {
       "text": "Plats C",
       "svar": 4
      },
      {
       "text": "Plats D",
       "svar": 5
      },
      {
       "text": "Plats E",
       "svar": 3
      }
     ]
    }
   ]
  },
  {
   "id": "fardighet-2",
   "titel": "Räkna med tidszoner",
   "till": "vanster",
   "block": [
    {
     "typ": "text",
     "text": "Det är vinter. Tabellen visar hur mycket klockan skiljer från Sverige."
    },
    {
     "typ": "uppgift",
     "id": "geo-kart4-f2-tabell",
     "slag": "tabell",
     "rubriker": [
      "Stad",
      "Tid jämfört med Sverige"
     ],
     "rader": [
      [
       "Los Angeles",
       "9 timmar efter"
      ],
      [
       "Rio de Janeiro",
       "4 timmar efter"
      ],
      [
       "Peking",
       "7 timmar före"
      ]
     ]
    },
    {
     "typ": "uppgift",
     "id": "geo-kart4-f2",
     "slag": "flerval",
     "rader": [
      {
       "text": "Klockan är 15.00 i Sverige. Vad är den i Peking?",
       "alternativ": [
        "08.00",
        "18.00",
        "22.00",
        "23.00"
       ],
       "svar": 2
      },
      {
       "text": "Klockan är 15.00 i Sverige. Vad är den i Los Angeles?",
       "alternativ": [
        "00.00",
        "06.00",
        "09.00",
        "12.00"
       ],
       "svar": 1
      },
      {
       "text": "En match i Rio de Janeiro börjar 21.00 på lördagen. När börjar den enligt svensk tid?",
       "alternativ": [
        "01.00 på lördagen",
        "17.00 på lördagen",
        "19.00 på lördagen",
        "01.00 på söndagen"
       ],
       "svar": 3
      },
      {
       "text": "Ett flygplan lyfter från Stockholm 10.00 på måndagen. Resan till Peking tar 10 timmar. Vad är klockan i Peking när det landar?",
       "alternativ": [
        "13.00 på måndagen",
        "17.00 på måndagen",
        "20.00 på måndagen",
        "03.00 på tisdagen"
       ],
       "svar": 3
      }
     ]
    }
   ]
  }
 ]
});
