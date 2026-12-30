/* Öva-sidan för Så arbetar geografen, byggd som Kemibokens Öva-sidor: bara fristående böcker (nivaer: [], flikar: false),
 * korten överst. Fliken Öva på delkapitlets sida visar sidan inbäddad (?embed=1, js/bok-geografi/ova.css). */
// Begreppskorten: en egen sida med flipcards, först bland korten (js/bok-geografi/ova-lankkort.js)
window.OVA_LANKKORT = [{ titel: 'Begreppskort', href: '../ova.html' }];
Bok.delkapitel({
  id: 'geografi-ova-kartografi-2',   // nyckeln för det eleven sparat – byt det aldrig
  amne: 'Geografi',
  smulor: [{ text: 'Geografi', href: '../../../index.html' },
           { text: 'Kartografi & vår värld', href: '../../kartografi/index.html' },
           { text: '2. Så arbetar geografen', href: '../index.html' }],
  titel: 'Öva',
  undertitel: 'Så arbetar geografen',
  overrad: 'Kartografi & vår värld · Öva',
  nivaer: [],
  flikar: false,
  // id:t är nyckeln för det eleven sparat – byt det aldrig. Adressen: index.html#repetition-<id>
  repetitionsbocker: [
    { id: 'fardighetstraning-kartografi-2', titel: 'Färdighetsträning', fil: 'innehall/fardighetstraning.js' }
  ],
  hjalpmedel: {}
});
