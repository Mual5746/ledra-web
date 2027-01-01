import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUpRight, ArrowLeft, Menu, X, Sparkles, Volume2, VolumeX, Server, Users, ShieldCheck, Cloud, Code2, FileText, CalendarDays, Briefcase, ExternalLink, Linkedin } from 'lucide-react';
import MediaReveal from './MediaReveal.jsx';
import { useScrollFx } from './scrollFx.js';
import { BASE_URL, assetUrl, contactUrl } from './paths.js';
const ContactPage = lazy(() => import('./ContactPage.jsx'));
const AboutMark = lazy(() => import('./AboutMark.jsx'));

// Add new IT-kollen stories here. The archive, homepage feature and article routes
// are generated from this list, so the layout never needs to change.
/* const legacyItKollenArticles = [
  {
    slug: 'trism-svensk-it-sakerhet',
    date: '2026-12-18',
    category: 'Svensk IT · Företag',
    title: 'Trism bygger nästa lager av svensk cybersäkerhet',
    summary: 'Ett svenskt säkerhetsföretag kombinerar rådgivning, teknik och operativ erfarenhet för att göra digital motståndskraft mer konkret.',
    image: assetUrl('assets/news/trism.png'),
    company: 'Trism',
    lead: 'Säkerhetsläget förändras snabbt. För svenska organisationer handlar cybersäkerhet därför inte längre bara om verktyg, utan om förmågan att upptäcka, förstå och agera när något händer.',
    history: 'Trism har vuxit fram med fokus på cybersäkerhet och digital risk. Med svensk förankring och ett nära arbetssätt hjälper bolaget organisationer att omsätta säkerhetsstrategi till praktisk förmåga.',
    products: 'Erbjudandet spänner över säkerhetsrådgivning, tekniska säkerhetstjänster och stöd vid incidenter. Gemensamt är ambitionen att göra komplexa risker begripliga och möjliga att prioritera.',
    technology: 'I praktiken kombineras säkerhetsanalys, övervakning, identitet och åtkomst med strukturer för incidenthantering. Tekniken blir mest värdefull när den kopplas till tydliga processer och tränade team.',
    jobs: 'För den som vill arbeta med cybersäkerhet är roller inom penetrationstestning, SOC, GRC och säkerhetsarkitektur särskilt intressanta. Följ företagets karriärsida för aktuella tjänster.',
    sources: [
      { label: 'Trism', href: 'https://trism.se/' },
      { label: 'IT-kollen på LinkedIn', href: 'https://www.linkedin.com/groups/40610781/' },
    ],
  },
]; */
export const itKollenArticles = [
  {
    slug: 'readspeaker-uppsala',
    date: '2026-12-21',
    category: 'IT-kollen · Uppsala',
    title: 'ReadSpeaker gör webben mer tillgänglig',
    summary: 'Ett Uppsalabolag bakom en liten knapp som kan göra stor skillnad när text är svår att ta till sig.',
    image: assetUrl('assets/it-kollen/readspeaker.png'),
    company: 'ReadSpeaker',
    lead: 'När IMY:s siffror visar fler anmälningar efter dataintrång och Google ger skolor mer kontroll över AI i sök, blir årets första IT-kollen-inlägg en påminnelse om två saker: digital trygghet och digital tillgänglighet.',
    history: 'ReadSpeaker är ett Uppsalabolag med adress på Västra Ågatan. Företagets lösningar används för att ge webbsidor och digitalt innehåll en uppläsningsfunktion, bland annat genom knappen ”Lyssna” på Uppsala universitets webb.',
    products: 'Kärnan är text-till-tal som kan bäddas in på webbplatser och i digitala tjänster. För besökaren kan det vara ett klick för att få texten uppläst, vilket sänker tröskeln till information för fler.',
    technology: 'Tekniken omvandlar skriven text till tal direkt i den digitala miljön. Det gör att innehåll kan upplevas med både ögon och öron och blir särskilt värdefullt för personer med lässvårigheter, koncentrationssvårigheter eller ett annat sätt att ta in information.',
    jobs: 'För aktuella jobb och roller hänvisar vi till företagets egen webbplats. IT-kollen fortsätter gärna att följa Uppsalabolag som kombinerar teknik med konkret samhällsnytta.',
    sources: [
      { label: 'ReadSpeaker', href: 'https://lnkd.in/dFXRPgwJ' },
      { label: 'Uppsala universitet', href: 'https://lnkd.in/duDafGMt' },
      { label: 'Källa 1', href: 'https://lnkd.in/d38jtkTc' },
      { label: 'Källa 2', href: 'https://lnkd.in/dhVdcx7X' },
      { label: 'Källa 3', href: 'https://lnkd.in/dMeqqVRR' },
      { label: 'IT-kollen på LinkedIn', href: 'https://www.linkedin.com/groups/40610781/' },
    ],
  },
  {
    slug: 'sivers-semiconductors-mediaflow',
    date: '2026-12-23',
    category: 'IT-kollen · Företag & jobb',
    title: 'AI behöver ljus – och Mediaflow samlar allt på ett ställe',
    summary: 'Sivers Semiconductors får en order på lasrar till AI-datacenter och dagens Uppsalabolag Mediaflow löser vardagens mediekaos.',
    image: assetUrl('assets/it-kollen/mediaflow.png'),
    company: 'Mediaflow',
    lead: 'AI behöver mer än smarta algoritmer – det behöver ljus också. Samtidigt fortsätter svenska teknikföretag att lösa mer vardagsnära problem, som att hitta rätt bild eller video bland hundratals mappar.',
    history: 'Sivers Semiconductors har sitt ursprung i Kista och utvecklar halvledarteknik för bland annat optisk kommunikation. Mediaflow är ett Uppsalabolag som har byggt en plattform för att samla bilder, video och varumärkesmaterial.',
    products: 'Sivers Semiconductors meddelade den 22 december en initial order på 5,8 miljoner USD för lasrar till optiska moduler för AI-datacenter. Mediaflows plattform används av över 1 000 organisationer, däribland kommuner och myndigheter.',
    technology: 'Lasrar i optiska moduler hjälper data att färdas snabbare mellan servrar – en central del när AI-datacenter behöver hantera allt större datamängder. Mediaflow samlar i stället den digitala tillgången i en sökbar plattform för bilder, video och annat material.',
    jobs: 'På Mediaflows karriärsida listas fyra tjänster. Två av rollerna finns i Uppsala och är inom försäljning. Just nu listas inga utvecklarroller i Uppsala.',
    sources: [
      { label: 'Källa 1', href: 'https://lnkd.in/dv-zuc3a' },
      { label: 'Källa 2', href: 'https://lnkd.in/dZ4MxHt9' },
      { label: 'Källa 3', href: 'https://lnkd.in/dXwf_m4U' },
      { label: 'IT-kollen på LinkedIn', href: 'https://www.linkedin.com/groups/40610781/' },
    ],
  },
  {
    slug: 'dirac-digitaliseringsmyndigheten',
    date: '2026-12-25',
    category: 'IT-kollen · Uppsala & digitalisering',
    title: 'Från Uppsalas ljudforskning till världens bilkupéer',
    summary: 'Dirac gör ljud bättre med mjukvara, medan PTS och Digg förbereder en gemensam myndighet för Sveriges digitalisering.',
    image: assetUrl('assets/it-kollen/dirac.png'),
    company: 'Dirac',
    lead: 'Vid årsskiftet samlas Post- och telestyrelsen (PTS) och Myndigheten för digital förvaltning (Digg) i Digitaliseringsmyndigheten. Från den 1 januari 2027 får den gemensamma myndigheten ansvar för bland annat elektronisk kommunikation och samordning av offentlig digitalisering. För den som använder PTS e-tjänster är övergången konkret: Bredbandskartan och vissa andra tjänster stängs för planerat underhåll från den 29 december och väntas öppna igen den 12 januari. Det innebär ett tillfälligt avbrott i vissa digitala verktyg, inte att bredbandsnäten stängs. Samtidigt lyfter vi Dirac, ett Uppsalabolag som visar hur svensk forskning kan bli mjukvara med internationella användningsområden.',
    history: 'Dirac grundades 2001 i Uppsala av två professorer och fyra doktorander med forskning inom signalbehandling som utgångspunkt. Uppsala universitet listar Dirac Research som ett av sina avknoppningsföretag inom elektroteknik. Sedan starten har bolaget utvecklat licensierad ljudbehandling för bland annat fordon och hemelektronik. Huvudkontoret finns i Uppsala, med forsknings- och utvecklingsverksamhet även i Köpenhamn och Bangalore. Ett viktigt steg mot bilindustrin var Dirac Unison: enligt bolagets lansering 2016 var Volvo Car Group den första licenstagaren.',
    products: 'Dirac utvecklar mjukvara som hjälper högtalare att prestera bättre i den miljö där de används. För hemmaljud finns Dirac Live Room Correction, som justerar ljudet efter rummets egenskaper, och tillägg för bland annat basoptimering. I bilar samarbetar Dirac med tillverkare av fordon och ljudsystem. Ett verifierat exempel är Volvo EX90, där Volvo anger Dirac Unison som en del av det tillgängliga Bowers & Wilkins High-Fidelity-systemet. Lösningen är alltså inte standard i alla EX90-versioner. Det illustrerar hur mjukvara kan skapa nya produktegenskaper i redan avancerad hårdvara.',
    technology: 'En högtalare låter olika beroende på väggar, säten och lyssnarens placering. Dirac Live använder därför akustiska mätningar från flera positioner för att ta fram digitala filter. Filtren kan korrigera både ljudets frekvensbalans och hur signalerna utvecklas över tid. Det handlar om digital signalbehandling, eller DSP, snarare än att bara ändra volym och bas. Dirac Unison samordnar dessutom flera högtalare som ett system. Kombinationen av matematik, mjukvaruutveckling och akustik är ett konkret exempel på hur svensk specialistkompetens kan skalas internationellt.',
    jobs: 'Vid kontroll den 25 och 26 december 2026 listade Diracs karriärportal nio konkreta tjänster i Uppsala, utöver en möjlighet till spontanansökan. En av rollerna är Senior Embedded Audio Software Developer – Automotive, en tillsvidaretjänst på heltid där arbetet omfattar utveckling och test av en ljudplattform för inbyggda system. Andra annonser omfattade bland annat Customer Success Engineer och Head of Product. Jobbannonser förändras löpande; se karriärsidan för aktuell status.',
    sources: [
      { label: 'Dirac Careers – aktuella tjänster', href: 'https://dirac.careers.haileyhr.app/' },
      { label: 'Dirac – annons för Senior Embedded Audio Software Developer', href: 'https://dirac.careers.haileyhr.app/en-GB/job/39bab463-1d6c-4895-9ef2-5d3fe7213eb3/8e98a7fa-cc0f-4df8-acbc-ad7866d4dccd/2fb34513-f7b4-40f5-81fd-775136cd8c4f' },
      { label: 'PTS – sammanslagning och planerade e-tjänstavbrott', href: 'https://pts.se/om-oss/fran-pts-till-digitaliseringsmyndigheten--praktisk-information/' },
      { label: 'Digg – uppdrag och förändringar efter årsskiftet', href: 'https://www.digg.se/om-oss/nyheter/ovriga-nyheter-fran-digg/nyheter/2026-12-02-snart-blir-vi-digitaliseringsmyndigheten---sa-kontaktar-du-oss-efter-arsskiftet' },
      { label: 'Dirac – företagets bakgrund, huvudkontor och verksamhet', href: 'https://www.dirac.com/about-us' },
      { label: 'Uppsala universitet – avknoppningsföretag inom elektroteknik', href: 'https://www.uu.se/institution/elektroteknik/samverkan/avknoppningsforetag' },
      { label: 'Dirac Live – rumskorrigering och digitala filter', href: 'https://www.dirac.com/products/room-correction' },
      { label: 'Dirac – lanseringen av Unison 2016', href: 'https://www.dirac.com/press/2016-2-11-introducing-dirac-unison-an-entirely-new-approach-to-sound-optimization' },
      { label: 'Volvo Cars – EX90:s ljudsystem och Dirac Unison', href: 'https://www.volvocars.com/se/cars/ex90-electric/technology/' },
      { label: 'IT-kollen – originalinlägget på LinkedIn, 25 december 2026', href: 'https://www.linkedin.com/feed/update/urn:li:groupPost:40610781-7542146296917225472' },
    ],
  },
  {
    slug: '46elks-telefonbedragerier',
    date: '2026-12-28',
    category: 'IT-kollen · Uppsala & telekom',
    title: 'Vem ringer egentligen? 46elks gör telefoni till kod',
    summary: 'PTS avslutar sin granskning av Colt, samtidigt som Uppsalabolaget 46elks hjälper utvecklare att integrera SMS och telefonsamtal i sina tjänster.',
    image: assetUrl('assets/it-kollen/46elks.png'),
    company: '46elks',
    lead: 'Den 23 december meddelade Post- och telestyrelsen (PTS) att granskningen av teleoperatören Colt avslutats utan åtgärd. Myndigheten konstaterade att operatören följer reglerna som ska motverka telefonbedrägerier med manipulerade nummer, så kallad spoofing. Samtal från utlandet som visar svenska mobilnummer ska kontrolleras och stoppas om numret inte används utomlands. Ett svenskt nummer är dock inte i sig ett bevis på vem som ringer. I dagens IT-kollen tittar vi också på 46elks, ett Uppsalabolag inom programmerbar kommunikation. Företagsspotlighten är fristående från PTS granskning av Colt.',
    history: '46elks grundades i Uppsala 2011 med idén att göra telefoni och SMS enklare att bygga in i mjukvara. Företaget har sedan dess utvecklat en plattform som ger utvecklare tillgång till mobilnätens kommunikationsfunktioner via ett API. Bolaget arrangerade även Trainhack tillsammans med branschaktörer 2016 och 2017, där deltagare byggde digitala tjänster för kollektivtrafiken ombord på tåg. Enligt företagets egen historik utsågs det återigen till ett av Sveriges gasellföretag 2023. 46elks finns med i det lokala technätverket ICT Uppsala.',
    products: 'Utvecklare kan använda 46elks för att skicka och ta emot SMS, hantera virtuella telefonnummer, automatisera telefonsamtal och bygga telefonmenyer. Ett exempel är bokningspåminnelser som skickas automatiskt från ett befintligt system. Ett annat är Sensefarm, vars sensorer hjälper jordgubbsodlare att upptäcka kritiska temperaturer. Enligt 46elks kundberättelse skickar Sensefarms molntjänst varningar via SMS eller telefonsamtal när mätvärden kräver uppmärksamhet. Företaget erbjuder också Sender ID Protection, ett separat skydd för SMS-avsändarnamn där godkända leverantörer registreras hos operatörer.',
    technology: 'Ett API är ett definierat gränssnitt som gör det möjligt för datorprogram att kommunicera. I stället för att själv bygga kopplingar till mobiloperatörer kan en utvecklare skicka en begäran till plattformen, som hanterar meddelandet eller samtalet. Inkommande SMS kan i sin tur levereras till kundens system via webhooks, vilket möjliggör automatiska svar och tvåvägskommunikation. 46elks uppger att de driftar egen infrastruktur i Sverige och använder direkta operatörskopplingar. Det är ett konkret exempel på hur lokal kompetens inom Linux, nätverk och mjukvaruintegration kan göra väletablerad kommunikationsteknik användbar för nya digitala produkter.',
    jobs: 'Vid kontroll den 28 december 2026 listade 46elks karriärsida en konkret tjänst, Linux-drifttekniker, utöver spontanansökan. Rollen är på heltid, i första hand i Uppsala med Hudiksvall som möjligt alternativ. Erfarenhet av Linux i produktionsmiljö krävs. Arbetet omfattar drift, nätverk, virtualisering och integrationer; programmering, särskilt Python, är meriterande. Annonsstatus kan förändras, så kontrollera karriärsidan.',
    sources: [
      { label: '46elks Careers – aktuella tjänster', href: 'https://46elks.com/jobs' },
      { label: '46elks – Linux-drifttekniker, arbetsuppgifter och placering', href: 'https://46elks.com/jobs/drifttekniker' },
      { label: 'PTS – avslutad granskning av Colt, 23 december 2026', href: 'https://pts.se/nyheter-och-pressmeddelanden/colt-stoppar-samtal-fran-utlandet--pts-avslutar-granskning/' },
      { label: 'PTS – regler för samtal från utlandet med svenska mobilnummer', href: 'https://pts.se/nyheter-och-pressmeddelanden/operatorer-ska-kontrollera-samtal-fran-utlandet-med-svenska-mobilnummer/' },
      { label: '46elks – företagets grundande och utveckling (Gasell 2023)', href: 'https://46elks.se/press/gasell-2023' },
      { label: '46elks – Trainhack 2017 och bakgrunden till företaget', href: 'https://46elks.se/press/se/trainhack2017' },
      { label: 'ICT Uppsala – 46elks lokala verksamhet och infrastruktur', href: 'https://ictuppsala.se/medlemmar/46elks/' },
      { label: '46elks – SMS-, telefoni- och API-tjänster', href: 'https://46elks.se/' },
      { label: '46elks – Sensefarms temperaturvarningar för jordgubbsodling', href: 'https://46elks.se/customer-stories/sensefarm-sends-sms-alerts' },
      { label: '46elks – API-dokumentation', href: 'https://46elks.se/docs/overview' },
      { label: '46elks – egen infrastruktur, operatörskopplingar och företagslösningar', href: 'https://46elks.se/business' },
      { label: '46elks – Sender ID Protection för SMS', href: 'https://46elks.se/products/senderid-protection' },
      { label: 'IT-kollen – originalinlägget på LinkedIn, 28 december 2026', href: 'https://www.linkedin.com/feed/update/urn:li:groupPost:40610781-7543301283219406848' },
    ],
  },
  {
    slug: 'trippus-pricer-digitalisering',
    date: '2026-12-30',
    category: 'IT-kollen · Uppsala & eventtech',
    title: 'Tech som får festen att flyta – Trippus från Uppsala',
    summary: 'Pricer ska digitalisera över 400 hälsobutiker i Europa och Uppsalabolaget Trippus automatiserar allt från biljettköp till incheckning. Dessutom: börskollen den 29 december.',
    image: assetUrl('assets/it-kollen/trippus.png'),
    company: 'Trippus',
    lead: 'Den 28 december meddelade svenska Pricer att bolaget tecknat ett avtal med hälsokedjan Medi-Market om digitalisering av mer än 400 europeiska butiker under fem år. Den molnbaserade plattformen Pricer Plaza och elektroniska hyllkantsetiketter ska göra prisuppdateringar automatiska och ge butiksteam möjlighet att styra pris- och produktinformation centralt. Uppgifterna avser ett avtal och en planerad utrullning, inte redan färdigställda butiker. Pricer rättade samma dag pressmeddelandets hänvisning till EU:s marknadsmissbruksförordning; avtalets övriga innehåll ändrades inte. Inför nyår uppmärksammar vi också Trippus, ett Uppsalabolag som tar bort manuellt arbete från en helt annan vardag: evenemang.',
    market: {
      title: 'Börskollen – 29 december 2026',
      paragraphs: [
        'Störst uppgång: Mycronic (+2,17 %) efter orderbeskedet den 28 december om sju SLX-maskritare för 44–47 miljoner USD.',
        'Störst nedgång: Truecaller B (−1,11 %). Ingen tydlig verifierad bolagsnyhet har identifierats som förklarar nedgången.',
        'Övriga i urvalet: Sectra B +1,09 %, Sinch +0,71 %, Ericsson B +0,13 %, Hexagon B och Pricer B 0,00 %. Jämförelsen gäller IT-kollens urval av sju svenska techaktier på Stockholmsbörsen, inte hela tekniksektorn.',
      ],
    },
    history: 'Trippus Event Solutions etablerades i Uppsala år 2000 och har sitt kontor på Kungsgatan 62. Bolaget utvecklar en egen plattform för arrangörer av möten, konferenser och evenemang. Enligt företagets egen presentation har teamet omkring 40 medarbetare totalt. Under pandemin satsade Trippus på digitala eventlösningar och har sedan dess fortsatt att stödja fysiska, digitala och hybrida evenemang. Företaget uppger att det utsetts till Gasellföretag fem år i rad 2013–2017.',
    products: 'Plattformen samlar arrangörens inbjudningar, anmälningsformulär, biljettalternativ och betalningar. Deltagare kan få en eventapp med exempelvis schema och biljett, medan arrangören hanterar incheckning, namnskyltar och uppföljning. Ett lokalt exempel är Uppsala Fashion Weekend, där Uppsala City enligt Trippus kundcase använde olika priser för sitt- och ståplatser, bokning och betalning online, SMS med eventapp och elektronisk biljettkontroll. Efter evenemanget kunde arrangören följa upp deltagarnas upplevelse med enkäter.',
    technology: 'Trippus levereras som en molnbaserad SaaS-plattform där flera steg i evenemangsflödet knyts samman. En incheckning kan till exempel koppla en digital biljett till deltagaruppgifterna och automatisera utskrift av namnskyltar på plats. Företaget beskriver även sin AI-assistent Eventus som ett stöd för att konfigurera anmälningar, betalningar, kommunikation och uppföljning. Målet är att frigöra tid för värdskap och innehåll – inte att ersätta det mänskliga mötet. Precis som Pricers digitala prisskyltar visar Trippus hur svensk produktutveckling kan minska upprepade manuella arbetsmoment.',
    jobs: 'Vid kontroll den 30 december 2026 kunde vi inte verifiera någon aktuell IT- eller utvecklartjänst i Uppsala hos Trippus. Företagets kontaktsida är länkad nedan; ingen separat aktuell karriärportal kunde bekräftas. Det innebär inte att företaget saknar rekryteringsbehov.',
    sources: [
      { label: 'Trippus – kontaktsida (Uppsala; ingen separat karriärsida verifierad)', href: 'https://www.trippus.com/sv/kontakt' },
      { label: 'Trippus – om företaget', href: 'https://www.trippus.com/sv/om-oss' },
      { label: 'Trippus – plattform och produkt', href: 'https://www.trippus.com/sv/trippus-event' },
      { label: 'Trippus – kundcase Uppsala Fashion Weekend', href: 'https://www.trippus.com/case/uppsala-city' },
      { label: 'Trippus – eventplattform och Eventus AI', href: 'https://www.trippus.com/sv' },
      { label: 'Pricer – korrigerat pressmeddelande 28 december', href: 'https://www.pricer.com/press-release/correction-pricer-signs-agreement-with-european-health-retail-chain-medi-market-to-digitalize-more-t' },
      { label: 'Mycronic – order på sju SLX-maskritare', href: 'https://www.mycronic.com/product-areas/photomask-equipment/press-releases/mycronic-receives-order-for-seven-slx-mask-writers/' },
      { label: 'Nyhetsbyrån Direkt – börsstängning 29 december', href: 'https://www.placera.se/telegram/borsen-tappade-fart-mycronic-och-munters-steg-omxs30-0-1-20261229' },
      { label: 'Investing.com – Mycronic kursdata', href: 'https://www.investing.com/equities/micronic-mydata-historical-data' },
      { label: 'MarketScreener – Truecaller B kursdata', href: 'https://se.marketscreener.com/kurs/aktie/TRUECALLER-AB-127708984/' },
      { label: 'Truecaller – pressmeddelanden', href: 'https://corporate.truecaller.com/newsroom/press-releases' },
      { label: 'MarketScreener – Ericsson B kursdata', href: 'https://se.marketscreener.com/kurs/aktie/ERICSSON-6494918/' },
      { label: 'Investing.com – Hexagon B kursdata', href: 'https://www.investing.com/equities/hexagon-historical-data' },
      { label: 'Investing.com – Sinch kursdata', href: 'https://www.investing.com/equities/clx-communications-ab-historical-data' },
      { label: 'Investing.com – Sectra B kursdata', href: 'https://www.investing.com/equities/sectra-ab-historical-data' },
      { label: 'Zonebourse – Pricer B kursdata', href: 'https://www.zonebourse.com/cours/action/PRICER-AB-10020728/cotations/' },
      { label: 'Affärsvärlden – avtalet mellan Pricer och Medi-Market', href: 'https://www.affarsvarlden.se/borsnyheter/pricer-tecknar-avtal-med-medi-market-omfattar-over-400-butiker' },
      { label: 'Drömarbetsstaden Uppsala – Trippus historia och lösningar', href: 'https://dromarbetsstaden.se/trippus-ser-till-att-eventen-fungerar/' },
      { label: 'Allabolag – registrering år 2000 och adress i Uppsala', href: 'https://www.allabolag.se/foretag/trippus-event-solutions-ab/uppsala/konsulter/2K1SFRQI5YF3I' },
      { label: 'IT-kollen – originalinlägget på LinkedIn', href: 'https://www.linkedin.com/feed/update/urn:li:groupPost:40610781-7543963617856204800' },
    ],
  },
  {
    "slug": "stream-analyze-enea-edge-ai",
    "date": "2027-01-01",
    "category": "IT-kollen · Uppsala & Edge AI",
    "title": "När maskiner tänker själva – Stream Analyze från Uppsala",
    "summary": "Enea anpassar sin verksamhet och satsar vidare på AI. Uppsalabolaget Stream Analyze visar hur maskiner kan analysera sensordata direkt på plats. Dessutom: börsårets sista handelsdag.",
    "company": "Stream Analyze",
    "lead": "Den 30 december 2026 meddelade det svenska telekom- och cybersäkerhetsbolaget Enea att man planerar att samordna produktutbudet och minska personalstyrkan med omkring 40 tjänster, främst utanför Sverige, i början av 2027. Enligt Enea har bland annat stigande hårdvarupriser och geopolitisk osäkerhet fått kunder att senarelägga investeringar. Omställningen innebär en beräknad engångskostnad på 22 miljoner kronor för fjärde kvartalet 2026. En betydande del av de löpande besparingarna ska enligt bolaget återinvesteras, bland annat i AI. Aktien föll 22,1 % under årets sista handelsdag enligt Placera. Enea ingår inte i IT-kollens sjubolagsurval. Nyheten illustrerar hur svenska mjukvaruföretag behöver balansera investeringar i ny teknik med efterfrågan och kostnader.",
    "history": "Stream Analyze grundades i Uppsala 2015, men företagets forskningsrötter går tillbaka till 1976. Då började forskarstudenten Tore Risch fördjupa sig i AI och senare databaser och frågebehandling, med AI-pionjären Erik Sandewall som handledare. År 2000 blev Risch professor i databasteknik vid Uppsala universitet och mötte utmaningen att analysera de enorma dataströmmarna från radioteleskop. Tillsammans med Erik Zeitler utvecklade han metoder för att bearbeta data i realtid. Forskningen vid Uppsala universitet lade grunden för Stream Analyze Engine och bolagets satsning på Edge AI från 2015. Stream Analyze är därmed ytterligare ett exempel på hur lokal universitetsforskning kan växa till ett svenskt teknikföretag. Stream Analyze Sweden AB redovisade 19 anställda i bokslutet för 2024; siffran gäller det svenska bolaget, inte en verifierad aktuell personalstyrka på Uppsalakontoret. Under 2026 meddelade bolaget att MOOR Holding investerat ytterligare för att stödja den kommersiella expansionen. Bolagets verksamhet omfattar bland annat tillverkning, transporter och energi.",
    "products": "Stream Analyze Platform hjälper företag att hitta användbara mönster direkt i data från uppkopplade maskiner. Ett konkret exempel ur bolagets eget kundcase är en gruvlastare där svag uppkoppling försvårade molnbaserad övervakning. Genom att analysera data från flera sensorer ombord kunde systemet upptäcka tecken på problem i växellådan och upplysa föraren. När uppkopplingen återkom kunde information även skickas till den centrala övervakningen. Kunden namnges inte i det aktuella caset och resultaten är bolagets egna uppgifter. Andra användningsområden omfattar övervakning av fordonsflottor och tillverkningsprocesser.",
    "technology": "Edge AI betyder här att analys och AI-modeller körs nära datakällan, exempelvis på en industridator eller i en uppkopplad maskin. Stream Analyze Engine bearbetar dataströmmar lokalt, medan SA Studio används för att utveckla och distribuera modeller. På så sätt behöver inte hela den råa dataströmmen skickas vidare till ett centralt system. Beroende på tillämpning kan det minska behovet av överföring och ge snabbare respons även vid bristfällig uppkoppling. Tekniken kombinerar dataströmmar, statistisk analys, signalbehandling och maskininlärning. Det är ett konkret exempel på hur svensk forskning inom datavetenskap kan bli praktisk mjukvara för industrin.",
    "jobs": "Vid kontroll den 1 januari 2027 kunde ingen aktuell annonserad IT-tjänst hos Stream Analyze i Uppsala verifieras. Företagets officiella kontaktsida finns nedan; ingen separat karriärsida med aktuella annonser kunde bekräftas.",
    "market": {
      "title": "Börskollen – 30 december 2026",
      "paragraphs": [
        "Störst uppgång: Hexagon B +0,74 % till 109,20 kr, jämfört med 108,40 kr föregående handelsdag. Ingen specifik verifierad bolagsnyhet har identifierats som förklarar just dagens uppgång.",
        "Störst nedgång: Mycronic −1,25 % till 316,80 kr från 320,80 kr efter föregående handelsdags uppgång på 2,17 %. Ingen specifik verifierad bolagsnyhet förklarar dagens nedgång.",
        "Övriga i urvalet: Ericsson B +0,53 %, Sinch +0,09 %, Truecaller B −0,13 %, Sectra B −0,56 % och Pricer B −0,84 %. Avgränsningen är IT-kollens sju bevakade svenska techaktier noterade på Stockholmsbörsen, inte hela tekniksektorn. 30 december var börsårets sista handelsdag."
      ]
    },
    "sources": [
      {
        "label": "Stream Analyze – kontaktsida",
        "href": "https://www.streamanalyze.com/contact-us"
      },
      {
        "label": "Enea – pressmeddelande om omstrukturering, 30 december 2026",
        "href": "https://www.enea.com/sv/news/press-releases/enea-inleder-omstruktureringsprogram/"
      },
      {
        "label": "Placera – börsårets sista handelsdag och Eneas kursrörelse",
        "href": "https://www.placera.se/nyheter/borsaret-slutar-pa-plus-17-for-storbolagen-2026-12-30"
      },
      {
        "label": "Stream Analyze – företagets historik och forskningsbakgrund",
        "href": "https://www.streamanalyze.com/our-history"
      },
      {
        "label": "Uppsala universitet – forskning om parallell bearbetning av dataströmmar",
        "href": "https://www.it.uu.se/research/group/udbl/SCSQ.html"
      },
      {
        "label": "Allabolag – personaluppgifter i svenska bolagets bokslut 2024",
        "href": "https://www.allabolag.se/nyckeltal/stream-analyze-sweden-ab/uppsala/internet-konsulter-operat%C3%B6rer/2KG58LTI5YFHL"
      },
      {
        "label": "Hitta/Dun & Bradstreet – bolagsuppgifter och antal anställda",
        "href": "https://www.hitta.se/f%C3%B6retagsinformation/stream%2Banalyze%2Bsweden%2Bab/5590006481"
      },
      {
        "label": "Stream Analyze – investering och expansion under 2026",
        "href": "https://www.streamanalyze.com/stream-analyze-ab-blog/stream-analyze-secures-new-investment-from-moor-holding-and-brings-in-new-leadership-to-scale-edge-ai-globally"
      },
      {
        "label": "Stream Analyze – plattform, sensorer och Edge AI",
        "href": "https://www.streamanalyze.com/platform-overview"
      },
      {
        "label": "Stream Analyze – exempel på förebyggande underhåll i gruvlastare",
        "href": "https://www.streamanalyze.com/stories/increasing-uptime-in-mining-loaders"
      },
      {
        "label": "Stream Analyze – fordonsflottor och analys i realtid",
        "href": "https://www.streamanalyze.com/stories/enhancing-operational-efficiency-in-truck-fleet-management"
      },
      {
        "label": "Fordonskomponentgruppen – att hantera stora datamängder nära källan",
        "href": "https://www.fkg.se/se/aktuellt-nyheter/forsta-hjalpen-nar-datan-svammar-over"
      },
      {
        "label": "Stock Analysis – Hexagon B, historisk kursdata",
        "href": "https://stockanalysis.com/quote/sto/HEXA.B/history/"
      },
      {
        "label": "Stock Analysis – Mycronic, historisk kursdata",
        "href": "https://stockanalysis.com/quote/sto/MYCR/history/"
      },
      {
        "label": "Investing.com – Ericsson B, historisk kursdata",
        "href": "https://www.investing.com/equities/ericsson-b-historical-data"
      },
      {
        "label": "Investing.com – Sinch, historisk kursdata",
        "href": "https://www.investing.com/equities/clx-communications-ab-historical-data"
      },
      {
        "label": "Investing.com – Truecaller B, historisk kursdata",
        "href": "https://www.investing.com/equities/truecaller-ab-historical-data"
      },
      {
        "label": "Investing.com – Sectra B, historisk kursdata",
        "href": "https://www.investing.com/equities/sectra-ab-historical-data"
      },
      {
        "label": "Investing.com – Pricer B, historisk kursdata",
        "href": "https://uk.investing.com/equities/pricer-b-historical-data"
      }
    ],
    "image": assetUrl('assets/it-kollen/stream-analyze.png')
  },
];
// Start fetching the prism scene as the portfolio loads, before the intro needs it.
// Phones (and devices without WebGL) get a light CSS intro; only desktops load the 3D one.
const LITE_INTRO = typeof window !== 'undefined' && (window.matchMedia('(max-width: 760px)').matches || (() => {
  try { const c = document.createElement('canvas'); return !(c.getContext('webgl2') || c.getContext('webgl')); } catch { return true; }
})());
const prismSceneModule = LITE_INTRO ? null : import('./PrismScene.jsx');
const PrismScene = lazy(() => prismSceneModule || import('./PrismScene.jsx'));
// The intro plays once per visit (not again when coming back from the contact page).
let introSeen = false;
// The 3D desk loads in parallel with the intro so it is ready when the hero appears.
const deskSceneModule = import('./DeskScene.jsx');
const DeskScene = lazy(() => deskSceneModule);

