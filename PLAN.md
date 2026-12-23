# Ledra – plan och status

Det här dokumentet är till för **dig som AI-modell eller utvecklare som ska bygga vidare** på sajten.
Läs hela innan du ändrar något. Historik och tidigare beslut finns i `README.md`.

Senast uppdaterad: 2026-12-10 · Ägare: Max Ali · Mål: färdig företagssajt för Ledra så snart som möjligt.

---

## 0. Arbetsregler för dig som bygger vidare

1. **Kör och bygg:** `npm install`, sedan `npm run dev` (Vite) och `npm run build`. Bygget måste gå igenom utan fel efter varje ändring.
2. **Ändra inte det som fungerar** utan anledning: introt, 3D-skrivbordet och media-sektionen (se avsnitt 4) är testade.
3. **En sektion i taget.** Gör en uppgift ur roadmapen (avsnitt 6), testa på dator **och** mobil (375 px), och bocka sedan av i det här dokumentet.
4. **Följ varumärket** i avsnitt 2: färger som CSS-variabler, aldrig nya hårdkodade färger.
5. **Rörelse:** varje animation måste ha ett slutläge för `prefers-reduced-motion: reduce`. Animera bara `transform` och `opacity`. Fastnålade sektioner (pin/sticky-scroll) i dag: **media-sektionen**, **introfilmen → fyra kort** och **Case & projekt**.
6. **Tillgänglighet:** textkontrast minst 4.5:1, riktiga `<button>`/`<a>`, synligt fokus, `aria-label` på knappar som bara har en ikon.
7. **Inga påhittade siffror, kunder eller omdömen.** Siffror och referenser som inte är bekräftade av Max markeras `[BEKRÄFTA]` i texten.
8. **Personligt kontra företag:** den här sajten är **Ledras företagssajt**. Max personliga portfolio är en separat sajt. Allt "jag", "Max Ali – Software Engineer" och liknande ska bort härifrån, eller kortas till en liten grundarruta.
9. Uppdatera avsnitt 4 (status) när du är klar med något.

---

## 1. Ledra i korthet

**Ledra** är ett IT-bolag i Uppsala som hjälper företag att **ligga ett steg före** sina konkurrenter med smart IT och AI.
Namnet kommer av *leda*: både att vägleda kunden och att själv ligga först.

- **Slogan:** *Stay one step ahead.*
- **Underrad:** *Innovativa IT-lösningar* (på engelska *Innovative IT & AI solutions*)
- **Erbjudande:** IT-tjänster och IT-konsulter. AI är en del av erbjudandet men inte hela identiteten.
- **Målgrupp:** små och medelstora företag och offentlig sektor med äldre system, AI-ambitioner utan plan, eller brist på utvecklare.
- **Grundare:** Max Ali, civilingenjör i teknisk fysik, ca 10 års erfarenhet från bland annat bank, myndighet, sjukvård, universitet och telekom.
- **Domän:** `ledra.ai`. **Inte registrerad än:** kontrollera domän, Bolagsverket och PRV (klass 35 och 42).

**Det här löser Ledra** (godkända punkter från sektionen "Ledra i praktiken"):

1. **Gamla system som bromsar.** Vi moderniserar och flyttar er till molnet, utan att verksamheten stannar.
2. **AI utan plan.** Vi hittar var AI faktiskt gör nytta hos er och bygger det, från idé till drift.
3. **För få utvecklare.** Våra konsulter kliver in i ert team och levererar från dag ett.
4. **Drift och säkerhet som oroar.** Stabil drift, övervakning och säkerhet, så att ni kan fokusera på kunderna.

**Tonläge:** tryggt, konkret och mänskligt. Korta meningar, ingen jargong. Svenska som huvudspråk. Slogan och vissa rubriker får vara på engelska.

---

## 2. Varumärke

| Token (CSS-variabel) | Värde | Användning |
|---|---|---|
| `--ledra-indigo` | `#2726EF` | Primär: knappar, länkar, accent i rubriker |
| `--ledra-ink` | `#14152B` | Text på ljust, mörka ytor |
| `--ledra-paper` | `#F4F2EC` | Ljus bakgrund (hero, projekt) |
| `--ledra-indigo-soft` | `#C9CBFF` | Ytor, sekundär text på indigo |
| `--ledra-lime` | `#D6FA52` | **Liten** accent: punkten i loggan, nummer, CTA på indigo |
| mörk sektion | `#11122A` | Bakgrund i mörka sektioner (Om, Media, Kontakt-sida) |
| footer | `#0D0E21` | Footer |
| ljus sektion 2 | `#E9E6EE` | Expertis-sektionen |

