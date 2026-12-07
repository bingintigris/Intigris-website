/* Converted from components/Newsletter.jsx (classic Babel global) by scripts/convert-legacy.mjs */
import { lp, tx } from '../../lib/i18n.js';
import React from 'react';
import { getSupabase } from '../../lib/supabase.js';
import { win } from '../../lib/env.js';
// Newsletter sign-up band, sits above the footer on the home page.
// Coral background, all-white content. Saves signups into Supabase `subscribers`.
// Exposes: window.SiteNewsletter

function SiteNewsletter() {
  const { useState } = React;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [err, setErr] = useState('');

  const sb = React.useMemo(
    () => getSupabase(),
    []
  );

  async function submit(e) {
    e.preventDefault();
    const v = email.trim();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v)) { setErr(tx('Please enter a valid email.', 'Vul een geldig e-mailadres in.')); setStatus('error'); return; }
    setStatus('sending'); setErr('');

    // Never fake success: if we cannot reach the database, say so.
    if (!sb) {
      console.error('[Newsletter] Supabase client unavailable.');
      setErr(tx(
        'We could not reach our system just now. Please try again shortly.',
        'We konden ons systeem nu niet bereiken. Probeer het straks opnieuw.'
      ));
      setStatus('error');
      return;
    }

    const page = win.location.pathname.replace(/^\//, '') || lp("/");
    const { error } = await sb.from('subscribers').insert({ email: v, source_page: page });

    // An existing address is not a real failure, just confirm it.
    if (error && !/duplicate|unique/i.test(error.message)) {
      console.error('[Newsletter] subscribe failed:', error);
      setErr(tx(
        'Something went wrong signing you up. Please try again, or email info@intigris.nl.',
        'Er ging iets mis bij het aanmelden. Probeer het opnieuw, of mail info@intigris.nl.'
      ));
      setStatus('error');
      return;
    }

    console.log('[Newsletter] subscribed ✓');
    setStatus('done'); setEmail('');
  }

  /* Design N6 (Bing 2026-12-07): full-width coral gradient, title left, coral glass email field right.
     N1-N5 and the earlier coral band: git history f3d8694. The sign-up logic above is unchanged. */
  return <NewsletterDesign email={email} setEmail={setEmail} status={status} err={err} submit={submit} />;
}

