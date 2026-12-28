/* pdf.js – PILOT (Joachim 2026-12-04, bara Samhälles motorkopia): "Ladda ned PDF" i läsboken.
 *
 * Bokmotorn (bok.js: pdfModell) lämnar avsnittet som en modell – texterna i läsordning, ur samma data som boken – och
 * den här filen sätter det som ett dokument med jsPDF (bokskal/pdf/jspdf.umd.min.js, MIT): linjärt, A4, utan bokens
 * uppslag och sidbrytningar, med ett riktigt textlager i läsordning (texten ritas i den ordning den läses, rad för
 * rad). Typsnitten (bokskal/pdf/typsnitt-pdf.js) bäddas in. Laddas först när eleven trycker på knappen.
 *
 * Modellen: {titel, overrad?, niva?, delar: [{rubrik?, nySida?, innehall: [post]}]}, där en post är
 *   {typ: 'h2' | 'h3' | 'h4', text}   avsnittets titel, påståenderubriken, en liten rubrik
 *   {typ: 'p', text}                  ett stycke; *ord* (och *böjd|grund*) står i fetstil, som i boken
 *   {typ: 'ul' | 'ol', punkter}       en punktlista, en numrerad lista
 *   {typ: 'ruta', rubrik?, text?, punkter?, fundera?}   en ruta (Kärnpunkter): rubriken, texten och punkterna; fundera
 *                                     (Geografibok) sist i rutan och kursivt, som i boken
 *   {typ: 'bild', src, bredd, hojd, beskrivning?, bildtext?}   en funktionell bild (src: en PNG/JPEG som data-URL);
 *                                     beskrivningen står som text under bilden, så att uppläsningen läser den
 * BokPdf.skapa(modell) → jsPDF-dokumentet (bok.js sparar det med filnamnet). */