const projects = [
  { n: '01', title: 'Aktivitetsträdgården', type: 'Community · Fullstack', image: assetUrl('assets/activity.gif'), poster: assetUrl('assets/posters/activity.png'), description: 'Skapa aktiviteter, bjud in vänner, dela information och håll koll på vilka som deltar. Byggd med .NET, React och MobX.' },
  { n: '02', title: 'FaceFinder AI', type: 'AI · Computer vision', image: assetUrl('assets/smartbrain.gif'), poster: assetUrl('assets/posters/smartbrain.png'), description: 'En app som använder Clarifais AI-modell för att hitta ansikten i bilder, med React i frontend och Node.js i backend.' },
  { n: '03', title: 'Robo Friends', type: 'React · AI', image: assetUrl('assets/roboapp.gif'), poster: assetUrl('assets/posters/roboapp.png'), description: 'En lekfull app som samlar och organiserar information från webben med hjälp av AI och en responsiv React-upplevelse.' },
  { n: '04', title: 'Ledra Lab', type: 'IT & AI · Innovation', image: assetUrl('assets/connection.gif'), poster: assetUrl('assets/posters/connection.png'), description: 'Ledras labb där vi testar nya idéer i skärningspunkten mellan AI, mjukvaruutveckling och digital design.' },
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); observer.unobserve(e.target); }
    }), { threshold: 0.18 });
    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

