# Komponenter — HTML-strukturer för innehållsproducenter

> Kanonisk dokumentation av återanvändbara HTML-komponenter och 
> avsnittsmallar i Alphaskolans lärplattform. Bilaga till 
> `LEVERANSGUIDE-INNEHALL.md`.
>
> Innehållssessioner ser inte CSS — bara HTML. För att producera 
> fungerande markup måste de exakta klassnamnen vara dokumenterade.

**Senast uppdaterad:** 2026-07-03 (v1.6)
**Version:** 1.6 (Geografi)
**DELAD-BAS:** v1.4 — måste matcha över alla ämnen
**Källa för alla mallar:** Geografibokens Geologi-kapitel + Historiabokens 
producerade scaffold (verifierad mot CSS + JS + live-rendering)

---

## Regel 0 — inga beslut utan Joachims godkännande

Reglerna i det här repot är kontraktet. Varje chatt och varje Code-pass som rör boken läser dem **FÖRST** och bygger på det som redan står här.

- Finns en konvention: följ den exakt och bygg på **funktionen** där den bor — kopiera aldrig in en parallell variant.
- Saknas en regel för det som behövs: **stanna, lägg fram alternativ, fråga Joachim.** Gissa aldrig, "kör inte bara på".
- Inget nytt designval, ny komponent eller ny regel införs utan Joachims godkännande. En ny plattformsobservation skrivs i [`PLATTFORMS-ANDRINGAR.md`](../PLATTFORMS-ANDRINGAR.md) tills den är beslutad.

**Vad vaktar den:** — (ingen grind; bärs av att den står först och att varje pass läser den.)

---

## Kontroller och grind (Joachim 2026-12-27)

Gäller allt som byggs i plattformen: alla böcker (kemi, matematik, fysik, historia, geografi, samhällskunskap, svenska, idrott), poddar, musikvideor och verktyg. Syftet är att kontrollerna ska hitta fel utan att ta tiden från bygget.

1. **Vid varje ändring körs bara det som ändrats.** Kör grinden för den del som ändrats, till exempel ett tema, ett delkapitel eller en podd (`--bara=…`), inte för hela boken.
2. **Bara layoutkontrollerna vid ändringar.** Det som kontrolleras är sidor som spricker, avklippt text, tunna sidor och JS-fel. Tidsmätningen (brytningstid) körs inte.
3. **Ändringar som inte påverkar layouten** kräver ingen grind. Det gäller till exempel text i en AI-prompt, vilken skrivmodell en uppgift visar och metadata. En skärmbild av den ändrade sidan räcker.
4. **Hela grinden** (alla delar, med tidsmätning) körs bara
   - när Joachim ber om det,
   - före en push som ändrar delade filer (bokskal, motorer, gemensam CSS, komponenter) eller flera böcker samtidigt,
   - och annars en gång i veckan.
5. **Godtagna avvikelser skrivs in i grinden.** När Joachim har godtagit en avvikelse, till exempel en tunn sida, skrivs den in i grindens undantagslista med datum och beslut. Då ger den inte rött igen och behöver inte frågas om.
6. **Mätbrus:** om tidsmätningen går över gränsen i en enda storlek, och det är olika storlekar mellan körningarna, räknas det som mätbrus och stoppar inte en push.

---



## Regel: Öva och Plugg till prov (Joachim 2026-12-29–30, gäller alla ämnen i plattformen)

**Öva i varje delkapitel** har alltid samma delar:
- Begreppskort (flipcards).
- Färdighetsträning: högst fem uppgifter, en grunduppgift per viktig färdighet. Alla delkapitel har färdighetsträning, också de som har ett verktyg.
- Interaktiva verktyg och modeller där de finns, till exempel Atombyggaren i kemi och namngeografin i geografi. Ett verktyg får ett eget kort efter Färdighetsträning.
Öva har inga bokfrågor och inga NP-liknande frågor. De ligger i Plugg till prov eller i frågebanken.

**Plugg till prov** står sist på kapitelsidan, med en stjärna i stället för nummer och en rad som beskriver innehållet. Sidan har pluggböcker där några delkapitel slås ihop, i ordning I, II, III. En pluggbok heter det den handlar om, utan nummer i namnet.

**En pluggbok** byggs som en temasida i samhällskunskapens Inför slutprovet, med korten:
- Läsa: en sammanfattning av delkapitlen.
- Podd: senare. Kortet är dimmat tills podden finns.
- Uppgifter: cirka 15 NP-liknande frågor. Det är huvudboken.
- Färdighetsträning: en egen bok med resten av delkapitlens färdighetsuppgifter, som extra träning. Den får vara längre.
Under korten står beskrivning, centralt innehåll och kärnbegrepp. Pluggboken har inga NP-originaluppgifter.

**Repetition:** senare kapitel får en sista pluggbok utan siffra med de tidigare kapitlens sammanfattningar och cirka 15 NP-liknande frågor ur frågebanken. Eleven stannar i sitt kapitel: den tidigare sammanfattningen öppnas inne i repetitionsboken, och Stäng leder tillbaka till repetitionsboken, aldrig till det tidigare kapitlet. Varje text finns bara i en fil.

**Plugg inför slutprov** (åk 9) har NP-originaluppgifter och egna NP-liknande frågor, som inte är desamma som pluggböckernas.

**Frågebanken** (frågor som inte kom med i urvalen) är lärarens och ligger inte i boken eller i repot.

---

## Sektions-typ: DELAD vs ÄMNESEGET

Dokumentet innehåller både **delad plattform** (identisk över alla ämnen — gör att eleven känner igen *plattformen*) och **ämneseget** (får skilja sig per ämne — gör att eleven känner igen *ämnet*). Geografi = **blå hero-banner** (samma banner-struktur som Historia, egen signaturfärg).

- 🔗 **DELAD** — synka över alla ämnen. Ändrar du här: ändra i ALLA ämnens KOMPONENTER samtidigt **och höj DELAD-BAS-versionen**.
- 🎨 **ÄMNESEGET** — får skilja sig per ämne (header-region, färgidentitet, boklokala listor). Ändra fritt.

**DELAD-BAS: v1.4** — höj (i alla ämnen samtidigt) närhelst en 🔗-sektion ändras. Visar två ämnen olika DELAD-BAS har den gemensamma grunden glidit isär. Bok-versionen får skilja sig mellan ämnen; DELAD-BAS får det inte.

### Sektionskarta

