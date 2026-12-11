# Ledra (React + Vite) – projektanteckningar

> **Ska du bygga vidare? Läs [`PLAN.md`](PLAN.md) först.** Där finns status, varumärke och en prioriterad roadmap.

Kort sammanfattning för framtida chattar. Senast uppdaterad 2026-12-07.

> **Preliminära beslut:** bolagsnamn **Ledra** (domän `ledra.ai`, kontrollera att den är ledig), slogan **"Stay one step ahead"** med underrad *"Innovative IT & AI solutions"*. Fokus är IT-tjänster: att hjälpa företag ligga ett steg före sina konkurrenter. AI syns i slogan och tjänster, inte i själva namnet.

## Mål

Portfolion är första steget mot ett eget **IT-bolag** som senare ska sälja IT-tjänster
och/eller konsulter. Sidan ska kännas **trygg och professionell (förtroende)**, men ändå
personlig. Inspiration: [netlight.com](https://www.netlight.com/).

Budskap från tidigare sajt (`maxAi-Innovation--main`): *"En guide och vägledning för en smartare framtid."*

## Teknik

- React + Vite, vanlig CSS i `src/style.css` (ingen Tailwind)
- 3D: `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `three`
- Animation: GSAP
- Ikoner: `lucide-react`

## Struktur och vad som är gjort

| Del | Fil | Status |
|---|---|---|
| Intro (~4,5 s) | `src/PrismScene.jsx`, `src/pmndrs-prism/App.tsx` | En ljusstråle från övre vänstra hörnet sveper över "ledra / Innovativa IT-lösningar" och tänder bokstäverna där den träffar. Texten lyser 1 s, sedan tonar heron fram. 3D-text i Manrope (`fonts/manrope_*.typeface.json`, SIL OFL). Prisma, regnbåge och studslådor är borttagna. |
| Hero, 3D-skrivbord | `src/DeskScene.jsx` | Retrodator (BlenderKit "Old Computer 02", CC0) på ett skrivbord byggt i kod, med lampa, mugg, disketter och post-its. Videon spelas på skärmen med CRT-effekt. |
| Hero, videomodal | `src/App.jsx` (`VideoModal`) | Klick på skärmen öppnar videon i helskärm med svart bakgrund, X-knapp, ljudknapp (`song.mp3`) och scroll-lås. |
| Media-sektion | `src/App.jsx` (`Showcase`), `public/assets/ledra-mask.svg` | Direkt efter rullbandet under heron. Filmen (`hero1`) börjar som en retroskärm och vid scroll krymper bilden in i Vägvisar-symbolen + "ledra" (CSS-mask, inspirerad av Apples M4-sektion). Sedan visas "Det här löser vi" med fyra punkter. Klick öppnar filmen stort med ljud. På mobil eller med reducerad rörelse visas slutläget direkt. |
| 3D-modell | `public/models/old-computer-light.glb` (0,9 MB) | Optimerad från 12,5 MB med gltf-transform. `old-computer.glb` (1,6 MB) är en version med högre kvalitet. |
| Intro-animation | `public/assets/ledra-intro.webm`, `.mp4`, `.gif`, `-poster.jpg` | Bubbelintrot från gamla `about.gif` (maxAi-Innovation) med nytt slut: Ledra-loggan ritas fram, sedan "Stay one step ahead". 6,6 s. |
| Video | `public/assets/hero1.webm`, `hero1.mp4`, `hero1-poster.jpg` | Konverterad från `hero1.gif` (21 MB). |

### Hero – Ledra (klar 2026-12-07)

Ljus pappersbakgrund (`#F4F2EC`), rubrik **"Stay one step ahead."**, knapp *Boka ett samtal* → `/contact`.
Retrodatorn står kvar men skärmen visar `ledra-intro`. Budskap: från gårdagens teknik till ett steg före.
Ny logga (Vägvisaren) i meny, footer och kontaktsida. Favicon: `public/favicon.svg`. Titel: *Ledra — Stay one step ahead*.
Brand-variabler i `:root`: `--ledra-indigo`, `--ledra-ink`, `--ledra-paper`, `--ledra-indigo-soft`, `--ledra-lime`.

### Hero-tema (färg)

Heron styrs av två CSS-variabler, och 3D-scenen följer med automatiskt:

```css
.hero{--hero-bg:#0a0b0d;--hero-glow:rgba(116,121,90,.14);}
```

Ett ljust tema finns färdigt: lägg till klassen `is-light` på `<section className="hero">`
och sätt `--hero-bg` till en ljus färg. Då blir text och meny mörka och skrivbordet ljus ek.
Heron använder nu `is-light` med Ledra-papper. Resten av sajten är fortfarande mörk.

## Varumärke – pågående beslut

Varumärkestavla med färg, logga och namn:
https://claude.ai/artifact/Kq8EPMJQPwJzRp2WUtm4hP

**Färg.** Nuvarande loggblå är `#2726EF`, en indigo mellan blått (förtroende) och violett (Netlight).

| Riktning | Primär | Text | Bakgrund | Kommentar |
|---|---|---|---|---|
| **A · Indigo & papper** (rekommenderad) | `#2726EF` | `#14152B` | `#F4F2EC` | Bygger vidare på nuvarande logga. Lime `#D6FA52` endast som liten accent. |
| B · Mjuk violett | `#5B4FD6` | `#1C1838` | `#E9E5FF` | Närmast Netlight. |
| C · Kobolt & sand | `#1F4FD1` | `#101A2E` | `#ECE6DA` | Klassiskt och säkert. |

**Logga.** Fyra koncept: idag, förfinad oändlighet, vägvisaren och markören.
Rekommendation: **Vägvisaren**, en väg som leder till en punkt. Den betyder "vägledning" och håller som favicon.

**Namn.** "MaxAI" krockar med flera AI-bolag (bland annat MaxAI.me med dåliga omdömen).
- Förslag: **Ledra** (av "leda") och **Kursvis**. Ingen tydlig krock i snabbkollen.
- Strukna: Nordvis (konsultbolag i Knivsta), Klarvy (ögonklinik), Lotsa (Lotsy AB, AI-konsult).
- Före beslut: kolla Bolagsverket, PRV (klass 35 och 42) samt .se- och .com-domän.

## Verktyg som används

- **ui-ux-pro-max** (github.com/nextlevelbuilder/ui-ux-pro-max-skill): designdata (paletter, typsnitt, UX-checklista).
  Behöver inte installeras lokalt. Claude klonar repot och kör `search.py` vid behov.
  Dess checklista: kontrast minst 4.5:1, synligt fokus, `prefers-reduced-motion`, inga emojis som ikoner, test i 375, 768, 1024 och 1440 px.
- **gltf-transform**: för att banta 3D-modeller (simplify, WebP-texturer, meshopt).

## Nästa steg

1. ~~Hero i Ledra-stil~~ (klar).
2. ~~Resten av sajten i Ledra-färger~~ (klar): ljusa sektioner i papper/indigo, mörka i marinblått `#11122A`, kontaktblocket i indigo med LEDRA-vattenmärke. Projekt 04 heter nu *Ledra Lab*.
3. ~~Nytt intro~~ (klart).
4. Texter: "Om mig" och "Expert inom" är skrivna som en person. Fundera på om de ska handla om Ledra som bolag (tjänster: IT-konsulter, AI-implementering, utveckling, drift).
4. Eventuellt: kameran zoomar in mot datorskärmen vid scroll.
5. Rensa: `public/assets/hero.gif` och `hero1.gif` används inte längre. Gamla CSS-regler för `.monitor`, `.keyboard` m.fl. används inte heller.