/* Light intro for phones: the same idea as the 3D one (a beam from the top-left corner that
   lights the words left → right), in plain CSS so it shows instantly. */
function LiteIntro({ onDone }) {
  const root = useRef(null);
  const title = useRef(null);
  useEffect(() => {
    const el = root.current, t = title.current;
    if (el && t) {
      const r = t.getBoundingClientRect();
      const y = r.top + r.height / 2;
      el.style.setProperty('--a0', `${Math.atan2(y, r.left - 10) * 180 / Math.PI}deg`);
      el.style.setProperty('--a1', `${Math.atan2(y, r.right + 30) * 180 / Math.PI}deg`);
      el.classList.add('run');
    }
    const timer = window.setTimeout(onDone, 3200);
    return () => window.clearTimeout(timer);
  }, [onDone]);
  return <div className="intro-lite" ref={root}>
    <span className="intro-lite-beam" aria-hidden="true"/>
    <div className="intro-lite-words">
      <div className="intro-lite-title" ref={title}>ledra</div>
      <div className="intro-lite-sub">Innovativa IT-lösningar</div>
    </div>
  </div>;
}

function Intro() {
  const [done, setDone] = useState(introSeen);
  const [mounted, setMounted] = useState(!introSeen);
  const [ready, setReady] = useState(false);
  const [sweep, setSweep] = useState(0);
  useEffect(() => {
    // Give up on the intro if the 3D scene never manages to load.
    const loadTimer = window.setTimeout(() => setDone(true), 15000);
    return () => window.clearTimeout(loadTimer);
  }, []);
  useEffect(() => {
    if (!ready) return undefined;
    // Once the scene runs, the sweep + hold takes ~4.5 s; never block the page longer than this.
    const safetyTimer = window.setTimeout(() => setDone(true), 9000);
    return () => window.clearTimeout(safetyTimer);
  }, [ready]);
  useEffect(() => {
    if (!ready || sweep < 1) return undefined;
    // Keep the fully lit title on screen for 1 s after the beam has passed.
    const timer = window.setTimeout(() => setDone(true), 1000);
    return () => window.clearTimeout(timer);
  }, [ready, sweep]);
  const finish = React.useCallback(() => setDone(true), []);
  useEffect(() => {
    if (!done) return undefined;
    introSeen = true;
    const timer = window.setTimeout(() => setMounted(false), 900);
    return () => window.clearTimeout(timer);
  }, [done]);
  if (!mounted) return null;
  return <div className={`intro${done ? ' intro-done' : ''}`}>
    <div className="intro-grid" />
    {LITE_INTRO
      ? <LiteIntro onDone={finish}/>
      : <Suspense fallback={null}><PrismScene onReady={() => setReady(true)} onProgress={setSweep}/></Suspense>}
    <div className="intro-note">LEDRA&nbsp; · &nbsp;STAY ONE STEP AHEAD</div>
    <div className="intro-progress"><i style={{ transform: `scaleX(${sweep})` }}/></div>
  </div>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const links = [['Tjänster', '#tjanster'], ['Case', '#projects'], ['Om Ledra', '#about'], ['IT-kollen', '#/it-kollen'], ['Insikter', '#insikter']];
  return <header className="nav nav-fixed" data-nav><a className="brand" href="#top" aria-label="Ledra startsida"><LedraMark/><span>ledra</span></a>
    <nav className={open ? 'nav-links open' : 'nav-links'}>{links.map(([name, href]) => <a onClick={() => setOpen(false)} href={href} key={name}>{name}</a>)}<a className="nav-contact" onClick={() => setOpen(false)} href={contactUrl}>Kontakt <ArrowUpRight size={15}/></a></nav>
    <button className="menu-button" onClick={() => setOpen(!open)} aria-label={open ? 'Stäng meny' : 'Öppna meny'}>{open ? <X/> : <Menu/>}</button>
  </header>;
}