| Sektion | Typ |
|---|---|
| Princip / Dokumentationsprincip | 🔗 DELAD |
| DEL 1 — Scaffold: hero-banner (struktur) | 🔗 DELAD |
| DEL 1 — Scaffold: signaturfärg (blå) | 🎨 ÄMNESEGET |
| DEL 1 — Scaffold: flikrad och nedåt | 🔗 DELAD |
| DEL 2 — Brödtext-principer per nivå | 🔗 DELAD |
| DEL 3 — Bildstöd-mönstret per nivå | 🔗 DELAD |
| DEL 3B — Kartor och modeller i geografin | 🎨 ÄMNESEGET |
| DEL 4.1–4.4 — fordj-kort, brodtext-bild, karnpunkter, bildguide | 🔗 DELAD |
| DEL 4.5 — hero-banner | 🔗 struktur / 🎨 färg |
| DEL 5 — Ej dokumenterade (boklokal lista) | 🎨 ÄMNESEGET |
| DEL 6 — Process | 🔗 DELAD |
| DEL 6 — Verifieringsregler (V1–V14, A1) | 🔗 DELAD |
| DEL 7 — Föreläsning | 🔗 DELAD |
| Bilagor / Revisionshistorik | 🎨 boklokal |

---

## Princip
**🔗 DELAD**


Plattformskomponenter har **exakta klassnamn och struktur** som CSS:n kräver. Innehållsproducenten:

- Kopierar mallen rakt av
- Byter bara innehållet (text, länkar, ikoner)
- Ändrar INTE klassnamn, element-typer eller nesting-struktur

Vid tveksamhet — kolla Geografi-referensimplementationen.

### Dokumentationsprincip

Komponentstrukturer dokumenteras enligt **vad CSS:n faktiskt stilsätter och JS:n läser**, inte enligt vad som råkar finnas i HTML-källkod. CSS + JS är det som avgör vad eleven ser. HTML-källkod kan ha legacy-element eller interna motsägelser.

Verifieringskrav: HTML + CSS + renderad sida måste stämma innan dokumentation skrivs.

---

## DEL 1 — Avsnitts-scaffold (kanonisk)
**🔀 BLANDAD** — header-regionen överst är 🎨 ämneseget; allt från flikraden och nedåt är 🔗 delat.

> ⚠️ **OBS (v1.6):** Geografi använder den **blå hero-bannern** (DOM-verifierad — se DEL 4.5), **inte** den ljusa papper-headern som scaffold-koden nedan fortfarande visar. Scaffold-koden nedanför är alltså inaktuell i två avseenden: (1) header-regionen ska vara hero-bannern, (2) Geografis relativa sökvägar är **`../../`** (2 nivåer), inte `../../../../`. Header + sökvägar + script-lista är nu låsta i DEL 4.5; resten av scaffold-koden (flikrad och nedåt) är strukturellt korrekt men har fel sökvägsdjup. **Flagga:** Geografi använder `<main class="sida">`, Historia `<div class="sida">` — möjlig inkonsekvens att harmonisera.


> Detta är **facit för flik-/underdels-/nivå-strukturen** på en avsnittssida.
> Klipp och fyll i. Verifierad mot `css/geografi.css` + `js/avsnitt.js`.

### Placering

En avsnittssida ligger i:
```
kapitel/{kapitel}/delkapitel/{delkapitel}/avsnitt-{n}-{slug}.html
```

CSS/JS-länkar pekar **fyra nivåer upp** (`../../../../`). Data-filer pekar **två nivåer upp** (`../../`).

### Aktiv-markering — källan till alla tidigare buggar

- **KNAPPAR** markeras aktiva med klassen `aktiv`
- **INNEHÅLL** (paneler, underdel-text, nivå-artiklar) markeras aktivt genom **frånvaro** av `dold`
- `js/avsnitt.js` togglar `dold` på innehåll och `aktiv` på knappar

### Fem fällor — gör ALDRIG så här

1. **`data-niva` måste vara `"enkel"`/`"standard"`/`"fordjupning"`** — aldrig `"1"`/`"2"`/`"3"`. `avsnitt.js` startar på `'standard'`; fel värde → ingen text syns.

2. **EN delad `.niva-valjare`** i Läs-panelen, EFTER `.underdel-valjare` och UTANFÖR alla `.underdel-text` — aldrig en väljare per underdel.

3. **`data-niva-nyckel` sitter på `.niva-valjare`** — aldrig på `<body>`.

4. **Underdels-sektioner har klass `underdel-text`** — aldrig bara `underdel`. Bare `.underdel` blir scope-rot i `avsnitt.js` och bryter flik/nivå-logiken.

5. **Tom `.forelasningar-lista`-container är rätt.** Skriv ALDRIG statisk HTML för föreläsningskort inuti — `js/forelasningar.js` tömmer containern vid laddning och fyller på från JSON. Vill du ha föreläsningar — lägg till objekt i `data/forelasningar.json` med matchande `avsnitt_id`. Se DEL 7.

### Ankarpunkter

Underdels-sektioner behöver **ingen `id`**. `avsnitt.js` läser `location.hash` (`#a`/`#b`/`#c`) och aktiverar via `data-underdel`. Djupdykningars tillbaka-länk pekar på `avsnitt-...html#a/#b/#c` (rätt underdel).

### Komplett scaffold-mall

