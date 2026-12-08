/* AI implementations page (/ai-implementations, Bing 2026-12-08): the Agentris implementations page rebuilt in the AI home design.
   Variations live in components/impl/ (ImplV1-3, switch in AIImplementationsPage.jsx). */
import React from 'react';
import { lp, switchLang, getLang } from '../../lib/i18n.js';
import { doc, win } from '../../lib/env.js';
import { SiteHeader } from '../components/Header.jsx';
import { SiteNewsletter } from '../components/Newsletter.jsx';
import { SiteFooter } from '../components/Footer.jsx';
import { SiteCookieConsent } from '../components/CookieConsent.jsx';
import { SiteContactSheet } from '../components/ContactSheet.jsx';
import { SiteAIImplementationsPage } from '../../components/impl/AIImplementationsPage.jsx';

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
      <main key={'ip-' + lang}>
        <SiteAIImplementationsPage onCta={() => setContactOpen(true)} />
      </main>
      <SiteNewsletter key={'nl-' + lang} />
      <SiteFooter key={'f-' + lang} />
      <SiteCookieConsent />
      <SiteContactSheet open={contactOpen} onClose={() => setContactOpen(false)} source={lp('/ai-implementations')} />
    </>
  );
}

export default App;