- **Typsnitt:** Manrope 600–800 för rubriker, DM Sans för brödtext, DM Mono för små etiketter. 3D-texten i introt använder Manrope (`src/pmndrs-prism/fonts/manrope_*.typeface.json`, SIL OFL).
- **Logga, "Vägvisaren":** en indigo rundad kvadrat med en ljus slingrande väg som leder till en lime-punkt. Den finns som komponent `LedraMark` i `App.jsx`, som `public/favicon.svg` och som videomask i `public/assets/ledra-mask.svg`.
- **Ordmärke:** "ledra" i gemener, Manrope 800, tät spärrning (`letter-spacing: -0.05em`).
- **Varumärkestavla** med färger, loggkoncept och namnförslag: https://claude.ai/artifact/Kq8EPMJQPwJzRp2WUtm4hP

---

## 3. Teknisk översikt

**Stack:** React 19 + Vite, vanlig CSS (`src/style.css`, ingen Tailwind), three.js via `@react-three/fiber` + `drei` + `postprocessing`, GSAP 3.13 (installerat men används inte än; all scroll-logik är egen kod), `lucide-react` för ikoner.

| Fil | Innehåll |
|---|---|
| `src/main.jsx` | Startar appen i `StrictMode`. |
| `src/App.jsx` | Hela startsidan: `Intro`, `Nav`, `Computer` (hero-scen + modal), `VideoModal`, `Showcase` (media), `Marquee`, `ProjectCard`, sektionerna och footern. Routing är en enkel `pathname`-koll: `/contact` laddar `ContactPage.jsx`. |
| `src/DeskScene.jsx` | 3D-skrivbordet i heron: datormodell, CRT-skärm med video och shader, skrivbord, lampa, mugg, disketter och post-its, allt byggt i kod. Kameran följer musen. Scenen pausar när den inte syns. Läser `--hero-bg` från CSS och anpassar ljus och färger (ljust eller mörkt tema). |
| `src/PrismScene.jsx` + `src/pmndrs-prism/App.tsx` | Introt: en ljusstråle från övre vänstra hörnet sveper över 3D-texten och tänder bokstäverna. `Beam.tsx` har en `intensity`-prop för att tona strålen. `Prism.tsx`, `Rainbow.tsx` och `Box.tsx` används inte längre. |
| `src/ContactPage.jsx` | Kontaktsida med formulär (Formspree `https://formspree.io/f/mknldvjz`). |
| `public/models/old-computer-light.glb` | Datormodell, 0,9 MB (CC0, BlenderKit "Old Computer 02"). |
| `public/assets/ledra-intro.*` | Varumärkesfilm (6,6 s) på datorskärmen och i hero-modalen. |
| `public/assets/hero1.*` | Film på Max i Uppsala (600 × 338 px) i media-sektionen. |
| `public/assets/song.mp3` | Ljud i videomodalerna. |
| `public/assets/ledra-solution.mp4` + `-poster.jpg` | Ledras introduktionsfilm (25 s, 1280×720, med eget ljud, ca 1,6 MB) i sektionen "Det här löser vi". Webbversion av originalet `LedraSolution.mp4` (13,8 MB, används inte av sajten). |

**Viktiga fallgropar:**
- **`StrictMode` kör effekter två gånger i dev.** Skapa video- och three-objekt med `useState(() => …)`, inte i `useMemo` med sidoeffekter, och städa inte destruktivt (det gav svart skärm tidigare).
- **Modaler** renderas med `createPortal(…, document.body)`. Annars hamnar de bakom heron på grund av stacking context.
- **Introts säkerhetstimer** startar först när 3D-scenen är redo (`ready`). Ändra inte det tillbaka.
- **`DeskScene` läser `--hero-bg` en gång vid start.** Ändrar du hero-färg, ladda om sidan.
- **Media-sektionens mask** använder två CSS-masklager: SVG-ordmärket och en rektangel vars storlek styrs av `--rect`. Masken förutsätter videoformatet 1775 : 1000 (≈ 16 : 9).
- **`hero1.mp4` är bara 600 px bred** och visas nu i helskärm i början av media-sektionen, så den ser suddig ut tills en film med högre upplösning finns.
- **`ledraLogo.js` genereras** från Manrope med opentype.js. Ändra inte sökvägsdatan för hand; koordinaterna måste ha mellanslag mellan x och y.
- `public/assets/ledra-mask.svg` används inte längre (CSS-masken ersattes av canvas).
- Mappen `Claude outputs/` och den gamla CSS:en för `.monitor`, `.keyboard` och liknande kan tas bort.