```html
<!DOCTYPE html>
<html lang="sv">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{Avsnittstitel}} – {{Delkapiteltitel}} – {{Ämne}}</title>
  <link rel="stylesheet" href="../../../../css/geografi.css">
  <link rel="stylesheet" href="../../../../css/{{bok}}.css">
  <link rel="stylesheet" href="../../../../css/flipcards.css">
</head>
<body>
  <div class="sida">

    <!-- ===== BRÖDSMULOR ===== -->
    <nav class="brodsmulor">
      <a href="../../../../index.html">{{Ämne}}</a>
      <span class="skiljare">›</span>
      <a href="../../index.html">{{Kapitel}}</a>
      <span class="skiljare">›</span>
      <a href="index.html">{{Delkapitel}}</a>
      <span class="skiljare">›</span>
      <span class="aktuell">{{Avsnittstitel}}</span>
    </nav>

    <!-- Accent-list (bok-identitet) -->
    <div aria-hidden="true" style="height:6px;max-width:120px;margin:0 auto 2rem;border-radius:3px;background:linear-gradient(90deg,var(--accent),var(--accent-2));"></div>

    <header class="avsnitt-header">
      <span class="avsnitt-label">Avsnitt {{n}}</span>
      <h1>{{Avsnittstitel}}</h1>
      <p class="subtitel">— {{kort underrubrik}} —</p>
    </header>

    <!-- ===== FLIKRAD ===== -->
    <div class="flikar-rad" role="tablist">
      <button type="button" class="flik" data-flik="forelasning" role="tab">Föreläsning</button>
      <button type="button" class="flik aktiv" data-flik="las" role="tab">Läs</button>
      <button type="button" class="flik" data-flik="ova" role="tab">Öva</button>
      <button type="button" class="flik" data-flik="elevboken" role="tab">Elevboken</button>
    </div>

    <!-- ===== FÖRELÄSNING — tom mount, JS fyller på från data/forelasningar.json.
         Flikknappen sätts disabled av JS om inga föreläsningar finns för avsnittet.
         Se DEL 7. ===== -->
    <section class="flik-innehall dold" data-flik="forelasning" role="tabpanel">
      <div class="forelasningar-lista"></div>
    </section>

    <!-- ===== LÄS (aktiv panel = utan dold) ===== -->
    <section class="flik-innehall" data-flik="las" role="tabpanel">

      <!-- Underdelsväljare (2-4 underdelar) -->
      <div class="underdel-valjare" role="tablist" aria-label="Textval">
        <button type="button" class="underdel-knapp aktiv" data-underdel="a" role="tab">
          <span class="underdel-bokstav">A</span>
          <span class="underdel-titel">{{Underdel A-titel}}</span>
        </button>
        <button type="button" class="underdel-knapp" data-underdel="b" role="tab">
          <span class="underdel-bokstav">B</span>
          <span class="underdel-titel">{{Underdel B-titel}}</span>
        </button>
      </div>

      <!-- EN delad nivåväljare — EFTER underdel-valjare, UTANFÖR underdel-text -->
      <div class="niva-valjare" role="group" aria-label="Textnivå" 
           data-niva-nyckel="{{prefix}}-niva-{{kapitel}}-{{slug}}">
        <button type="button" class="niva-knapp" data-niva="enkel">📗 Enkel</button>
        <button type="button" class="niva-knapp aktiv" data-niva="standard">📘 Standard</button>
        <button type="button" class="niva-knapp" data-niva="fordjupning">📕 Fördjupning</button>
      </div>

      <!-- UNDERDEL A (aktiv = utan dold) -->
      <div class="underdel-text" data-underdel="a">

        <!-- 📗 ENKEL — se DEL 2 för brödtext-principer -->
        <div class="niva-innehall brodtext dold" data-niva="enkel">

          <div class="karnpunkter">
            <h3>🎯 Kärnpunkter</h3>
            <ul><li>{{kärnpunkt}}</li><li>{{kärnpunkt}}</li></ul>
          </div>

          <div class="bildguide">
            <h3>👁 Titta efter</h3>
            <ul><li>{{vad eleven ska leta efter}}</li></ul>
          </div>
          <figure class="brodtext-bild enkel">
            <img src="img/{{bild}}.webp" alt="{{rik alt-text}}">
            <figcaption>{{kort, orienterande bildtext}}</figcaption>
          </figure>

          <p>{{enkel brödtext i LÖPANDE PROSA, ~50 ord}}</p>
          <p>{{ev. fler stycken — fortfarande prosa, inte punkter}}</p>
        </div>

        <!-- 📘 STANDARD (default synlig = utan dold) -->
        <div class="niva-innehall brodtext" data-niva="standard">
          <p class="inledning">{{inledning}}</p>
          <h2>{{rubrik}}</h2>
          <p>{{standard brödtext, ~75 ord}}</p>
          <figure class="brodtext-bild standard">
            <img src="img/{{bild}}.webp" alt="{{rik alt-text — IDENTISK med Enkel}}">
            <figcaption>{{längre/analytisk bildtext}}</figcaption>
          </figure>
        </div>

        <!-- 📕 FÖRDJUPNING (ingen bild på denna nivå) -->
        <div class="niva-innehall brodtext dold" data-niva="fordjupning">
          <h2>{{rubrik}}</h2>
          <p>{{fördjupningstext, ~130 ord med historiografi}}</p>
        </div>

      </div>

      <!-- UNDERDEL B (dold tills vald) -->
      <div class="underdel-text dold" data-underdel="b">
        <div class="niva-innehall brodtext dold" data-niva="enkel"><p>{{…}}</p></div>
        <div class="niva-innehall brodtext" data-niva="standard"><p>{{…}}</p></div>
        <div class="niva-innehall brodtext dold" data-niva="fordjupning"><p>{{…}}</p></div>
      </div>

      <!-- DJUPDYKNINGAR -->
      <section class="djupdykningar">
        <span class="sektion-label">Vill du veta mer?</span>
        <div class="fordj-kort-grid">
          <a class="fordj-kort" href="djupdykning-{{slug}}.html">
            <span class="fordj-kort-ikon" aria-hidden="true">{{emoji}}</span>
            <span class="fordj-kort-text">
              <span class="fordj-kort-titel">{{Djupdykningstitel}}</span>
              <span class="fordj-kort-sammanfattning">{{1-2 meningar.}}</span>
            </span>
          </a>
        </div>
      </section>

    </section>

    <!-- ===== ÖVA ===== -->
    <section class="flik-innehall dold" data-flik="ova" role="tabpanel">
      <div class="flipcards-mount"
           data-fil="../../data/flipcards/avsnitt-{{N}}-{{slug}}.json"
           data-avsnitt="a{{N}}_{{slug}}">
        <p class="flipcards-laddar">Laddar övningskort…</p>
      </div>
    </section>

    <!-- ===== ELEVBOKEN ===== -->
    <section class="flik-innehall dold" data-flik="elevboken" role="tabpanel">
      <div class="elevbok-fragor">
        <p class="laddar-fragor">Laddar frågor ...</p>
      </div>
    </section>

  </div>

  <!-- AVSNITT_ID-block FÖRE de externa skripten -->
  <script>
    const AVSNITT_ID = 'a{{N}}_{{slug}}';
    const KAPITEL_ID = '{{kapitel}}';
    const DELKAPITEL_ID = '{{delkapitel}}';
  </script>
  <script src="../../../../js/elevbok.js"></script>
  <script src="../../../../js/avsnitt.js"></script>
  <script src="../../../../js/bildmodal.js" defer></script>
  <script src="../../../../js/egna-fragor.js" defer></script>
  <script src="../../../../js/avsnitt-elevbok.js" defer></script>
  <script src="../../../../js/textbyggar-stodlarare.js" defer></script>
  <script src="../../../../js/flipcards.js" defer></script>
  <script src="../../../../js/forelasningar.js" defer></script>
</body>
</html>
```

---

## DEL 2 — Brödtext-principer per nivå
**🔗 DELAD**