function LedraMark({ size = 30 }) {
  return <svg className="ledra-mark" width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
    <rect width="48" height="48" rx="13" fill="#2726EF"/>
    <path d="M12 37 C12 25 30 30 30 17" fill="none" stroke="#F4F2EC" strokeWidth="4.5" strokeLinecap="round"/>
    <circle cx="32.5" cy="12.5" r="4.5" fill="#D6FA52"/>
  </svg>;
}

const LEDRA_FILM = { sources: [[assetUrl('assets/ledra-intro.webm'), 'video/webm'], [assetUrl('assets/ledra-intro.mp4'), 'video/mp4']], poster: assetUrl('assets/ledra-intro-poster.jpg'), label: 'Ledra – Stay one step ahead', aspect: '600 / 560' };
function VideoModal({ onClose, film = LEDRA_FILM }) {
  const closeButton = useRef(null);
  const audio = useRef(null);
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(false);
  // a film with its own sound track plays that; the others get song.mp3 on top
  const soundOf = () => (film.sound ? videoRef.current : audio.current);
  useEffect(() => {
    const onKeyDown = event => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKeyDown);
    // lock page scroll while the video has focus
    const html = document.documentElement;
    const scrollbar = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, padding: document.body.style.paddingRight };
    html.style.overflow = 'hidden';
    document.body.style.paddingRight = `${scrollbar}px`;
    closeButton.current?.focus();
    // opening came from a click, so the browser allows sound; fall back to muted if not
    const sound = soundOf();
    if (sound) {
      sound.muted = false;
      sound.play().catch(() => { sound.muted = true; sound.play().catch(() => {}); setMuted(true); });
    }
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      html.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.padding;
    };
  }, [onClose]);
  const toggleSound = () => {
    const el = soundOf();
    if (!el) return;
    if (muted) { el.muted = false; el.play().catch(() => {}); setMuted(false); }
    else { el.muted = true; setMuted(true); }
  };
  return <div className="video-modal" role="dialog" aria-modal="true" aria-label="Förstorad animation" onClick={onClose}>
    <button ref={closeButton} className="video-modal-close" onClick={onClose} aria-label="Stäng animationen"><X size={24}/></button>
    <div className="video-modal-frame" style={{ aspectRatio: film.aspect, width: film.aspect === '600 / 338' || film.aspect === '16 / 9' ? 'min(1180px,100%)' : undefined }} onClick={event => event.stopPropagation()}>
      {film.sound
        ? <video ref={videoRef} loop playsInline poster={film.poster} aria-label={film.label}>
            {film.sources.map(([src, type]) => <source key={src} src={src} type={type}/>)}
          </video>
        : <video autoPlay muted loop playsInline poster={film.poster} aria-label={film.label}>
            {film.sources.map(([src, type]) => <source key={src} src={src} type={type}/>)}
          </video>}
      {!film.sound && <audio ref={audio} src={assetUrl('assets/song.mp3')} loop preload="auto"/>}
      <button className="video-modal-sound" onClick={toggleSound} aria-label={muted ? 'Slå på ljud' : 'Stäng av ljud'} aria-pressed={!muted}>
        {muted ? <VolumeX size={22}/> : <Volume2 size={22}/>}
      </button>
    </div>
  </div>;
}

