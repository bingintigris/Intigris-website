/* AI-ify scan INSPO page (/ai-ify-scan-inspo, Bing 2026-12-07): the previous AI-ify scan page, kept for inspiration.
   (Was /ai-ify-scan, Bing 2026-12-01: the AI-ify method page.)
   Steps 1-4 (Learn, the AI-ify method, Build, Run & improve) moved here from the AI home page.
   Sections live in components/home/HomeAI.jsx (SiteAIifyScan). */
import React from 'react';
import { lp, switchLang, getLang } from '../../lib/i18n.js';
import { doc, win } from '../../lib/env.js';
import { SiteHeader } from '../components/Header.jsx';
import { SiteNewsletter } from '../components/Newsletter.jsx';
import { SiteFooter } from '../components/Footer.jsx';
import { SiteCookieConsent } from '../components/CookieConsent.jsx';
import { SiteContactSheet } from '../components/ContactSheet.jsx';
import { SiteAIifyScan } from '../../components/home/HomeAI.jsx';

const { useState } = React;

function App() {
  const [lang, setLang] = useState(getLang());
  const [contactOpen, setContactOpen] = useState(false);
  function changeLang(l) { switchLang(l); doc.documentElement.setAttribute('lang', l); setLang(l); }
  function nav(r) {
    if (r === 'contact') return setContactOpen(true);
    if (r === 'blog') return (win.location.href = lp('/blog'));
    if (r === 'about') return (win.location.href = lp('/company'));
    return (win.location.href = lp('/'));
  }
  return (
    <>
      <SiteHeader overlay={true} megaTheme="cream" lang={lang} onLang={changeLang} onNav={nav} />
      <main key={'scan-' + lang}>
        <SiteAIifyScan onCta={() => setContactOpen(true)} />
      </main>
      <SiteNewsletter key={'nl-' + lang} />
      <SiteFooter key={'f-' + lang} />
      <SiteCookieConsent />
      <SiteContactSheet open={contactOpen} onClose={() => setContactOpen(false)} source={lp('/ai-ify-scan')} />
    </>
  );
}

export default App;