> Pedagogiska regler för hur brödtext skrivs på de tre nivåerna. 
> Tillkom efter Joachims observation att Enkel-nivån blev för svårläst 
> när den producerades med många punktlistor.

### 📗 Enkel

**Brödtext = LÖPANDE PROSA**. Hela meningar i stycken, skriven som i de senare Medeltids-avsnitten.

**Använd INTE punktlistor för själva brödtexten.** Mycket punktform (som i de första avsnitten) blir en tröskel eleven måste ta sig över — inte en hjälp.

**Punktlistor hör bara hemma i:**
- `.karnpunkter` (kärnpunkter-blocket)
- `.bildguide` (advance organizer)

Aldrig i brödtexten själv.

**Volym:** ~250-400 ord prosa per underdel
**Ton:** Vardagsspråk, tydlig kausalitet, undviker myter och nyans

### 📘 Standard (default)

Standardförklaring med flerdimensionalitet. Också prosa, men med större vokabulär och fler analytiska kopplingar än Enkel.

**Volym:** ~500-700 ord per underdel
**Ton:** Pedagogisk men inte förenklad

### 📕 Fördjupning

Historiografi, kontroverser, "frågor som inte har enkla svar".

**Volym:** ~800-1100 ord per underdel
**Ton:** Akademisk men begriplig för åk 9

---

## DEL 3 — Bildstöd-mönstret per nivå
**🔗 DELAD**


> Hur bilder hanteras över de tre textnivåerna. Tillkom efter Joachims 
> påminnelse att Enkel-nivån behöver bildstöd och bildguide.

### 📗 Enkel

- **Bild:** SAMMA bild som Standard-nivån (identisk `src` + identisk `alt`-text)
- **Föregås av:** `<div class="bildguide">` med "👁 Titta efter"-rubrik och 2-5 specifika observationspunkter
- **Bildtext:** Kort och orienterande
- **Layout:** `<figure class="brodtext-bild enkel">`

### 📘 Standard

- **Bild:** SAMMA bild som Enkel (identisk `src` + identisk `alt`-text)
- **Föregås av:** ingen bildguide (eleven förväntas tolka själv)
- **Bildtext:** Längre och analytisk
- **Layout:** `<figure class="brodtext-bild standard">`

### 📕 Fördjupning

- **Bild:** Ingen bild på denna nivå
- **Anledning:** Fördjupning är text-driven analys; bild skulle förenkla något som ska vara komplex

### Princip — Varför samma bild

Eleven känner igen bilden från Enkel när hen byter till Standard. Det skapar **kontinuitet** mellan nivåerna och visar att djupare läsning är samma värld, bara mer detaljerad. `alt`-texten måste vara identisk för att skärmläsare ska behandla dem som samma resurs.

---

## DEL 3B — Kartor och modeller i geografin
**🎨 ÄMNESEGET** — gäller bara Geografiboken och går före DEL 3 när de säger olika.

### 📕 Fördjupning får ha bilder

Beslutat av Joachim 2026-12-28.

- **Bild:** Kartor och modeller får finnas när de visar något som texten förklarar, till exempel ett mönster eller ett samband
- **Egen bild:** Fördjupning har egna bilder, inte samma som Enkel och Standard
- **Föregås av:** ingen bildguide
- **Bildtext:** Analytisk, och säger vad som är förenklat
- **Layout:** `<figure class="brodtext-bild fordjupning">`

### Så ritas kartor och modeller

Beslutat av Joachim 2026-12-28. Gäller alla nivåer.

- **Överdriv gärna.** Eleven ska utveckla sin mentala karta och förstå mönster med hjälp av modeller. Få saker, starka färger och tydliga mönster.
- **Namnen står på eller vid det de hör till, innanför kartans ram.** Namn utanför kartan missas.
- **Vattnet har en och samma färg.** Undantag: en karta där sjöar och älvar är det eleven ska lära sig.
- **Ungefärliga gränser är streckade.**
- **Sverige är markerat** när kartan visar ett större område.

---

## DEL 4 — HTML-komponenter
**🔗 DELAD** — alla komponenter här (4.1–4.4) är delade. (Historia har dessutom en 4.5 hero-banner som är ämnesegen; Geografi har ingen.)


### 4.1 fordj-kort (djupdykningskort)

#### Pedagogisk funktion

Klickbara kort längst ner på en avsnittssida (i Läs-fliken). Pekar mot djupdyknings-HTML-filer. Synliga oavsett vilken underdel eller textnivå eleven har valt. Frivillig fördjupning.

#### HTML-mall (kanonisk)

```html
<section class="djupdykningar">
  <span class="sektion-label">Vill du veta mer?</span>
  <div class="fordj-kort-grid">

    <a class="fordj-kort" href="djupdykning-{slug}.html">
      <span class="fordj-kort-ikon" aria-hidden="true">🌾</span>
      <span class="fordj-kort-text">
        <span class="fordj-kort-titel">{Titel på djupdykningen}</span>
        <span class="fordj-kort-sammanfattning">{1-3 meningar som lockar.}</span>
      </span>
    </a>

  </div>
</section>
```

#### Regler

- Rubriken är **`<span class="sektion-label">`** — inte `<h2>` eller annan rubrik
- `<div>`-griden heter **`fordj-kort-grid`** — inte `kort-grid`
- Allt textinnehåll inuti `<a>` är **inline `<span>`-element** — inga `<h3>`, `<p>` eller andra block-element
- `aria-hidden="true"` på ikon-spannet
- Sektionen har **ingen `id`**

#### Antal per avsnitt

Riktmärke: 1-3 djupdykningskort per avsnitt.

---

### 4.2 brodtext-bild

```html
<figure class="brodtext-bild {nivå}">
  <img src="img/{tema}/{bild}.webp" alt="{Lång beskrivning}">
  <figcaption>{Förklarande bildtext}</figcaption>
</figure>
```

`{nivå}` = `standard` | `enkel` | `fordjupning`

Se DEL 3 för bildstöd-mönstret per nivå.

**Placering:** bilden sitter **inline vid det stycke den hör till** — aldrig staplad före brödtexten. Med bildguide (endast Enkel): löpande text → bildguide (advance organizer) → bild → texten fortsätter. På Standard/Fördjupning (ingen bildguide) sitter bilden inline vid rätt stycke.

**Balans (viktigt):** bilden ska vara ett **stöd**, aldrig en **tröskel**. Sikta på balans text↔bild — för lite text runt bilden gör den kontextlös, för mycket dränker den. Bilden ska bära pedagogiskt arbete just där den står, kopplad till stycket den illustrerar.

---