---

### Uppdatering 2026-12-10 (v3)
- **Lutade övergångar** (Netlight-stil): sektioner med klassen `.tilt-section` (Tjänster, Case, Om Ledra, Insikter, Kontakt) glider in över föregående sektion med en ca 8° lutning som planar ut till 0° vid scroll. Styrs av `--tilt` i `src/scrollFx.js`. Föregående sektion får automatiskt extra luft i botten (`.section-pad:has(+ .tilt-section)`). Lägg **inte** `.tilt-section` direkt efter ett rullband (bandet skulle täckas).
- **Case-sektionen** har nu egen ljuslila bakgrund `#E7E5F6`.
- **Om Ledra:** porträttet är borttaget. Manifest-text som "skrivs fram" ord för ord vid scroll (`ScrollWords` + `data-scroll-words`) och Vägvisar-symbolen i 3D (`src/AboutMark.jsx`) som roterar, lutar mot musen och växer när sektionen kommer in. Grundarrad med LinkedIn.
- **Rullband 2** ligger nu under Om Ledra.
- **Mindre text** i "Det här löser vi" och i projekt-/tjänsterubriker.
- `src/scrollFx.js` ersätter den gamla `scroll`-state i `App` (som renderade om hela sidan vid varje scroll).

### Uppdatering 2026-12-10 (v4)
- **Case & projekt** (`#projects`): fastnålad sektion (`.projects-track`, 250vh). Korten ligger först i en hög i mitten och flyger vid scroll ut till utspridda platser på olika höjd och med lätt lutning (`data-scatter` → `--e` i `scrollFx.js`; positioner räknas ut per kort i `App.jsx`, så fler projekt fungerar automatiskt). Varje kort svävar och gungar (`@keyframes projectBob`). Mindre kort och text. Mobil/surfplatta: ingen pin, ett luftigt rutnät i två kolumner som också svävar.
- **Om Ledra:** 3D-symbolen är hälften så stor och dubbelt så tjock.
- **Fast meny** (`.nav-fixed`, `data-nav`): följer med vid scroll, krymper efter 24 px och får glasbakgrund (blur) i samma färg som sektionen bakom. Text blir ljus över mörka sektioner (`.nav-on-dark`). Färgen läses från sektionens `background-color`, så nya sektioner fungerar automatiskt om de har en bakgrundsfärg.

### Uppdatering 2026-12-10 (v5)
- **Hero-färg:** temat `theme-blue` är aktivt (`<section className="hero theme-blue">`): mörk marinindigo bakom texten till vänster som går över i lysande blått bakom datorn, med ett långsamt rörligt sken i lager ("Aurora UI", `.hero.theme-blue::before`, 11 s). Vit text, lime "ahead." och lime-knapp. På mobil går toningen uppifrån och ner. Alternativa teman finns i CSS: `theme-indigo`, `theme-midnight`, `theme-lavender`, `theme-aurora` (de två sista tillsammans med `is-light`).
- **Case-korten:** större (max 290 px), mer luft emellan och ingen lutning; gungrörelsen är kvar.
- Menyns logga får en tunn ljus kant över mörka/blå bakgrunder.