function Computer() {
  const [large, setLarge] = useState(false);
  const [supportsWebGL] = useState(() => {
    try { const canvas = document.createElement('canvas'); return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl')); }
    catch { return false; }
  });
  const close = React.useCallback(() => setLarge(false), []);
  return <div className="computer-scene desk-scene">
    {supportsWebGL ? <Suspense fallback={<div className="desk-loading"><img src={assetUrl('assets/ledra-intro-poster.jpg')} alt=""/><span>LADDAR SKRIVBORDET…</span></div>}>
      <DeskScene onOpen={() => setLarge(true)} paused={large}/>
    </Suspense> : <img className="desk-fallback" src={assetUrl('assets/ledra-intro-poster.jpg')} alt="Ledras film på en retrodatorskärm"/>}
    {large && createPortal(<VideoModal onClose={close}/>, document.body)}
  </div>;
}

const problems = [
  { title: 'Gamla system som bromsar', text: 'Vi moderniserar och flyttar er till molnet, utan att verksamheten stannar.', icon: Server, href: '#modernisering' },
  { title: 'AI utan plan', text: 'Vi hittar var AI faktiskt gör nytta hos er och bygger det, från idé till drift.', icon: Sparkles, href: '#ai' },
  { title: 'För få utvecklare', text: 'Våra konsulter kliver in i ert team och levererar från dag ett.', icon: Users, href: '#konsulter' },
  { title: 'Drift och säkerhet som oroar', text: 'Stabil drift, övervakning och säkerhet, så att ni kan fokusera på kunderna.', icon: ShieldCheck, href: '#moln' },
];


const MEDIA_FILM = { sources: [[assetUrl('assets/hero1.webm'), 'video/webm'], [assetUrl('assets/hero1.mp4'), 'video/mp4']], poster: assetUrl('assets/hero1-poster.jpg'), label: 'Ledra i praktiken', aspect: '600 / 338' };

/* Full-screen film that zooms out into the Ledra logo while you scroll (see MediaReveal.jsx). */
function Media() {
  const [open, setOpen] = useState(false);
  const close = React.useCallback(() => setOpen(false), []);
  return <>
    <MediaReveal sources={MEDIA_FILM.sources} poster={MEDIA_FILM.poster} label={MEDIA_FILM.label} onOpen={() => setOpen(true)}/>
    {open && createPortal(<VideoModal onClose={close} film={MEDIA_FILM}/>, document.body)}
  </>;
}

const SOLUTION_FILM = { sources: [[assetUrl('assets/ledra-solution.mp4'), 'video/mp4']], poster: assetUrl('assets/ledra-solution-poster.jpg'), label: 'Ledras introduktionsfilm: så löser vi det', aspect: '16 / 9', sound: true };

// a rounded rectangle as an SVG path, for clip-path: path(...)
const roundRectPath = (x, y, w, h, r) => {
  r = Math.max(0, Math.min(r, w / 2, h / 2));
  return `M${x + r},${y}H${x + w - r}A${r},${r} 0 0 1 ${x + w},${y + r}V${y + h - r}A${r},${r} 0 0 1 ${x + w - r},${y + h}H${x + r}A${r},${r} 0 0 1 ${x},${y + h - r}V${y + r}A${r},${r} 0 0 1 ${x + r},${y}Z`;
};
const lerpNum = (a, b, k) => a + (b - a) * k;
const clampUnit = v => Math.min(1, Math.max(0, v));
const easeOut3 = x => 1 - Math.pow(1 - x, 3);

/* The four problems Ledra solves – own section right after the film.
   On desktop the Ledra film first covers all four cards as one big card (muted, looping).
   While you scroll (no pinning: --solution comes from scrollFx.js), the film splits into four
   tiles that slide apart onto the cards and fades away, and the cards appear. Click = big with sound.
   Phones and reduced motion: the film is a normal card above the four cards. */
function Problems() {
  const stage = useRef(null);
  const filmButton = useRef(null);
  const video = useRef(null);
  const [open, setOpen] = useState(false);
  const close = React.useCallback(() => setOpen(false), []);
  const [reduced] = useState(() => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [fx] = useState(() => typeof window !== 'undefined' && !reduced && !window.matchMedia('(max-width: 760px)').matches);

  // muted autoplay only while the film can be seen
  useEffect(() => {
    const v = video.current;
    if (!v || reduced) return;
    v.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !v.__hidden) v.play().catch(() => {}); else v.pause();
    }, { threshold: .15 });
    observer.observe(v);
    return () => observer.disconnect();
  }, [reduced]);

  // the morph from one film card into four problem cards, driven by scroll progress p (0 → 1)
  useEffect(() => {
    const el = stage.current, button = filmButton.current, v = video.current;
    if (!fx || !el || !button) return;
    const cards = [...el.querySelectorAll('.problem-card')];
    const track = el.closest('[data-solution]');
    if (!track) return;
    track.__solution = raw => {
      // the stage is pinned while raw goes 0 → 1: the film plays alone first, then splits
      const p = clampUnit((raw - .3) / .62);
      const box = el.getBoundingClientRect();
      const rects = cards.map(card => { const b = card.getBoundingClientRect(); return [b.left - box.left, b.top - box.top, b.width, b.height]; });
      const midX = (rects[0][0] + rects[0][2] + rects[1][0]) / 2;
      const midY = (rects[0][1] + rects[0][3] + rects[2][1]) / 2;
      const split = easeOut3(clampUnit(p / .5));
      const path = rects.map(([x, y, w, h], i) => {
        const col = i % 2, row = i > 1 ? 1 : 0;
        const sx = col ? midX : 0, sy = row ? midY : 0;
        const sw = (col ? box.width : midX) - sx, sh = (row ? box.height : midY) - sy;
        return roundRectPath(lerpNum(sx, x, split), lerpNum(sy, y, split), lerpNum(sw, w, split), lerpNum(sh, h, split), lerpNum(4, 20, split));
      }).join('');
      button.style.clipPath = `path('${path}')`;
      const fade = easeOut3(clampUnit((p - .5) / .35));
      button.style.opacity = (1 - fade).toFixed(3);
      const done = fade > .6;
      button.classList.toggle('is-done', done);
      button.tabIndex = done ? -1 : 0;
      cards.forEach((card, i) => { card.style.opacity = easeOut3(clampUnit((p - .45 - i * .05) / .35)).toFixed(3); });
      if (v) {
        const hide = fade >= 1;
        if (hide !== Boolean(v.__hidden)) { v.__hidden = hide; if (hide) v.pause(); else v.play().catch(() => {}); }
      }
    };
    return () => { delete track.__solution; };
  }, [fx]);

  const film = <button ref={filmButton} type="button" className={fx ? 'solution-film' : 'solution-film is-static'} onClick={() => setOpen(true)} aria-label="Spela Ledras introduktionsfilm med ljud">
    <video ref={video} muted loop playsInline preload="metadata" poster={SOLUTION_FILM.poster} aria-hidden="true">
      {SOLUTION_FILM.sources.map(([src, type]) => <source key={src} src={src} type={type}/>)}
    </video>
    <span className="solution-hint"><i><Volume2 size={16}/></i>Se filmen med ljud</span>
  </button>;

  return <section id="problem" className="problems section-pad" aria-labelledby="problems-title">
    <div className="problems-head reveal">
      <div className="eyebrow"><i/> DET HÄR LÖSER VI</div>
      <h2 id="problems-title">Det som bromsar er<span className="accent">,</span><br/>löser vi.</h2>
      <p>Fyra vanliga hinder hos företag och organisationer, och hur Ledra hjälper er förbi dem.</p>
    </div>
    <div className={fx ? 'solution-track is-fx' : 'solution-track'} data-solution={fx ? '' : undefined}><div className="solution-sticky">
    <div ref={stage} className={fx ? 'solution-stage is-fx' : 'solution-stage'}>
      {!fx && film}
      <ol className="problem-grid">
        {problems.map((item, index) => <li key={item.title} className={fx ? 'problem-card' : 'problem-card reveal'} style={{ '--delay': `${index * 90}ms` }}>
          <div className="problem-card-top"><span className="problem-icon"><item.icon size={26}/></span><span className="problem-number">0{index + 1}</span></div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
          <a href={item.href}>Så löser vi det <ArrowUpRight size={16}/></a>
        </li>)}
      </ol>
      {fx && film}
    </div>
    </div>{fx && <div className="solution-spacer" aria-hidden="true"/>}</div>
    {open && createPortal(<VideoModal onClose={close} film={SOLUTION_FILM}/>, document.body)}
  </section>;
}