/* ---- New newsletter designs N1-N5 (Bing 2026-12-07), in the style of the new AI pages ---- */
const NL_COPY = () => ({
  eyebrow: tx('NEWSLETTER', 'NIEUWSBRIEF'),
  a: tx('Stay in the ', 'Blijf op de '), b: tx('loop.', 'hoogte.'),
  p: tx('Get the latest insights on new product releases, Salesforce updates, and business solutions, a few times a quarter.',
    'Ontvang de laatste inzichten over nieuwe productreleases, Salesforce-updates en business solutions, een paar keer per kwartaal.'),
  ph: tx('Your email address', 'Je e-mailadres'),
  btn: tx('Subscribe', 'Aanmelden'), sending: tx('Subscribing…', 'Aanmelden…'),
  note: tx('No spam. We respect your inbox.', 'Geen spam. We respecteren je inbox.'),
  done: tx('You’re in.', 'Je bent aangemeld.'), doneP: tx('Thanks for subscribing, keep an eye on your inbox.', 'Bedankt voor je aanmelding, hou je inbox in de gaten.'),
});
const NlArrow = () => <span className="nlx-arrow" aria-hidden="true">→</span>;
function NlForm({ c, email, setEmail, status, err, submit }) {
  if (status === 'done') return <div className="nlx-done" role="status"><b>{c.done} <NlArrow /></b><span>{c.doneP}</span></div>;
  return (
    <form className="nlx-form" onSubmit={submit} noValidate>
      <div className="nlx-field">
        <label className="nlx-sr" htmlFor="nlx-email">{c.ph}</label>
        <input id="nlx-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.ph} />
        <button type="submit" disabled={status === 'sending'}>{status === 'sending' ? c.sending : c.btn} <NlArrow /></button>
      </div>
      {status === 'error' && <div className="nlx-err" role="alert">{err}</div>}
      <div className="nlx-note">{c.note}</div>
    </form>
  );
}
function NewsletterDesign(f) {
  const c = NL_COPY();
  return (
    <section className="nlx">
      <div className="container-wide nlx-row">
        <div className="nlx-head">
          <span className="nlx-eyebrow"><i />{c.eyebrow}</span>
          <h2>{c.a}<em>{c.b}</em></h2>
          <p>{c.p}</p>
        </div>
        <NlForm c={c} {...f} />
      </div>
      <style dangerouslySetInnerHTML={{ __html: NLX_CSS }} />
    </section>
  );
}
const NLX_CSS = `
/* Newsletter N6 (Bing 2026-12-07): full-width coral gradient, title left, coral glass email field right */
.nlx { --nl-coral: var(--intigris-coral, #ff5f36); --nl-ink: #2a1708; --nl-cream: var(--intigris-off-white, #fcf7eb); --nl-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  padding: clamp(64px, 8vw, 110px) 0; background: linear-gradient(120deg, #ff9166 0%, var(--nl-coral) 45%, #d9481f 85%, #b23a14 100%); color: var(--nl-cream); }
.nlx-row { display: flex; align-items: center; justify-content: space-between; gap: clamp(24px, 4vw, 60px); }
.nlx-head { flex: 1; }
.nlx-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nlx-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: var(--nl-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #402301; }
.nlx-eyebrow i { width: 7px; height: 7px; border-radius: 2px; background: currentColor; }
.nlx h2 { margin: 12px 0 0; font-size: clamp(36px, 4.4vw, 60px); font-weight: 500; letter-spacing: -.045em; line-height: 1; color: inherit; }
.nlx h2 em { font-style: normal; color: #402301; }
.nlx-head p { margin: 16px 0 0; font-size: 17px; line-height: 1.55; max-width: 34em; opacity: .9; }
.nlx-arrow { display: inline-block; transition: transform .3s cubic-bezier(.22,.61,.36,1); }
.nlx-form { flex: none; width: min(460px, 100%); }
.nlx-field { display: flex; align-items: center; gap: 8px; padding: 6px; border-radius: 999px; background: rgba(255,255,255,.18);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 0 1px rgba(255,255,255,.35), 0 20px 40px -20px rgba(110,30,0,.6); -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3); transition: box-shadow .25s ease; }
.nlx-field:focus-within { box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 0 1px rgba(255,255,255,.55), 0 0 0 3px rgba(255,255,255,.35), 0 20px 40px -20px rgba(110,30,0,.6); }
.nlx-field input { flex: 1; min-width: 0; height: 46px; border: 0; background: none; padding: 0 16px; font: inherit; font-size: 16px; color: #fff; outline: none; }
.nlx-field input::placeholder { color: rgba(255,255,255,.82); }
.nlx-field button { flex: none; display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 22px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-weight: 500; font-size: 15px; background: #fff; color: var(--nl-ink); transition: transform .3s cubic-bezier(.22,.61,.36,1); }
.nlx-field button:hover { transform: translateY(-1px); } .nlx-field button:hover .nlx-arrow { transform: translateX(4px); }
.nlx-field button:disabled { opacity: .7; cursor: default; }
.nlx-note { margin-top: 12px; font-size: 13px; opacity: .8; }
.nlx-err { margin-top: 10px; font-size: 14px; font-weight: 500; color: #fff; }
.nlx-done { display: grid; gap: 6px; } .nlx-done b { font-size: 24px; font-weight: 500; letter-spacing: -.02em; } .nlx-done span { font-size: 15px; opacity: .85; }
@media (max-width: 900px) { .nlx-row { flex-direction: column; align-items: flex-start; } .nlx-field button { padding: 0 16px; } }
`;

export { SiteNewsletter };