### Uppdatering 2026-12-11 (v6): publicerad + mobilfixar
- **Publicerad** på GitHub Pages: https://mual5746.github.io/ledra-web/ (repo `mual5746/ledra-web`). `vite.config.js` har `base: '/ledra-web/'`. Använd **alltid** `assetUrl('assets/…')` från `src/paths.js` för filer i `public/`, aldrig `'/assets/…'`. Arbetsflödet `.github/workflows/deploy.yml` bygger och publicerar vid varje push till `main`.
- **Routing:** kontaktsidan ligger på `#/contact`. `App` lyssnar på `hashchange` och växlar mellan `Home` och `ContactPage` utan omladdning. "Tillbaka" (`#contact`) scrollar till kontaktsektionen. Introt visas bara en gång per besök.
- **Mobilintro:** under 760 px bredd (eller utan WebGL) visas `LiteIntro`, en CSS-version av samma idé (stråle från övre vänstra hörnet som tänder "ledra / Innovativa IT-lösningar"). 3D-introt laddas inte alls på mobil, vilket sparar flera MB.
- **Media på mobil:** på stående skärmar visas hela filmen anpassad efter bredden (ingen beskärning) och zoomas ut till "ledra".
- **Om Ledra på mobil:** en kolumn (symbol överst, text under). Regeln `.about-layout` för dator får inte gälla under 860 px.

## 4. Status: så fungerar sajten i dag

| # | Sektion | Status | Hur den fungerar |
|---|---|---|---|
| 1 | **Intro** | ✅ OK | Mörk skärm. En stråle från övre vänstra hörnet sveper till höger över "ledra / Innovativa IT-lösningar" i 3D, och bokstäverna tänds där den träffar. Texten lyser 1 s, sedan tonar heron fram (ca 4 s totalt). |
| 2 | **Hero** | 🟡 P0 delvis klar | Uppdaterad underrad, fyra tjänstechips, CTA och erfarenhetsrad `[BEKRÄFTA]`. Mobilen visar nu scenen före texten i 45vh och använder DPR 1 med posterfallback utan WebGL. H3 och H4 återstår. |
| 3 | **Rullband 1** | ✅ Klar | Rullbandet tar `items` och visar Ledras tjänster. Pausar vid hover/fokus och blir stilla med reducerad rörelse. |
| 4 | **Ledra i praktiken** (`#media`, `src/MediaReveal.jsx`) | ✅ Apple-effekt klar | Fastnålad sektion (300vh, mobil 240vh). Filmen börjar i **helskärm** och zoomar ut genom Vägvisar-symbolen tills den bara syns genom symbolen + "ledra" (som Apples M4-sida). Allt ritas i en `<canvas>` med loggans vektorkonturer (`src/ledraLogo.js`), så kanterna är skarpa vid all zoom. Ingen ram. Knappen "Se filmen med ljud" och klick på bilden öppnar `VideoModal`. Reducerad rörelse ger slutläget direkt. **Byt film** genom att ändra `MEDIA_FILM` i `App.jsx` (MP4/WebM, minst 1920×1080 rekommenderas). |
| 4b | **Det här löser vi** (`#problem`, `Problems` i `App.jsx`) | ✅ Egen sektion | De fyra punkterna som stora kort (2×2, mobil 1 kolumn): indigo ikon, lime nummer, titel 24–34 px, text 16–18 px och länk till tjänsten. Glider in med fördröjning per kort. |
| 4c | **Introfilm → fyra kort** (`#problem`, `Problems` i `App.jsx`, `[data-solution]` i `scrollFx.js`) | 🟡 Ny, att testa | På dator täcker filmen först alla fyra korten som ett stort kort (utan ljud, loop). Filmkortet nålas fast en kort sträcka (`.solution-track`, 140vh extra scroll): först spelar filmen ensam (ca 30 % av sträckan), sedan delas den i fyra rutor som glider ut till korten (`clip-path: path()`), filmen tonas bort och korten tonas fram. Den extra sträckan är `.solution-spacer` (140vh): en `position: sticky` fastnar bara inom förälderns innehåll, så använd inte padding för sträckan. Klick öppnar `VideoModal` med filmens eget ljud (`sound: true`). Mobil (≤ 760 px) och reducerad rörelse: filmen ligger som ett vanligt kort ovanför korten. |
| 5 | **Case & projekt** (`#projects`) | 🟡 Tydligare platshållare | Sektionen är omdöpt och klargör att innehållet är projekt/prototyper, inte kundresultat. Verifierade case-material och interaktiv layout återstår. |
| 6 | **Rullband 2** | ✅ Klar | Visar Ledras löften och värderingar via `items`-prop. Ej bekräftade svarstider har utelämnats. |
| 7 | **Om Ledra** (`#about`) | ✅ Grundtext klar | Företagsbeskrivning på svenska; Max finns kvar i en mindre grundarruta. Scrollstyrd ordtext och 3D-symbol återstår. |
| 8 | **Insikter** (`#insikter`) | 🟡 Grundgrid klar | Tekniköversikt ersätter personlig expertistext. Artikelsidor, datumflöde och SEO återstår. |
| 9 | **Kontakt** (`#contact`) | 🟡 Uppdaterad | Ny svensk rubrik, begränsad storlek och tydligare samtalsknapp. Direkta uppgifter väntar på bekräftelse. |
| 10 | **Footer** | 🟡 Uppdaterad | Sidfotslänkar till tjänster, projekt, insikter och kontakt. Organisationsnummer och kontaktuppgifter inväntar bekräftelse. |
| 11 | **Tjänster** (`#tjanster`) | ✅ Grundsektion klar | Sex tjänstekort med ankarlänkar. Separata tjänstesidor återstår. |
| 12 | **Så jobbar vi** (`#arbetssatt`) | ✅ Klar | Fyra beskrivna steg från kartläggning till drift och förbättring. |
| 13 | **Vanliga frågor** | ⏳ Väntar | Svaren ska komma från Max och har inte fyllts i med antaganden. |
| – | **/contact** | ✅ OK | Formulär via Formspree, Ledra-färger. |