### 4.3 karnpunkter (Det viktigaste-block)

```html
<div class="karnpunkter">
  <h3>🎯 Kärnpunkter</h3>
  <ul>
    <li>{Punkt 1 — kort, viktiga ord <strong>fetstilta</strong>}</li>
    <li>{Punkt 2}</li>
    <li>{Punkt 3}</li>
  </ul>
</div>
```

**Regler:**
- Rubriken kan vara `<h3>` (som i scaffold-mallen) eller `<div class="karnpunkter-rubrik">` — båda fungerar i CSS:n
- 🎯-emojin signalerar visuellt vad blocket är
- 3-5 punkter — max 6
- Fetstil för viktiga begrepp

**Riktmärke:** 1-3 `karnpunkter`-block per textnivå per avsnitt.

---

### 4.4 bildguide (advance organizer)

```html
<div class="bildguide">
  <h3>👁 Titta efter</h3>
  <ul>
    <li>{Vad eleven specifikt ska titta efter i bilden}</li>
    <li>{...}</li>
    <li>{... max 5 punkter}</li>
  </ul>
</div>
```

**Regler:**
- Rubriken kan vara `<h3>` eller `<div class="bildguide-rubrik">` — båda fungerar
- 👁-emojin signalerar advance organizer
- 2-5 specifika observationspunkter
- Bildguide placeras **FÖRE** `<figure class="brodtext-bild">`

**Bildguide visas endast på Enkel-nivå** (se DEL 3).

---

### 4.5 hero-banner (mörk avsnittsbanner) — DOM-verifierad

Mörk banner överst (i Geografi **blå**). Samma delade struktur som i alla ämnen. **DOM-verifierad mot Geologi avsnitt 1 (Jordens uppbyggnad), 2026-07-03.**

```html
<body>
  <header class="hero-banner">
    <div class="hero-inner">
      <nav class="brodsmulor" aria-label="Brödsmulor">
        <a href="../../index.html">{{Ämne}}</a>
        <span class="skiljare" aria-hidden="true">›</span>
        <a href="index.html">{{Delkapitel}}</a>
        <span class="skiljare" aria-hidden="true">›</span>
        <span class="aktuell" aria-current="page">{{N}}. {{Avsnittstitel}}</span>
      </nav>
      <span class="avsnitt-label">Avsnitt {{n}}</span>
      <h1>{{Avsnittstitel}}</h1>
      <p class="subtitel">— {{kort underrubrik}} —</p>
    </div>
  </header>

  <main class="sida"> … </main>

  <script src="../../js/elevbok.js"></script>
  <script src="../../js/avsnitt.js"></script>
  <script src="../../js/bildmodal.js" defer></script>
  <script src="../../js/egna-fragor.js" defer></script>
  <script src="../../js/avsnitt-elevbok.js" defer></script>
  <script src="../../js/textbyggar-stodlarare.js" defer></script>
  <script src="../../js/flipcards.js" defer></script>
  <script src="../../js/forelasningar.js" defer></script>
  <script src="../../js/elevfeedback.js" defer></script>
  <!-- elevfeedback.js injicerar feedback-knapp + overlay -->
</body>
```

**Geografis skillnader mot Historia (viktiga — beror på grundare mappstruktur):**
- **Relativa sökvägar: `../../`** (2 nivåer upp), inte Historias `../../../../` (4 nivåer). Geografi saknar kapitel-nivån: `delkapitel/{delkapitel}/avsnitt-...html`.
- **Brödsmulor: 3 nivåer** (Ämne › Delkapitel › Avsnitt), inte Historias 4. Aktuell crumb visar nummerprefix: `{{N}}. {{Avsnittstitel}}`.
- **`<main class="sida">`**, inte Historias `<div class="sida">`. *(Möjlig inkonsekvens — se flagga i DEL 1.)*
- **Ingen `tidslinje.js`** och **ingen sticky tidslinje-header** (endast Historia).

**Att bekräfta:**
- **Signaturfärg (blå):** `--accent` i `geografi.css` — hex ej synlig i DOM:en, fyll i. (Bannerns h1-textfärg är `rgba(232,222,200,0.95)` — grädde, delad.)
- **Avsnitts-label:** DOM visade `Avsnitt I` på avsnitt 1 — bekräfta att det är **arabisk 1** (som Historia), inte romersk `I`.
- **Data-sökväg** (flipcards m.m.): sannolikt `../data/` eller `../../data/` — bekräfta vid JSON-fasen.

---

## DEL 5 — Komponenter som inte är dokumenterade ännu
**🎨 ÄMNESEGET** — boklokal lista, får skilja sig.


Dokumenteras när konkret behov uppstår eller felmönster observeras:

- `flikar-rad` + `flik` (dokumenterad i DEL 1 som del av scaffold)
- `niva-valjare` + `niva-knapp` (dokumenterad i DEL 1)
- `underdel-valjare` + `underdel-knapp` (dokumenterad i DEL 1)
- `kapitel-kort` (kapitelöversikt på startsidor) — ej dokumenterad
- `resurs-kort` (kapitelverktygs-rad) — ej dokumenterad
- `brodsmulor` + `skiljare` + `aktuell` (dokumenterad i DEL 1)
- Kapitelverktygs-sidor (`kapitelelevbok.html`, `kapitelbegreppsbank.html`, `kapitelsjalvskattning.html`) — separat dokumentation kommer efter pågående layoutfix

Vid första felmönster i någon av dessa: logga som Typ C-ändring i `PLATTFORMS-ANDRINGAR.md`.

---

## DEL 6 — Process när nya komponenter behöver dokumenteras
**🔗 DELAD**


### Verifieringskrav

Innan en komponent dokumenteras i denna fil **måste minst fyra källor stämma**:

1. **HTML från Geografi-referensimplementationen** eller verifierad Historia-scaffold
2. **CSS-regler i `css/geografi.css`** (vad som faktiskt stilsätts)
3. **JS-tillstånd** (vad `avsnitt.js` och andra moduler förväntar sig)
4. **Renderad visuell verifiering** (att rendering matchar avsikten)

Om HTML och CSS är internt motstridiga: **CSS vinner**. HTML-kvarlevor som inte stilsätts loggas som plattformsobservation för senare rättning.

### Steg

1. Innehållssession eller Code stöter på en komponent som inte är dokumenterad här
2. Frågar Joachim istället för att gissa
3. Joachim ger HTML-fragment från referensimplementation
4. Ramverks-chatten verifierar mot CSS + JS + rendering innan dokumentation skrivs
5. Komponenten läggs till i denna fil
6. Loggas i `PLATTFORMS-ANDRINGAR.md` som Typ C-ändring

