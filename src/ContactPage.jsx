import React from 'react';
import { ArrowLeft, ArrowUpRight, MoveUpRight } from 'lucide-react';
import EarthGlobe from './EarthGlobe.jsx';
import { BASE_URL } from './paths.js';

export default function ContactPage() {
  return <main className="contact-page">
    <header className="contact-nav"><a className="contact-back" href={`${BASE_URL}#contact`}><ArrowLeft size={16}/> Tillbaka</a><a className="brand" href={BASE_URL} aria-label="Ledra startsida"><svg width="28" height="28" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="13" fill="#2726EF"/><path d="M12 37 C12 25 30 30 30 17" fill="none" stroke="#F4F2EC" strokeWidth="4.5" strokeLinecap="round"/><circle cx="32.5" cy="12.5" r="4.5" fill="#D6FA52"/></svg><span>ledra</span></a><span className="contact-nav-note">MAXAI & INNOVATION · UPPSALA</span></header>
    <section className="contact-layout">
      <div className="contact-visual"><div className="contact-kicker"><i/> LET’S CONNECT</div><h1>Good ideas<br/>start with<br/><em>a hello.</em></h1><p>Berätta vad du funderar på. Jag återkommer så snart jag kan.</p><EarthGlobe/><a className="contact-social" href="https://www.linkedin.com/in/alimax/" target="_blank" rel="noreferrer">Or find me on LinkedIn <MoveUpRight size={15}/></a></div>
      <div className="contact-form-wrap"><div className="form-heading"><span>01 — 04</span><span>NEW PROJECT / HELLO</span></div><h2>Let’s talk.</h2>
        <form className="contact-form" action="https://formspree.io/f/mknldvjz" method="POST">
          <label>NAME<input name="first" type="text" placeholder="Ditt namn" autoComplete="name" required/></label>
          <label>EMAIL<input name="email" type="email" placeholder="namn@företag.se" autoComplete="email" required/></label>
          <label>PHONE <span className="optional">OPTIONAL</span><input name="phone" type="tel" placeholder="+46" autoComplete="tel"/></label>
          <label>WHAT’S ON YOUR MIND?<textarea name="message" placeholder="Lite om din idé, ditt projekt eller bara ett hej…" rows="4" required/></label>
          <input type="hidden" name="_subject" value="Nytt meddelande från ledra.ai"/>
          <button type="submit">Skicka meddelande <ArrowUpRight size={17}/></button>
        </form>
        <div className="form-note">Genom att skicka formuläret godkänner du att jag använder dina uppgifter för att svara på ditt meddelande.</div>
      </div>
    </section>
    <footer className="contact-footer"><span>© 2026 LEDRA</span><a href={BASE_URL}>BACK TO HOME <ArrowUpRight size={13}/></a></footer>
  </main>;
}