---

## 5. Målbild: sidans ordning

Sajten följer förtroendemönstret *Hero → Bevis → Lösning → Tydlig väg till kontakt*. Ljusa och mörka sektioner växlar.

| # | Sektion | Bakgrund | Ny eller befintlig |
|---|---|---|---|
| 1 | Intro | mörk | befintlig |
| 2 | Hero | ljus | förbättras (H1–H5) |
| 3 | Rullband: tjänster | indigo eller marin | nya texter (R1) |
| 4 | Ledra i praktiken | marin | förbättras (M1–M3) |
| 5 | **Tjänster** | ljus | **ny** (T1) |
| 6 | Case (ersätter "Our impact") | ljus | görs om (C1–C3) |
| 7 | Rullband: löften | marin | nya texter (R2) |
| 8 | **Om Ledra** (ersätter "About") | marin | görs om (O1–O3) |
| 9 | **Så jobbar vi** | ljus | **ny** (P1) |
| 10 | **Insikter** (ersätter "Expertis") | ljus lila | görs om, med egna sidor (I1–I4) |
| 11 | **Vanliga frågor** | ljus | **ny** (F1) |
| 12 | Kontakt | indigo | justeras (K1–K2) |
| 13 | Footer | mörk | utökas (K3) |

Menyn: **Tjänster · Case · Om Ledra · Insikter · Kontakt**.

---

## 6. Roadmap

Prioritet: **P0** först, eftersom det syns direkt och tar kort tid. Sedan P1 och P2. Varje uppgift har ett mål och en kontroll för när den är klar.

### Fas 1 (P0): budskapet ska gå fram direkt

#### Hero
- **H1. Tydligare underrad och tjänstechips.**
  Byt underraden till: *"IT-konsulter och AI-lösningar som moderniserar era system – från idé till drift."*
  Lägg till fyra små chips under: `Systemmodernisering` `AI-implementering` `Molnmigrering` `IT-konsulter`.
  *Klart när:* en besökare på 5 sekunder kan säga vad Ledra gör.
- **H2. Förtroenderad under knapparna.**
  Text: *"10+ års erfarenhet från bank, myndighet, sjukvård och telekom"* `[BEKRÄFTA]`.
  Visa **inga** kundloggor: SEB, Migrationsverket med flera var Max arbetsgivare och uppdragsgivare, inte Ledras kunder.
- **H3. Datorskärmen visar Ledras idé.**
  Ersätt eller komplettera `ledra-intro` på CRT-skärmen med en **"före → efter"-animation**: grön terminaltext med gammal kod (t.ex. COBOL eller VB6) som skrivs om till modern C#/TypeScript, och slutar i en modern dashboard.
  Bygg den som en `THREE.CanvasTexture` som ritas i kod. Då blir den skarp, lätt och redigerbar, och kräver ingen video.
  *Klart när:* skärmen berättar "gammalt blir nytt" utan text runt omkring.
- **H4. Scroll-zoom in i skärmen.**
  När man scrollar från heron åker kameran mjukt in mot CRT-skärmen tills skärmen fyller vyn, och övergången går vidare in i rullbandet och media-sektionen.
  Använd GSAP ScrollTrigger med `scrub`, **utan pin** (media-sektionen är redan fastnålad).
  Reducerad rörelse: ingen zoom.