### Verifieringsregler — och vad som vaktar dem

**🔗 DELAD** · DELAD-BAS v1.4 · kanoniserad 2026-10-01, bevisad i matematikbygget (Spår 3) · utökad med V11–V14

**META-PRINCIP: en regel som bara står nedskriven glöms.** Det har hänt sju gånger i
mattearbetet. Varje *bevisad* regel ska vaktas av en **grind eller ett kontrakt**, inte bara
dokumenteras. Dokumentet stoppar *ovetande*; bara enforcement stoppar *regression*. Vid varje
ny regel: fråga **"vad vaktar den?"** — står svaret tomt är regeln ännu inte skyddad.

Kolumnen **Vad vaktar den** är ärlig. Står det ett verktyg finns ett prov som fäller när regeln
bryts. Står cellen tom finns ingen mätning, och regeln bärs bara av att någon minns den.
**En tom cell är en TODO, inte ett klartecken.** Den ska skava.

#### Verifiering — varje ämne med interaktivitet eller JS

| # | Regel | Vad vaktar den (geografi) |
|---|---|---|
| V1 | **Verifiera i headless Chromium**, inte enbart node-harness — harness ger falska gröna bockar. Skalet puppeterar motorns **publika kontroller**, aldrig internt state (testa som en elev). |  |
| V2 | **En grind ska negativt verifieras** — återinför felet och se att den fäller. En grind som aldrig fällt är inte bevisad. |  |
| V3 | **Mät effekten, inte attributet.** Ett kontrakt som mäter *formen* blir ett hinder för allt som gör rätt på annat sätt. |  |
| V4 | **Mät det eleven ser**, inte det första som råkar matcha i DOM-ordningen. |  |
| V5 | **Synlighet hör till beviset.** Ett grönt logikprov kan dölja en tom rendering. |  |
| V6 | **Ett bevis på en vy säger inget om de andra.** Mät per flik, per blad, per årskurs/sida. |  |
| V7 | **Mät innan du tror på utfallet.** Grinden har flera gånger fällt något som var rätt. |  |
| V8 | **Kör grindarna en i taget.** Parallella körningar ger falska träffar. |  |
| V9 | **Nya sidor måste in i grindarnas listor** — annars växer material utanför mätningen. |  |
| V10 | **Generatorer: äkta oberoende slump**, verifierad med runs-test/autokorrelation — inte bara "inga dubbletter" (gäller varje ämne med slumpade uppgifter: matte, flipcards, tidslinjeövningar). |  |
| V11 | **En grind får inte ha en väg ut som hoppar mätningen.** En early-return, en vakt eller ett undantag som avslutar grinden *utan att mäta* ger grönt utan bevis. Belagt: `if(vs.length < 2) return` i slumpfuzzen lät alla tre injicerade felen passera — grinden mätte inte, och grönt såg ut som ett godkännande. | **—** *byggs* |
| V12 | **Kör den negativa verifieringen i exakt det läge grinden ska köras i.** Annars godkänner provet ett läge som aldrig prövas. Belagt: samma fel som V11 — den negativa verifieringen kördes med en omgång och grinden med tre, och blev falskt grön i båda ändar. | *disciplin* — kan inte vaktas mekaniskt. Står i grindens huvud och bärs av praxis |
| V13 | **Mät aldrig något som beror på vem eller var provet körs.** En miljö- eller maskinberoende kontroll är grön där någon tittar och säger ingenting om elevens vy. Mät den renderade elevvyn, inte körmiljön. Belagt: `document.fonts.check` svarar ja om typsnittet är installerat på maskinen — grönt hos byggaren, rött hos eleven. Skärpning av V3 och V4. | **—** *byggs* |
| V14 | **En sida i grindens lista måste ge minst en mätpunkt.** Ger den noll — noll blad, noll rader, noll ytor — är grinden röd, utom där ett dokumenterat skäl säger annat, och skälet prövas av grinden. V9 garanterar att en sida ligger i listan; V14 garanterar att en sida i listan faktiskt mäts. Belagt: `ak7/k3/d4-ekvationer` kom in i nämnar-grindens lista, gav noll blad, fick inte ens en utskriven rad — och grinden slutade "GRÖN · 107 blad mätta". Ett undantag duger bara som rad i en lista med ett skäl grinden kan verifiera, aldrig som tyst noll. | **—** *byggs* |

#### Arkitektur — alla ämnen

| # | Regel | Vad vaktar den (geografi) |
|---|---|---|
| A1 | **Delade moduler, inte kopior.** En kopia driver isär även när den är märkt som kopia. DELAD-basen ärvs/synkas; kopieras aldrig. |  |

**Ingen av de femton raderna har ett verktyg i det här repot.** Reglerna gäller ändå; de bärs i dag bara av att någon minns dem. Tomheten är en TODO, inte ett klartecken — utom V12, som inte kan vaktas mekaniskt och är disciplin.

> **Vad den här sektionen ersätter.** Av de elva reglerna stod **en** nedskriven förut: V1,
> som prosa i DEL 6 i Kemiboken och Svenskboken. Det blockcitatet står kvar ordagrant där
> det står — den här sektionen utökar det, ersätter det inte. Geografiboken och Historiaboken
> hade inte ens den. **V10 fanns inte nedskriven någonstans.** De övriga nio
> bars av praxis i mattearbetet utan att vara kanon i något ämne.

> **Tillägget 2026-10-01: V11–V13.** Tre regler till, och alla tre är belagda i samma
> arbetspass som skrev dem — de kommer ur fel som faktiskt gjordes, inte ur en genomgång av
> vad som *kunde* gå fel. Två av dem (V11, V12) föddes ur ett och samma fel: en grind som var
> grön för tre injicerade fel därför att den hoppade över mätningen, och en negativ
> verifiering som kördes i ett annat läge än grinden. **Regel före vakt** — de canoniseras nu
> med ärlig vaktkolumn, och vakterna byggs i en senare omgång. V12 får ingen: den kan inte
> vaktas mekaniskt.

> **V14 (2026-10-01).** Komplementet till V9, och belagt av samma tråd som V11 och V12: grön
> medan noll mäts. V9 stängde hålet att en sida kan stå utanför listan; V14 stänger hålet att
> en sida kan stå i listan och ändå inte mätas. Vakten tvingar fram ett val som förut gjordes
> av tystnaden: en **avsiktlig** nolla (grinden mäter en sorts rad sidan inte har) skrivs som
> skäl med bevis, en **oavsiktlig** nolla är ett fynd att utreda. Förut var båda tyst gröna.