function Marquee({ reverse = false, items }) {
  return <div className={`marquee ${reverse ? 'reverse' : ''}`} tabIndex={0} aria-label="Rullande lista, fokusera för att pausa"><div className="marquee-track">{Array.from({length: 4}, (_,i) => <span className="marquee-set" key={i} aria-hidden={i > 0}>{items.map((item,index) => <span key={`${item}-${index}`}>{item}<b>✳</b></span>)}</span>)}</div></div>;
}

const services = [
  { id: 'modernisering', title: 'Systemmodernisering', text: 'Vi tar era äldre system till modern teknik och molnet, steg för steg och utan stopp.', icon: Server, size: 'large' },
  { id: 'ai', title: 'AI-implementering', text: 'Från idé till fungerande AI-lösning: assistenter, automatisering och smart sökning i er egen data.', icon: Sparkles, size: 'large' },
  { id: 'konsulter', title: 'IT-konsulter', text: 'Erfarna utvecklare som förstärker ert team.', icon: Users },
  { id: 'moln', title: 'Molnmigrering och DevOps', text: 'Docker, Kubernetes och Azure, med automatiska leveranser.', icon: Cloud },
  { id: 'kod', title: 'Kodöversättning', text: 'Äldre kod blir modern kod med AI-stöd och tester.', icon: Code2 },
  { id: 'dokumentation', title: 'Systemdokumentation', text: 'Vi läser ert system och tar fram tydlig dokumentation.', icon: FileText },
];