- **H5. Mobil.** Visa scenen ovanför texten i 45vh och sänk `dpr` till 1. Om WebGL saknas, visa `ledra-intro-poster.jpg`.

#### Rullband
- **R1. Rullband 1 (tjänster):**
  `Systemmodernisering ✳ AI-implementering ✳ Molnmigrering ✳ IT-konsulter ✳ DevOps & drift ✳ Kodöversättning ✳ Systemdokumentation ✳ IT-säkerhet`
- **R2. Rullband 2 (löften):**
  `Ett steg före ✳ Från idé till drift ✳ Ett team, hela stacken ✳ Ingen jargong ✳ Byggt i Uppsala ✳ Svar inom 24 h [BEKRÄFTA]`
- `Marquee` läser i dag listan `skills` (samma som expertis-sektionen). Ge den en `items`-prop istället. Hover eller fokus pausar bandet. Reducerad rörelse ger en statisk rad.

#### Ledra i praktiken
- ~~**M1. Större film.**~~ Klart: filmen startar i helskärm (Apple-effekt). Kvar: en version i högre upplösning, eftersom 600 px syns suddigt i helskärm.
  **Kräver en film i högre upplösning:** minst 1920 × 1080, exporterad från originalet. Den nuvarande är 600 px och blir suddig. Lägg den som `public/assets/media-1080.mp4/.webm` och byt källa.
- ~~**M2.**~~ Klart som egen sektion `#problem`. *Ursprunglig idé:* **större, mer lockande punkter:** gör dem till fyra kort med ikon (lucide: `Server`, `Sparkles`, `Users`, `ShieldCheck`), titel 22–26 px, text 16–17 px och nummer i lime.
  På dator: korten kommer in **ett i taget** under den fastnålade scrollen, efter att filmen landat i "ledra".
  Varje kort får länken *"Så löser vi det →"*, som går till rätt tjänst (T1).
- ~~**M3.**~~ Klart (300vh). *Ursprunglig idé:* **förläng scrollsträckan** (`.showcase` `height: 280vh` → ca `340vh`), så att varje kort får egen tid.

#### Kontakt
- **K1. Mindre rubrik:** `clamp(48px, 8vw, 120px)` istället för dagens jättestorlek. Ny text: *"Redo att ligga ett steg före?"* med *"Boka ett kostnadsfritt samtal"* som knapp.
- **K2. Direkta kontaktvägar** bredvid knappen: e-post `hej@ledra.ai` `[BEKRÄFTA]`, telefon `[BEKRÄFTA]` och "Vi svarar inom 24 h" `[BEKRÄFTA]`.

### Fas 2 (P1): bevis och innehåll

