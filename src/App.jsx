import React, { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowDown, ArrowUpRight, Menu, X, Sparkles, Volume2, VolumeX, Server, Users, ShieldCheck, Cloud, Code2, FileText } from 'lucide-react';
import MediaReveal from './MediaReveal.jsx';
import { useScrollFx } from './scrollFx.js';
import { assetUrl, contactUrl } from './paths.js';
const ContactPage = lazy(() => import('./ContactPage.jsx'));
const AboutMark = lazy(() => import('./AboutMark.jsx'));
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
  const links = [['Tjänster', '#tjanster'], ['Case', '#projects'], ['Om Ledra', '#about'], ['Insikter', '#insikter']];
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
  const [muted, setMuted] = useState(false);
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
    audio.current?.play().catch(() => setMuted(true));
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      html.style.overflow = prev.overflow;
      document.body.style.paddingRight = prev.padding;
    };
  }, [onClose]);
  const toggleSound = () => {
    const el = audio.current;
    if (!el) return;
    if (muted) { el.muted = false; el.play().catch(() => {}); setMuted(false); }
    else { el.muted = true; setMuted(true); }
  };
  return <div className="video-modal" role="dialog" aria-modal="true" aria-label="Förstorad animation" onClick={onClose}>
    <button ref={closeButton} className="video-modal-close" onClick={onClose} aria-label="Stäng animationen"><X size={24}/></button>
    <div className="video-modal-frame" style={{ aspectRatio: film.aspect, width: film.aspect === '600 / 338' ? 'min(1180px,100%)' : undefined }} onClick={event => event.stopPropagation()}>
      <video autoPlay muted loop playsInline poster={film.poster} aria-label={film.label}>
        {film.sources.map(([src, type]) => <source key={src} src={src} type={type}/>)}
      </video>
      <audio ref={audio} src={assetUrl('assets/song.mp3')} loop preload="auto"/>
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

/* The four problems Ledra solves – own section right after the film. */
function Problems() {
  return <section id="problem" className="problems section-pad" aria-labelledby="problems-title">
    <div className="problems-head reveal">
      <div className="eyebrow"><i/> DET HÄR LÖSER VI</div>
      <h2 id="problems-title">Det som bromsar er<span className="accent">,</span><br/>löser vi.</h2>
      <p>Fyra vanliga hinder hos företag och organisationer, och hur Ledra hjälper er förbi dem.</p>
    </div>
    <ol className="problem-grid">
      {problems.map((item, index) => <li key={item.title} className="problem-card reveal" style={{ '--delay': `${index * 90}ms` }}>
        <div className="problem-card-top"><span className="problem-icon"><item.icon size={26}/></span><span className="problem-number">0{index + 1}</span></div>
        <h3>{item.title}</h3>
        <p>{item.text}</p>
        <a href={item.href}>Så löser vi det <ArrowUpRight size={16}/></a>
      </li>)}
    </ol>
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

/* Router: GitHub Pages serves one file, so the contact page lives at #/contact.
   Clicking a link only changes the hash, so we listen for hashchange and re-render. */
function App() {
  const [contact, setContact] = useState(isContactRoute);
  useEffect(() => {
    const onHash = () => {
      const next = isContactRoute();
      setContact(next);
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
    <footer><a className="brand" href="#top" aria-label="Ledra"><LedraMark size={26}/><span>ledra</span></a><span>© 2026 LEDRA · UPPSALA</span><nav aria-label="Sidfot"><a href="#tjanster">TJÄNSTER</a><a href="#projects">PROJEKT</a><a href="#insikter">INSIKTER</a><a href={contactUrl}>KONTAKT</a></nav><a href="#top">TILL SIDANS BÖRJAN ↑</a></footer>
  </>;
}

export default App;