(function () {
  'use strict';

  var A4_B = 595.28, A4_H = 841.89, VANSTER = 66, HOGER = 66, TOPP = 64, BOTTEN = 66, BREDD = A4_B - VANSTER - HOGER;
  var BLACK = [27, 42, 54], DAMPAD = [98, 86, 70], ACCENT = [30, 92, 122], MASSING = [154, 118, 32];
  var BROD = 11.5, RAD = 16.6;                       // brödtextens storlek och radavstånd (pt)
  // (Geografibok) ACCENT: geografins havsblå #1e5c7a i stället för Samhälles plommon. SNED: kursiv som i boken – EB Garamond
  // har ingen kursiv fil, så texten lutas (en fjärdedel, som webbläsarens konstgjorda kursiv)
  var SNED = 0.25;

  // Det som typsnitten inte har (en emoji i en rutas rubrik, ordskarvar) tas bort; resten står som i boken
  var BORT = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}️​-‍⁠]/gu;
  var ren = function (s) { return String(s == null ? '' : s).replace(BORT, '').replace(/\s+/g, ' ').trim(); };

  // Bokens markering → stycken av text: [{text, fet}]. *ord* och *böjd|grund* (fetstil), [text](#bok) (texten),
  // [[täljare|nämnare]] (täljare/nämnare), <sub>/<sup> (tecknen), F_N (FN)
  function delar(s) {
    s = ren(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '$1/$2').replace(/\[([^\][]+)\]\(#[^)]*\)/g, '$1')
      .replace(/<\/?(sub|sup)>/g, '').replace(/(\p{L})_([\p{L}\p{N}]+)/gu, '$1$2');
    var ut = [], re = /\*([^*|]+)(?:\|[^*]+)?\*/g, m, i = 0;
    while ((m = re.exec(s))) {
      if (m.index > i) ut.push({ text: s.slice(i, m.index), fet: false });
      ut.push({ text: m[1], fet: true });
      i = re.lastIndex;
    }
    if (i < s.length) ut.push({ text: s.slice(i), fet: false });
    return ut;
  }

  function skapa(modell) {
    var T = window.BokPdfTypsnitt, doc = new window.jspdf.jsPDF({ unit: 'pt', format: 'a4', compress: true });
    doc.addFileToVFS('EBGaramond-Regular.ttf', T.normal); doc.addFont('EBGaramond-Regular.ttf', 'EBGaramond', 'normal');
    doc.addFileToVFS('EBGaramond-Bold.ttf', T.fet); doc.addFont('EBGaramond-Bold.ttf', 'EBGaramond', 'bold');
    doc.addFileToVFS('MarcellusSC-Regular.ttf', T.rubrik); doc.addFont('MarcellusSC-Regular.ttf', 'MarcellusSC', 'normal');
    doc.setProperties({ title: modell.titel, subject: [modell.overrad, modell.niva].filter(Boolean).join(' · '), creator: 'Alphaskolan' });
    if (doc.setLanguage) doc.setLanguage('sv');
    if (doc.viewerPreferences) doc.viewerPreferences({ DisplayDocTitle: true });

    var y = TOPP, forsta = true;
    function nySida() { doc.addPage(); y = TOPP; }
    function plats(h) { if (y + h > A4_H - BOTTEN) nySida(); }
    function stil(typsnitt, vikt, storlek, farg) { doc.setFont(typsnitt, vikt); doc.setFontSize(storlek); doc.setTextColor.apply(doc, farg); }

    // Rader med blandad stil (normal och fet), vänsterställda: ordet mäts i sin stil, och raden ritas som ett stycke per
    // stil i följd – i läsordning, med mellanslagen kvar i textlagret
    function brytRader(bitar, storlek, bredd) {
      var ord = [];
      bitar.forEach(function (b) {
        b.text.split(/( +)/).forEach(function (w, k) {
          if (!w) return;
          if (/^ +$/.test(w)) { if (ord.length) ord[ord.length - 1].mellan = true; return; }
          // ett ord som fortsätter i nästa bit utan mellanslag (fetstilen följs av ett skiljetecken) hålls ihop
          if (k === 0 && ord.length && !ord[ord.length - 1].mellan) ord[ord.length - 1].delar.push({ text: w, fet: b.fet });
          else ord.push({ delar: [{ text: w, fet: b.fet }], mellan: false });
        });
      });
      function matt(text, fet) { doc.setFont('EBGaramond', fet ? 'bold' : 'normal'); doc.setFontSize(storlek); return doc.getTextWidth(text); }
      var mellanrum = matt(' ', false), rader = [], rad = [], x = 0;
      ord.forEach(function (o) {
        var w = o.delar.reduce(function (s, d) { return s + matt(d.text, d.fet); }, 0);
        if (rad.length && x + w > bredd) { rader.push(rad); rad = []; x = 0; }
        rad.push(o); x += w + mellanrum;
      });
      if (rad.length) rader.push(rad);
      return rader.map(function (r) {                // raden som stycken i följd: [{text, fet}]
        var st = [];
        r.forEach(function (o, i) {
          o.delar.forEach(function (d, j) {
            var text = d.text + (j === o.delar.length - 1 && i < r.length - 1 ? ' ' : '');
            if (st.length && st[st.length - 1].fet === d.fet) st[st.length - 1].text += text; else st.push({ text: text, fet: d.fet });
          });
        });
        return st;
      });
    }
    function ritaRad(st, x0, storlek, bas, kursiv) {
      var x = x0;
      st.forEach(function (d) {
        stil('EBGaramond', d.fet ? 'bold' : 'normal', storlek, d.fet ? ACCENT : BLACK);
        // kursiv: lutningen runt baslinjen (jsPDF lägger x och sidans y-vändning till matrisen, därav förskjutningen)
        if (kursiv) doc.text(d.text, x, bas, { angle: new doc.Matrix(1, 0, SNED, 1, -SNED * (A4_H - bas), 0) });
        else doc.text(d.text, x, bas);
        x += doc.getTextWidth(d.text);
      });
    }
    // Ett stycke: raderna, sidbrytning mellan två rader där det behövs (ett dokument, inte bokens sidor)
    function stycke(text, opt) {
      opt = opt || {};
      var storlek = opt.storlek || BROD, rad = opt.rad || RAD, x = VANSTER + (opt.indrag || 0);
      var rader = brytRader(delar(text), storlek, BREDD - (opt.indrag || 0));
      // en rad är radavståndet högt, med baslinjen tre fjärdedelar ned
      rader.forEach(function (r, i) {
        plats(rad);
        var bas = y + rad * 0.76;
        if (i === 0 && opt.markor) { stil('EBGaramond', 'normal', storlek, BLACK); doc.text(opt.markor, VANSTER + (opt.markorX || 0), bas); }
        ritaRad(r, x, storlek, bas, opt.kursiv);
        y += rad;
      });
      y += opt.efter == null ? 7 : opt.efter;
    }
    // En rubrik: aldrig sist på en sida (plats för rubriken och två rader text efter den)
    function rubrik(text, typsnitt, vikt, storlek, farg, fore, efter) {
      var rader = doc.setFont(typsnitt, vikt).setFontSize(storlek).splitTextToSize(ren(text), BREDD);
      var h = rader.length * storlek * 1.25;
      if (!forsta) y += fore;
      plats(h + 2 * RAD);
      rader.forEach(function (r) { y += storlek * 1.2; stil(typsnitt, vikt, storlek, farg); doc.text(r, VANSTER, y); y += storlek * 0.05; });
      y += efter;
      forsta = false;
    }
    function lista(punkter, numrerad) {
      punkter.forEach(function (p, i) {
        stycke(p, { indrag: 22, markor: numrerad ? (i + 1) + '.' : '•', markorX: numrerad ? 2 : 8, efter: 3 });
      });
      y += 4;
    }

    // Titeln: överraden, titeln och nivån
    if (modell.overrad) { y += 10; stil('MarcellusSC', 'normal', 10, MASSING); doc.text(ren(modell.overrad), VANSTER, y); y += 8; }
    y += 30; stil('MarcellusSC', 'normal', 27, BLACK);
    doc.splitTextToSize(ren(modell.titel), BREDD).forEach(function (r, i) { if (i) y += 32; doc.text(r, VANSTER, y); });
    if (modell.niva) { y += 22; stil('EBGaramond', 'normal', 12.5, DAMPAD); doc.text(ren(modell.niva), VANSTER, y); }
    y += 14; doc.setDrawColor.apply(doc, MASSING); doc.setLineWidth(0.8); doc.line(VANSTER, y, A4_B - HOGER, y); y += 10;
    forsta = false;

    modell.delar.forEach(function (del, k) {
      if (del.nySida && k > 0) { nySida(); forsta = true; }
      if (del.rubrik) rubrik(del.rubrik, 'MarcellusSC', 'normal', 19, BLACK, 18, 6);
      del.innehall.forEach(function (p) {
        if (p.typ === 'h2') rubrik(p.text, 'MarcellusSC', 'normal', 16, BLACK, 16, 6);
        else if (p.typ === 'h3') rubrik(p.text, 'EBGaramond', 'bold', 13.5, BLACK, 10, 5);
        else if (p.typ === 'h4') rubrik(p.text, 'EBGaramond', 'bold', 12, BLACK, 6, 4);
        else if (p.typ === 'p') stycke(p.text);
        else if (p.typ === 'ul' || p.typ === 'ol') lista(p.punkter, p.typ === 'ol');
        else if (p.typ === 'ruta') {
          if (p.rubrik) rubrik(p.rubrik, 'EBGaramond', 'bold', 12.5, ACCENT, 10, 4);
          if (p.text) stycke(p.text);
          if (p.punkter && p.punkter.length) lista(p.punkter, false);
          if (p.fundera) stycke(p.fundera, { kursiv: true });   // (Geografibok) sist i rutan, kursivt
        } else if (p.typ === 'bild' && p.src) {
          var b = Math.min(BREDD, p.bredd || BREDD), h = b * ((p.hojd || 1) / (p.bredd || 1));
          if (h > A4_H * 0.45) { h = A4_H * 0.45; b = h * ((p.bredd || 1) / (p.hojd || 1)); }
          plats(h + 8);
          y += 6;
          doc.addImage(p.src, /^data:image\/jpe?g/.test(p.src) ? 'JPEG' : 'PNG', VANSTER, y, b, h, undefined, 'FAST');
          y += h + 2;
          if (p.bildtext) stycke(p.bildtext, { storlek: 10.5, rad: 14.5, efter: 2 });
          if (p.beskrivning) stycke(p.beskrivning, { storlek: 10.5, rad: 14.5, efter: 8 });
        }
      });
    });
    return doc;
  }

  window.BokPdf = { skapa: skapa, delar: delar };
})();