#### Tjänster (ny sektion)
- **T1.** Bento-rutnät med 4–6 kort i olika storlekar (2×2, 2×1, 1×1). Rundade hörn 24 px, mjuk skugga, lätt förstoring vid hover.

  | Tjänst | Kort text |
  |---|---|
  | **Systemmodernisering** (stort kort) | Vi tar era äldre system till modern teknik och molnet, steg för steg och utan stopp. |
  | **AI-implementering** (stort kort) | Från idé till fungerande AI-lösning: assistenter, automatisering och smart sökning i er egen data. |
  | **IT-konsulter** | Erfarna utvecklare som förstärker ert team. |
  | **Molnmigrering och DevOps** | Docker, Kubernetes och Azure, med automatiska leveranser. |
  | **Kodöversättning** | Gammal kod (COBOL, VB6, Delphi) blir modern kod (C#, TypeScript), med AI-stöd och tester. |
  | **Systemdokumentation** | Vi läser ert system och tar fram tydlig dokumentation i Word. |

  Varje kort leder till en ankare- eller tjänstesida (kan vänta till fas 3).

#### Case (ersätter "Our impact")
- **C1. Interaktiv layout:** "expanderande paneler". Fyra smala, höga kort på rad. Kortet under musen (eller fokus) växer till ca 50 % av bredden och spelar sin video, de andra krymper. På mobil blir det vanliga kort på rad, som sveps i sidled med `scroll-snap`.
  Lägg filterchips ovanför: `Alla` `Modernisering` `AI` `Webb`.
- **C2. Case-mall** (`/case/<slug>`): Utmaning → Lösning → Resultat → Teknik → Bilder/film → CTA. Resultatsiffror bara om de är verkliga.
- **C3. Innehåll.** Förslag på case att publicera (Max väljer):
  1. **Andrum** `[BESKRIVNING FRÅN MAX]`
  2. **Legacy-översättaren:** AI-stödd översättning från gamla språk (COBOL/VB6) till C#/TypeScript, med före/efter-kod och testresultat.
  3. **System till dokument:** verktyg som läser en kodbas och genererar strukturerad Word-dokumentation.
  4. **Aktivitetsträdgården** (befintligt fullstack-projekt) som exempel på .NET + React.

  *Tips för varje case:* ett tydligt problem, en skärmdump eller 20 sekunders film (MP4, 1080p), vad Ledra gjorde, vilken teknik, och vad det gav (tid, kostnad, kvalitet).

#### Om Ledra (ersätter "About")
- **O1. Text som "skrivs fram" medan man scrollar** (Netlight-stil). Varje ord börjar med `opacity: .15` och tänds i takt med scrollen (ScrollTrigger `scrub`).
  Dela upp texten i ord-`span` med `aria-hidden` och lägg den hela texten i en visuellt dold kopia för skärmläsare. Reducerad rörelse: all text synlig.
  Förslag på text (~70 ord):
  > *Teknik ska inte bromsa er. Den ska ge er ett försprång. Ledra startades i Uppsala för att hjälpa företag att modernisera det som håller dem tillbaka och använda AI där det faktiskt gör skillnad. Vi kombinerar tio års erfarenhet från bank, myndighet, sjukvård och telekom med ny teknik, och vi stannar tills det fungerar i drift. Inte för att det är trendigt, utan för att ni ska ligga ett steg före.*
- **O2. 3D istället för porträtt:** Vägvisar-symbolen extruderad i 3D, i indigo glas eller metall (`MeshTransmissionMaterial` från drei). Den roterar långsamt och lutar mot musen, och den lime-punkten lyser. Läs in den från `ledra-mask.svg` med `SVGLoader` + `ExtrudeGeometry`.
- **O3. Grundarruta:** ett litet kort med Max foto, "Max Ali, grundare", en mening och länken *"Personlig portfolio ↗"*.

#### Så jobbar vi (ny sektion)
- **P1.** Fyra steg på en horisontell linje som ritas fram vid scroll (SVG `stroke-dashoffset`):
  **1. Kartlägg** (vi förstår era system och mål) → **2. Planera** (tydlig plan, prioriterad efter nytta) → **3. Bygg** (i korta steg med demo varje vecka) → **4. Driv och förbättra** (övervakning, support, nästa steg).
  På mobil blir det en lodrät tidslinje.

### Fas 3 (P2): djup, förtroende och finish

#### Insikter (ersätter "Expertis")
- **I1. Kortgrid "Teknik som moderniserar":** ett kort per teknik med logotyp ([Simple Icons](https://simpleicons.org/), CC0), en mening om nyttan och *"Läs mer →"*.
  Start-teknik: **Docker, Kubernetes, Azure, .NET, AI/LLM och RAG, Kodöversättning med AI, IT-säkerhet (Zero Trust), Observability**.
- **I2. Egna artikelsidor** `/insikter/<slug>`. Lägg till `react-router-dom` (eller utöka dagens `pathname`-koll). Artiklarna skrivs som Markdown i `src/content/insikter/*.md` med frontmatter (`title`, `date`, `summary`, `tags`, `icon`) och läses in med `import.meta.glob(..., { query: '?raw' })` + `marked`.
  **Artikelmall:** Vad är det? → Vilket problem löser det? → Exempel: så hjälper det er → När passar det *inte*? → Så kan Ledra hjälpa → CTA.
  Exempel för Docker: *"Docker paketerar er applikation med allt den behöver, så att den fungerar likadant hos utvecklaren, i test och i drift. Resultat: snabbare och säkrare publicering."*
- **I3. Nyhetsflöde:** korten sorteras efter datum, och nya får en "Nytt"-etikett. Sektionen blir då ett levande "Insikter och nyheter" som Max fyller på.
- **I4. SEO för artiklarna:** unik `<title>` och `description` per sida, Open Graph-bild och `Article` JSON-LD.

#### Vanliga frågor (ny sektion)
- **F1.** Utfällbar lista (`<details>`/`<summary>` eller en tillgänglig komponent) med 5–6 frågor:
  *Hur börjar ett samarbete? · Vad kostar det? · Kan ni jobba i vårt befintliga team? · Hur hanterar ni säkerhet och sekretess? · Jobbar ni på distans? · Vilka tekniker jobbar ni med?* Svaren skrivs av Max `[BEKRÄFTA]`.

#### Footer
- **K3.** Organisationsnummer `[BEKRÄFTA]`, e-post, ort, länkar (Tjänster, Case, Insikter, Integritetspolicy), LinkedIn och en kort rad om nyhetsbrev (valfritt).

#### Övergripande modern finish
- **G1. Mjuk scroll:** `lenis` synkad med GSAP ScrollTrigger (`lenis.on('scroll', ScrollTrigger.update)`). Stäng av vid reducerad rörelse.
- **G2. Rubrikanimationer:** GSAP `SplitText` (ingår i GSAP 3.13) för korta rubriker, under ca 8 ord, med `split.revert()` vid städning. Aldrig på långa stycken.
- **G3. Sidövergångar:** View Transitions API (`document.startViewTransition`) mellan startsidan, case och insikter.
- **G4. Mikrointeraktioner:** "magnetiska" knappar (följer musen några pixlar), en understrykning som ritas fram på länkar, och fokusringar i lime på indigo.
- **G5. Tvåspråkigt (SV/EN):** språkväxlare i menyn och texter i `src/content/i18n/{sv,en}.json`.
- **G6. SEO:** `Organization` JSON-LD (namn, logotyp, ort, kontakt), `sitemap.xml`, `robots.txt`, Open Graph-bild 1200 × 630 (logga + "Stay one step ahead" på papper).
- **G7. Prestanda:** LCP under 2,5 s. Ladda 3D först när heron syns. Videor med `poster` och `preload="metadata"`. Inga GIF:ar (konvertera till MP4/WebM). Ta bort `hero.gif` och `hero1.gif` (ca 30 MB).
- **G8. Analys och GDPR:** Plausible eller Umami (utan cookies, så ingen cookie-banner behövs) samt en sida med integritetspolicy.
- **G9. Städning:** oanvänd CSS (`.monitor`, `.keyboard`, `.gif-lightbox` m.fl.), oanvända prisma-komponenter och mappen `Claude outputs/`.

---

## 7. Texter och bilder som behövs

| Behov | Från vem | Status |
|---|---|---|
| Film från Uppsala i 1080p eller högre (till M1) | Max (originalfilen) | ⏳ |
| Case-material: skärmdumpar eller 20 s film per projekt, 1080p MP4 | Max | ⏳ |
| Beskrivning av Andrum och översättningsverktygen | Max | ⏳ |
| Organisationsnummer, e-post, telefon, svarstid | Max | ⏳ |
| Bekräftade siffror (år, antal projekt, branscher) | Max | ⏳ |
| Foto av Max till grundarrutan (porträtt, ljus bakgrund) | Max | finns: `profilny.png` |
| Open Graph-bild 1200 × 630 | AI kan göra | ⏳ |
| Ikoner | `lucide-react` + Simple Icons | ✅ |

---

## 8. Definition of Done (för varje uppgift)

- [ ] `npm run build` utan fel och utan nya varningar i konsolen.
- [ ] Testat i 375, 768, 1024 och 1440 px bredd.
- [ ] `prefers-reduced-motion: reduce` ger ett läsbart slutläge utan scroll-effekter.
- [ ] Textkontrast minst 4.5:1 och synligt tangentbordsfokus.
- [ ] Inga nya hårdkodade färger, bara varumärkesvariablerna.
- [ ] Inga påhittade kunder, siffror eller omdömen.
- [ ] Status i avsnitt 4 uppdaterad.

---

## 9. Öppna beslut för Max

1. Ska slogan och rubriker vara på svenska, engelska eller båda (se G5)?
2. Vilka 3–4 case ska visas först (se C3)?
3. Ska datorskärmen visa "gammal kod blir ny" (H3) eller fortsätta visa Ledra-filmen?
4. Ska introt visas vid varje besök eller bara första gången per session (`sessionStorage`)?
5. Organisationsnummer och kontaktuppgifter, när bolaget är registrerat.