---

## DEL 7 — Föreläsnings-komponenten
**🔗 DELAD**


### Pedagogisk funktion

Föreläsningar är **inbäddade YouTube-videor** som relaterar till avsnittet. Eleven kan klicka på ett föreläsningskort för att expandera in-page-spelaren utan att lämna sidan.

Föreläsningar är **medvetet dolda** by default (inom egen flik) så de inte tar upp plats för texten. Eleven öppnar Föreläsning-fliken när hen vill se video — annars är fokus på läsning, övning och elevbok.

**När inga föreläsningar finns för avsnittet:** flikknappen ska vara **disabled** (visuellt inaktiv, ej klickbar). Detta är plattformsbeteende implementerat i `forelasningar.js`.

### HTML-mall i avsnittssidan (kanonisk)

```html
<!-- I flikraden — knappen är ALLTID med, JS sätter disabled vid tom data -->
<div class="flikar-rad" role="tablist">
  <button type="button" class="flik" data-flik="forelasning" role="tab">Föreläsning</button>
  <button type="button" class="flik aktiv" data-flik="laes" role="tab">Läs</button>
  <button type="button" class="flik" data-flik="ova" role="tab">Öva</button>
  <button type="button" class="flik" data-flik="elevboken" role="tab">Elevboken</button>
</div>

<!-- Föreläsnings-panelen — innehåll injiceras av JS från data/forelasningar.json -->
<section class="flik-innehall dold" data-flik="forelasning" role="tabpanel">
  <div class="forelasningar-lista"></div>
</section>
```

### Regler

- **Föreläsning är ALLTID första fliken** i flikraden (vänster om Läs)
- `<section data-flik="forelasning">` har klassen `dold` initialt (Läs är default-flik)
- `<div class="forelasningar-lista">` är **tom** — JS fyller på från JSON
- **Ingen** statisk HTML inuti — allt renderas av `forelasningar.js`
- Innehållssessionen ska INTE skriva HTML för föreläsningskort — bara säkerställa att tom container finns

### JSON-schema (`data/forelasningar.json`)

EN central fil per **delkapitel** med alla föreläsningar för det delkapitlet.

**Filens placering:**
- Historia: `kapitel/{kapitel}/data/forelasningar.json`
- Geografi: `delkapitel/{delkapitel}/data/forelasningar.json` (legacy-placering — fungerar via JS:ns relativa fetch)

**Kanoniskt schema:**

```json
{
  "delkapitel": "{kapitel-id}",
  "_kommentar": "Frivillig dokumentation av val.",
  "forelasningar": [
    {
      "id": "f_{kortord}",
      "avsnitt_id": "a{N}_{slug}",
      "titel": "{Titel som visas i kortet}",
      "youtube_id": "{id-delen ur youtu.be/<id>}",
      "langd": "14:02"
    }
  ]
}
```

### Fält-för-fält

| Fält | Krävs | Beskrivning |
|---|---|---|
| `delkapitel` (rot) | ✅ | Kapitel-id, samma som mappnamn — t.ex. `"geologi"` eller `"medeltiden"` |
| `_kommentar` (rot) | ❌ | Dokumentation, plattformen ignorerar |
| `forelasningar[]` | ✅ | Lista över alla föreläsningar för delkapitlet |
| `id` | ✅ | Stabilt id — `f_{kortord}`, t.ex. `f_forkastningar` |
| `avsnitt_id` | ✅ | Matchar `AVSNITT_ID` i avsnitts-HTML — `a{N}_{slug}` |
| `titel` | ✅ | Titel som visas på kortet |
| `youtube_id` | ✅ | Bara id-delen ur YouTube-URL:en, t.ex. `xVyL8fbGPAM` (från `youtu.be/xVyL8fbGPAM`) |
| `langd` | ❌ | Frivillig text, t.ex. `"14:02"` eller `""` (tom döljer längden) |

### En föreläsning kan tillhöra ett avsnitt

`avsnitt_id` är **exakt en sträng** — inte en array. En föreläsning hör till **ett avsnitt**. Vill du ha samma video på flera avsnitt — kopiera objektet med olika `id` och olika `avsnitt_id`.

### Flera föreläsningar per avsnitt

JS:n filtrerar alla föreläsningar där `avsnitt_id === AVSNITT_ID` och visar dem i ordningen de står i JSON-filen. Lägger du två föreläsningar med samma `avsnitt_id` får eleven två kort.

### Fält som plattformen IGNORERAR

- ❌ `beskrivning` — finns inte i kortet
- ❌ `thumbnail` — JS:n hämtar automatiskt från YouTube (`mqdefault.jpg`)
- ❌ `varaktighet` (numerisk) — använd bara `langd` (text)
- ❌ `kategori`, `taggar` — finns inte i schemat

### Hur kortet renderas (för referens, ej något du producerar)

JS:n bygger följande HTML per föreläsning, automatiskt:

```html
<div class="forelasning" data-yt="{youtube_id}">
  <button type="button" class="forelasning-huvud">
    <span class="forelasning-thumb">
      <img src="https://img.youtube.com/vi/{youtube_id}/mqdefault.jpg" alt="" loading="lazy">
      <span class="forelasning-play" aria-hidden="true">▶</span>
    </span>
    <span class="forelasning-info">
      <span class="forelasning-titel">{titel}</span>
      <span class="forelasning-langd">{langd}</span>
    </span>
  </button>
</div>
```

Plus en rubrik `<div class="forelasningar-rubrik">Föreläsningar</div>` ovanför listan.

**Innehållssessionen ska aldrig producera den här markupen** — bara JSON-data. Plattformen renderar resten.

### YouTube-funktionalitet

- Thumbnail hämtas från `https://img.youtube.com/vi/{id}/mqdefault.jpg`
- Vid klick: huvudet döljs, en `<iframe>` med YouTube-spelaren laddas
- En stäng-knapp (×) returnerar till kollapsat tillstånd
- Spelaren använder standard YouTube-embed med fullskärmsstöd

### Leveransflöde för innehållsproducenten

**När en innehållsproducent ska lägga till föreläsningar för Senmedeltiden (exempel):**

1. Joachim har YouTube-länkar och titlar för varje avsnitt
2. Innehållsproducenten lägger till objekt i `data/forelasningar.json`:

```json
{
  "id": "f_digerdoden",
  "avsnitt_id": "a9_digerdoden",
  "titel": "Digerdöden",
  "youtube_id": "{youtube-id}",
  "langd": "12:30"
}
```