function ProjectCard({ project }) {
  const [playing, setPlaying] = useState(false);
  return <article className="project-card reveal" onPointerEnter={() => setPlaying(true)} onPointerLeave={() => setPlaying(false)}>
    <div className="project-visual"><img src={playing ? project.image : project.poster} alt={`${project.title} — projektdemo`} loading="lazy"/><span className="project-kind">PROJECT&nbsp; {project.n}</span><span className="hover-play">{playing ? 'ANIMATION ↗' : 'HOVER TO PLAY ↗'}</span></div>
    <div className="project-info"><span className="project-type">{project.type}</span><h3>{project.title}</h3><p>{project.description}</p><a href={contactUrl} aria-label={`Fråga om ${project.title}`}><ArrowUpRight size={17}/></a></div>
  </article>;
}

/* Text that "writes itself": each word goes from grey to white as you scroll (see scrollFx.js). */
function ScrollWords({ text, className = '', as: Tag = 'p' }) {
  const words = text.split(' ');
  return <Tag className={`scroll-words ${className}`} data-scroll-words>
    <span className="visually-hidden">{text}</span>
    {words.map((word, i) => <span key={i} className="scroll-word" aria-hidden="true">{word}{i < words.length - 1 ? ' ' : ''}</span>)}
  </Tag>;
}

const ABOUT_TEXT = 'Teknik ska inte bromsa er. Den ska ge er ett försprång. Ledra startades i Uppsala för att hjälpa företag att modernisera det som håller dem tillbaka och använda AI där det faktiskt gör skillnad. Vi kombinerar erfarenhet från bank, myndighet, sjukvård och telekom med ny teknik, och vi stannar tills det fungerar i drift.';

