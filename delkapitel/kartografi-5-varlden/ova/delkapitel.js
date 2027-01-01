/* Öva-sidan för Världen, byggd som Kemibokens Öva-sidor: bara fristående böcker (nivaer: [], flikar: false),
 * korten överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-geografi/ova.css). */
// Begreppskorten: en egen sida med flipcards, först bland korten (js/bok-geografi/ova-lankkort.js)
// Namngeografi: efter Färdighetsträning, i hela fönstret så att kartan blir så stor som möjligt
window.OVA_LANKKORT = [{ titel: 'Begreppskort', href: '../ova.html' },
  { titel: 'Namngeografi', href: '../namngeografi/index.html', helt: true, efter: 'fardighetstraning-kartografi-5' }];
Bok.delkapitel({
  id: 'geografi-ova-kartografi-5',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../../index.html' },
           { text: 'Kartografi & vår värld', href: '../../kartografi/index.html' },
           { text: '5. Världen', href: '../index.html' }],
  titel: 'Öva',
  undertitel: 'Världen',
  overrad: 'Kartografi & vår värld · Öva',
  nivaer: [],
  flikar: false,
  // id:t är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'fardighetstraning-kartografi-5', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],
  hjalpmedel: {}
});