3. Inget annat behövs — flikknappen aktiveras automatiskt när JSON innehåller en post med matchande `avsnitt_id`
4. För avsnitt utan föreläsning — bara lämna bort posten ur JSON. Flikknappen blir då disabled (efter plattformsändring i `forelasningar.js`)

### Vanliga fallgropar

❌ **Fel:** Hårdkoda föreläsningskort i HTML
```html
<section data-flik="forelasning">
  <div class="forelasningar-lista">
    <div class="forelasning">...statisk HTML...</div>
  </div>
</section>
```
Detta krockar med JS:n som tömmer containern och fyller på själv.

✅ **Rätt:** Tom container, JSON-data
```html
<section class="flik-innehall dold" data-flik="forelasning">
  <div class="forelasningar-lista"></div>
</section>
```

❌ **Fel:** Hela YouTube-URL:en i `youtube_id`
```json
"youtube_id": "https://www.youtube.com/watch?v=xVyL8fbGPAM"
```

✅ **Rätt:** Bara id-delen
```json
"youtube_id": "xVyL8fbGPAM"
```

---

## Bilagor — referensimplementationer
**🎨 boklokal** — referenser skiljer sig per ämne.


- **Avsnitts-scaffold:** Historiabokens producerade mall (2026-06-19, verifierad mot `css/geografi.css` + `js/avsnitt.js`)
- **fordj-kort:** `delkapitel/geologi/avsnitt-3-jordbavningar.html` (notera: HTML har `<h2>` istället för `<span class="sektion-label">` — CSS:n stödjer båda)
- **brodtext-bild:** `delkapitel/geologi/avsnitt-3-jordbavningar.html`
- **karnpunkter:** `delkapitel/geologi/avsnitt-3-jordbavningar.html`
- **bildguide:** `delkapitel/geologi/avsnitt-3-jordbavningar.html`
- **forelasning:** `delkapitel/geologi/avsnitt-2-plattektonik.html` + `js/forelasningar.js` + `data/forelasningar.json`

**CSS-referens:** `css/geografi.css` — det är denna fil som avgör vad som faktiskt renderas.
**JS-referens:** `js/avsnitt.js` + `js/forelasningar.js` — det är dessa filer som avgör vad som faktiskt interagerar.

När osäker — kolla referensimplementationen **plus** CSS:n **plus** JS:n.

---

## Revisionshistorik
**🎨 boklokal** — bok-versionen skiljer sig per ämne; DELAD-BAS ska matcha.

- **DELAD-BAS v1.4 (2026-10-01):** Verifieringsreglerna utökade med V14 i DEL 6 — en sida i grindens lista måste ge minst en mätpunkt, och ett undantag gäller bara som rad med ett skäl grinden kan verifiera. Komplementet till V9: medlemskap garanterar inte mätning. Belagt i matematikbygget (en sida i listan gav noll blad och grinden blev grön). Byggd i matte, byggs i övriga ämnen. Inget befintligt ersatt. **DELAD-BAS höjd till v1.4** (höjs i alla ämnen samtidigt). Bokversionen i filnamnet oförändrad.
- **DELAD-BAS v1.3 (2026-10-01):** Verifieringsreglerna utökade med V11–V13 i DEL 6 — en grind får inte ha en väg ut som hoppar mätningen; den negativa verifieringen körs i samma läge som grinden; mät aldrig något som beror på vem eller var provet körs. Alla tre belagda i matematikbygget. Regel före vakt: vakterna byggs senare, V12 kan inte vaktas mekaniskt. Inget befintligt ersatt. **DELAD-BAS höjd till v1.3** (höjs i alla ämnen samtidigt). Bokversionen i filnamnet oförändrad.
- **DELAD-BAS v1.2 (2026-10-01):** Verifieringsreglerna kanoniserade i DEL 6 — tio verifieringsregler (V1–V10) och en arkitekturregel (A1), bevisade i matematikbygget, med kolumnen *vad vaktar den* per ämne. Inget befintligt ersatt: headless-posten i DEL 6 står kvar ordagrant och utökas. **DELAD-BAS höjd till v1.2** (höjs i alla ämnen samtidigt). Bokversionen i filnamnet oförändrad.
- **v1.6 (2026-07-03):** Geografis hero-banner **DOM-verifierad** (Geologi avsnitt 1). DEL 4.5 låst med Geografis specifika markup: `../../` sökvägar (2 nivåer), 3-nivåers brödsmulor, `<main class="sida">`, script-lista utan `tidslinje.js`. Kvar att bekräfta: blå hex (`--accent`), label 1-vs-I, data-sökväg. DELAD-BAS oförändrad (v1.1) — detta är Geografi-ämnesegna detaljer, ingen delad komponent ändrad.
- **v1.5 (2026-07-03):** Geografi har fått den blå hero-bannern (Code la den i båda böckerna). Hero-banner tillagd som DEL 4.5 (🔗 struktur / 🎨 blå färg). DEL 1-scaffoldens gamla ljusa header markerad som inaktuell — uppdateras mot Geografis DOM. Bild-i-text-placering + balansregel i DEL 4.2. **DELAD-BAS höjd till v1.1.**
- **v1.4 (2026-07-03):** Sektions-typmärkning tillagd (🔗 DELAD / 🎨 ÄMNESEGET) + DELAD-BAS-stämpel v1.0 + sektionskarta. Ingen komponent ändrad. Geografi behåller sin ljusa papper-header — medvetet ämnesegen visuell identitet, inte eftersläpning.

- **v1.3 (2026-06-21):** Tillagt DEL 7 (Föreläsnings-komponenten) — HTML-mall + JSON-schema för YouTube-föreläsningar via flik-mönster. Verifierad mot Geologi-avsnitt 2 (Plattektonik). Inkluderar plattformsbeteende: flikknappen blir disabled när inga föreläsningar finns för avsnittet (kräver plattformsändring i `forelasningar.js` — se separat arbetsorder). Femte fallgropen tillagd i DEL 1.

- **v1.2 (2026-06-21):** Tillagt DEL 1 (Avsnitts-scaffold med fyra fällor), DEL 2 (Brödtext-principer per nivå) och DEL 3 (Bildstöd-mönstret). Källa: Joachims scaffold-mall efter Historiabokens implementation + veckogenomgång om Enkel-nivåns prosa-krav.

- **v1.1 (2026-06-17):** Rättad fordj-kort-mall — `<span class="sektion-label">` istället för `<h2>` (verifierat mot CSS efter Code-rapport). Tillagt dokumentationsprincip om HTML-vs-CSS-konflikter.

- **v1.0 (2026-06-17):** Första versionen med fyra komponenter (fordj-kort, brodtext-bild, karnpunkter, bildguide).