const isContactRoute = () => window.location.hash === '#/contact';
const itKollenRoute = () => {
  const hashRoute = window.location.hash.replace(/^#\/?/, '');
  const pathRoute = window.location.pathname.replace(/^\/+|\/+$/g, '');
  return hashRoute.startsWith('it-kollen') ? hashRoute : pathRoute.startsWith('it-kollen') ? pathRoute : '';
};

function ItKollenMark({ compact = false }) {
  return <span className={compact ? 'itk-mark compact' : 'itk-mark'} aria-hidden="true"><span>IT</span><i/></span>;
}

function ItKollenPage({ articleSlug = '' }) {
  const article = itKollenArticles.find(item => item.slug === articleSlug);
  const sortedArticles = [...itKollenArticles].sort((a, b) => b.date.localeCompare(a.date));
  const latest = sortedArticles[0];
  const articleHref = slug => `#/it-kollen/${slug}`;

  return <main className="itk-page">
    <header className="itk-nav">
      <a className="itk-brand" href={BASE_URL}><ItKollenMark/><span>IT-kollen</span></a>
      <nav><a href={`${BASE_URL}#top`}>Ledra</a><a href="https://www.linkedin.com/groups/40610781/" target="_blank" rel="noreferrer">LinkedIn <ExternalLink size={14}/></a></nav>
    </header>
    {article ? <article className="itk-article">
      <a className="itk-back" href="#/it-kollen"><ArrowLeft size={16}/> Alla inlägg</a>
      <div className="itk-article-meta"><span>{article.category}</span><span><CalendarDays size={15}/> {new Date(`${article.date}T12:00:00`).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
      <h1>{article.title}</h1>
      <p className="itk-deck">{article.summary}</p>
      <img className="itk-article-image" src={article.image} alt={`${article.company} – ${article.title}`}/>
      <div className="itk-article-layout">
        <div className="itk-article-copy">
          <Section title="IT-nyheten">{article.lead}</Section>
          <Section title="Företagets historik">{article.history}</Section>
          <Section title="Produkter och erbjudande">{article.products}</Section>
          <Section title="Tekniken bakom">{article.technology}</Section>
          <Section title="Aktuella jobb"><>{article.jobs} <a href={article.sources[0].href} target="_blank" rel="noreferrer">Se aktuella möjligheter <ExternalLink size={14}/></a></></Section>
          {article.market && <Section title={article.market.title} paragraphs={article.market.paragraphs}/>}
          <section className="itk-sources"><h2>Källor</h2><ul>{article.sources.map(source => <li key={source.href}><a href={source.href} target="_blank" rel="noreferrer">{source.label} <ExternalLink size={14}/></a></li>)}</ul></section>
        </div>
        <aside className="itk-share"><span>Dela inlägget</span><a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`${window.location.origin}${window.location.pathname}#/it-kollen/${article.slug}`)}`} target="_blank" rel="noreferrer"><Linkedin size={18}/> Dela på LinkedIn</a></aside>
      </div>
    </article> : <>
      <section className="itk-hero">
        <div><div className="itk-eyebrow"><i/> TEKNIK I HELA SVERIGE · UPPSALA</div><h1>IT-kollen<span>.</span></h1><p>Aktuella IT-nyheter, svenska teknikföretag och människorna som bygger framtidens digitala Sverige.</p><a className="itk-link-button" href="https://www.linkedin.com/groups/40610781/" target="_blank" rel="noreferrer">Följ gruppen på LinkedIn <ArrowUpRight size={17}/></a></div>
        <div className="itk-hero-badge"><ItKollenMark/><strong>Tech i hela Sverige</strong><span>3 inlägg i veckan</span></div>
      </section>
      <section className="itk-content" aria-labelledby="itk-latest-title">
        <div className="itk-section-heading"><div><div className="itk-eyebrow"><i/> SENAST PUBLICERAT</div><h2 id="itk-latest-title">Det senaste<span>.</span></h2></div><p>Fördjupningar om bolag, teknik och jobben som formar svensk IT.</p></div>
        {latest && <a className="itk-feature-card" href={articleHref(latest.slug)}><img src={latest.image} alt=""/><div className="itk-feature-body"><div className="itk-article-meta"><span>{latest.category}</span><span><CalendarDays size={15}/> {new Date(`${latest.date}T12:00:00`).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div><h3>{latest.title}</h3><p>{latest.summary}</p><span className="itk-read">Läs mer <ArrowUpRight size={17}/></span></div></a>}
      </section>
      <section className="itk-archive"><div className="itk-section-heading"><div><div className="itk-eyebrow"><i/> ARKIV</div><h2>Alla inlägg<span>.</span></h2></div><p>Äldre nyheter och företagsporträtt från IT-kollen.</p></div><div className="itk-archive-grid">{sortedArticles.map(item => <a className="itk-archive-card" href={articleHref(item.slug)} key={item.slug}><img src={item.image} alt=""/><div><div className="itk-article-meta"><span>{item.category}</span><span>{new Date(`${item.date}T12:00:00`).toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' })}</span></div><span className="itk-archive-company">Företag · {item.company}</span><h3>{item.title}</h3><p className="itk-archive-summary">{item.summary}</p><span className="itk-read">Läs mer <ArrowUpRight size={16}/></span></div></a>)}</div></section>
    </>}
    <footer className="itk-footer"><span><ItKollenMark compact/> IT-kollen</span><span>En del av <a href={BASE_URL}>Ledra</a> · Uppsala</span><a href="https://www.linkedin.com/groups/40610781/" target="_blank" rel="noreferrer">LinkedIn-gruppen <ArrowUpRight size={14}/></a></footer>
  </main>;
}

function Section({ title, children, paragraphs }) { return <section className="itk-copy-section"><h2>{title}</h2>{paragraphs ? paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>) : <p>{children}</p>}</section>; }

/* Router: GitHub Pages serves one file, so the contact page lives at #/contact.
   Clicking a link only changes the hash, so we listen for hashchange and re-render. */
function App() {
  const [contact, setContact] = useState(isContactRoute);
  const [itKollen, setItKollen] = useState(itKollenRoute);
  useEffect(() => {
    const onHash = () => {
      const next = isContactRoute();
      setContact(next);
      setItKollen(itKollenRoute());
      if (next) window.scrollTo(0, 0);
      else {
        // back on the home page: jump to the section in the hash (e.g. #contact), once it exists
        const id = window.location.hash.slice(1);
        requestAnimationFrame(() => requestAnimationFrame(() => {
          const target = id && document.getElementById(id);
          if (target) target.scrollIntoView(); else if (!id) window.scrollTo(0, 0);
        }));
      }
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  if (contact) return <Suspense fallback={<div className="route-loading">LADDAR KONTAKTSIDAN…</div>}><ContactPage/></Suspense>;
  if (itKollen) return <ItKollenPage articleSlug={itKollen.split('/')[1] || ''}/>;
  return <Home/>;
}

function Home() {
  useReveal();
  useScrollFx();
  return <>
    <Intro/><Nav/>
    <main id="top">
      <section className="hero theme-blue">
        <div className="hero-copy"><div className="eyebrow"><i/> LEDRA · IT &amp; AI · UPPSALA</div>
          <h1>Stay one step <span className="hero-accent">ahead.</span></h1>
          <p>IT-konsulter och AI-lösningar som moderniserar era system – från idé till drift.</p>
          <ul className="hero-chips" aria-label="Ledras tjänster">{['Systemmodernisering','AI-implementering','Molnmigrering','IT-konsulter'].map(item=><li key={item}>{item}</li>)}</ul>
          <div className="hero-actions">
            <a className="hero-cta" href={contactUrl}>Boka ett samtal <ArrowUpRight size={17}/></a>
            <a className="round-link" href="#projects"><span>Utforska våra projekt</span><i><ArrowDown size={17}/></i></a>
          </div>
          <div className="hero-trust">10+ års erfarenhet från bank, myndighet, sjukvård och telekom <span>[BEKRÄFTA]</span></div>
        </div>
        <Computer/>
        <div className="hero-index"><span>01 / 04</span><span>SCROLL TO EXPLORE ↓</span></div>
      </section>
      <Marquee items={['Systemmodernisering','AI-implementering','Molnmigrering','IT-konsulter','DevOps & drift','Kodöversättning','Systemdokumentation','IT-säkerhet']}/>
      <Media/>
      <Problems/>
      <section id="tjanster" className="services tilt-section section-pad">
        <div className="section-head reveal"><div><div className="eyebrow">VAD VI HJÄLPER ER MED</div><h2>Tjänster<span className="accent">.</span></h2></div><p>Från första kartläggning till lösningar som fungerar i vardagen.</p></div>
        <div className="service-grid">{services.map(({id,title,text,icon:Icon,size})=><article id={id} className={`service-card ${size||''} reveal`} key={id}><Icon size={22}/><span className="service-number">LEDRA · 0{services.findIndex(item=>item.id===id)+1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="projects" className="projects tilt-section" aria-labelledby="projects-title">
        <div className="projects-track" data-scatter>
          <div className="projects-sticky">
            <div className="section-head projects-head"><div><div className="eyebrow">UTVALDA PROJEKT</div><h2 id="projects-title">Case &amp; projekt<span className="accent">.</span></h2></div><p>Exempel på digitala produkter och prototyper.<br/>Inga kundresultat är angivna här.</p></div>
            <div className="project-stage">
              {projects.map((project, i) => {
                const n = projects.length;
                // scattered end position (in card widths/heights) and a loose pile at the start
                const spread = n > 1 ? (i - (n - 1) / 2) * 1.24 : 0;
                const style = {
                  '--tx0': ((i - (n - 1) / 2) * .07).toFixed(3), '--tx': spread.toFixed(3),
                  '--ty': ([-.2, .16, -.12, .22, -.18, .1][i % 6]).toString(),
                  '--r0': '0', '--r': '0',
                  '--bob': `${5.4 + (i % 3) * .9}s`, '--bob-delay': `${-i * 1.3}s`, zIndex: n - Math.abs(Math.round(spread)),
                };
                return <div className="project-slot" style={style} key={project.n}><div className="project-float"><div className="project-bob"><ProjectCard project={project}/></div></div></div>;
              })}
            </div>
          </div>
        </div>
      </section>
      <LatestItKollen/>
      <section id="about" className="about tilt-section section-pad" aria-labelledby="about-title">
        <div className="about-layout">
          <div className="about-copy">
            <div className="eyebrow"><i/> OM LEDRA · UPPSALA</div>
            <h2 id="about-title" className="visually-hidden">Om Ledra</h2>
            <ScrollWords className="about-manifesto" text={ABOUT_TEXT}/>
            <div className="about-founder reveal">
              <span className="about-founder-mark" aria-hidden="true"><LedraMark size={34}/></span>
              <p><b>Max Ali</b>, grundare<br/><span>Civilingenjör i teknisk fysik</span></p>
              <a href="https://www.linkedin.com/in/alimax/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={15}/></a>
            </div>
          </div>
          <div className="about-mark" aria-hidden="true">
            <Suspense fallback={null}><AboutMark/></Suspense>
          </div>
        </div>
        <div className="about-bottom"><span>TRYGGT OCH KONKRET</span><Sparkles size={17}/><span>FRÅN IDÉ TILL DRIFT</span><span>UPPSALA, SE</span></div>
      </section>
      <Marquee reverse items={['Ett steg före','Från idé till drift','Ett team, hela stacken','Ingen jargong','Byggt i Uppsala']}/>
      <section id="arbetssatt" className="process section-pad"><div className="section-head reveal"><div><div className="eyebrow">ETT TYDLIGT SAMARBETE</div><h2>Så jobbar vi<span className="accent">.</span></h2></div><p>Ni vet vad som händer och varför, genom hela arbetet.</p></div><ol className="process-steps">{[['Kartlägg','Vi förstår era system, mål och förutsättningar.'],['Planera','Vi tar fram en tydlig plan, prioriterad efter nytta.'],['Bygg','Vi utvecklar i korta steg och visar arbetet löpande.'],['Driv och förbättra','Vi hjälper lösningen att fungera i drift och tar nästa steg tillsammans.']].map(([title,text],i)=><li className="reveal" key={title}><span>0{i+1}</span><h3>{title}</h3><p>{text}</p></li>)}</ol></section>
      <section id="insikter" className="expertise tilt-section section-pad"><div className="eyebrow">TEKNIK SOM MODERNISERAR</div><h2>Insikter<span className="accent">.</span></h2><p>Teknikval ska lösa verkliga problem. Här är några områden vi arbetar med.</p><div className="skill-grid">{['Docker','Kubernetes','Azure','.NET','AI, LLM & RAG','Kodöversättning med AI','IT-säkerhet','Observability'].map((skill,i)=><div className="skill reveal" key={skill}><span>0{i+1}</span><b>{skill}</b></div>)}</div></section>
      <section id="contact" className="contact tilt-section section-pad"><div className="contact-orb"/><div className="eyebrow">LEDRA · UPPSALA</div><h2>Redo att ligga<br/><em>ett steg före?</em></h2><div className="contact-bottom"><p>Berätta vad som bromsar er eller vad ni vill utveckla.<br/>Vi börjar med ett samtal.</p><a href={contactUrl} className="contact-button">Boka ett kostnadsfritt samtal <ArrowUpRight size={18}/></a></div></section>
    </main>
    <footer><a className="brand" href="#top" aria-label="Ledra"><LedraMark size={26}/><span>ledra</span></a><span>© 2026 LEDRA · UPPSALA</span><nav aria-label="Sidfot"><a href="#tjanster">TJÄNSTER</a><a href="#projects">PROJEKT</a><a href="#/it-kollen">IT-KOLLEN</a><a href="#insikter">INSIKTER</a><a href={contactUrl}>KONTAKT</a></nav><a href="#top">TILL SIDANS BÖRJAN ↑</a></footer>
  </>;
}

function LatestItKollen() {
  const item = [...itKollenArticles].sort((a, b) => b.date.localeCompare(a.date))[0];
  if (!item) return null;
  return <section className="home-itk" aria-labelledby="home-itk-title">
    <div className="home-itk-intro"><div className="itk-eyebrow"><i/> IT-KOLLEN · TECH I HELA SVERIGE</div><h2 id="home-itk-title">Det händer i svensk IT<span>.</span></h2><p>Tre gånger i veckan: nyheter, företag och teknik med Uppsala som utgångspunkt.</p><a className="itk-text-link" href="#/it-kollen">Besök IT-kollen <ArrowUpRight size={16}/></a></div>
    <a className="home-itk-card" href={`#/it-kollen/${item.slug}`}><img src={item.image} alt=""/><div><div className="itk-article-meta"><span>{item.category}</span><span>{new Date(`${item.date}T12:00:00`).toLocaleDateString('sv-SE', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div><h3>{item.title}</h3><p>{item.summary}</p><span className="itk-read">Läs mer <ArrowUpRight size={16}/></span></div></a>
  </section>;
}

export default App;
