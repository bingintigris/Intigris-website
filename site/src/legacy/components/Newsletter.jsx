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

  /* New designs to compare (Bing 2026-12-07): ?nl=1..5 (temporary). Same sign-up logic as below; only the look differs. */
  const [nv, setNv] = useState(0);
  React.useEffect(() => { const q = Number(new URLSearchParams(win.location.search).get('nl')); if (q >= 1 && q <= 6) setNv(q); }, []);
  if (nv) return <NewsletterDesign v={nv} email={email} setEmail={setEmail} status={status} err={err} submit={submit} />;

  return (
    <section style={{ background: 'var(--intigris-coral)', color: 'var(--intigris-off-white)', padding: 'clamp(48px, 6vw, 88px) 0' }}>
      <div className="container-wide nl-grid" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 'clamp(32px, 5vw, 64px)', alignItems: 'center' }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase', fontWeight: 600, color: 'var(--intigris-off-white)' }}>
            {tx('NEWSLETTER', 'NIEUWSBRIEF')}
          </div>
          <h2 style={{ fontSize: 'clamp(34px, 4.5vw, 56px)', fontWeight: 500, letterSpacing: '-0.026em', lineHeight: 1.02, margin: '12px 0 0', color: 'var(--intigris-dark-brown)' }}>
            {tx('Stay in the ', 'Blijf op de ')}<span style={{ fontStyle: 'italic', color: 'var(--intigris-off-white)' }}>{tx('loop.', 'hoogte.')}</span>
          </h2>
          <p style={{ margin: '16px 0 0', fontSize: 17, fontWeight: 500, color: 'rgba(252,247,235,0.9)', maxWidth: 440 }}>
            {tx(
              'Get the latest insights on new product releases, Salesforce updates, and business solutions, a few times a quarter.',
              'Ontvang de laatste inzichten over nieuwe productreleases, Salesforce-updates en business solutions, een paar keer per kwartaal.'
            )}
          </p>
        </div>

        <div>
          {status === 'done' ? (
            <div>
              <div style={{ fontSize: 22, fontWeight: 500, color: 'var(--intigris-off-white)' }}>
                {tx('You’re in. ', 'Je bent aangemeld. ')}<span aria-hidden>→</span>
              </div>
              <p style={{ marginTop: 8, fontSize: 15, color: 'rgba(252,247,235,0.85)' }}>
                {tx('Thanks for subscribing, keep an eye on your inbox.', 'Bedankt voor je aanmelding, hou je inbox in de gaten.')}
              </p>
            </div>
          ) : (
            <form onSubmit={submit}>
              <div className="nl-form" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder={tx('Please insert your email here', 'Vul hier je e-mailadres in')}
                  style={{
                    flex: 1, minWidth: 0, height: 52, borderRadius: 999, border: '1.5px solid rgba(64,35,1,0.2)',
                    background: 'var(--intigris-off-white)', padding: '0 20px', fontFamily: 'inherit',
                    fontSize: 16, color: 'var(--intigris-dark-brown)', outline: 'none',
                  }}
                />
                <button type="submit" disabled={status === 'sending'} className="btn btn-lg"
                  style={{ background: 'var(--intigris-dark-brown)', color: 'var(--intigris-off-white)' }}>
                  {status === 'sending' ? tx('Subscribing…', 'Aanmelden…') : tx('Subscribe', 'Aanmelden')} <span className="arrow">→</span>
                </button>
              </div>
              {status === 'error' && <div style={{ marginTop: 10, fontSize: 14, color: 'var(--intigris-off-white)', fontWeight: 500 }}>{err}</div>}
              <div style={{ marginTop: 12, fontSize: 13, fontWeight: 500, color: 'rgba(252,247,235,0.85)' }}>
                {tx('No spam. We respect your inbox.', 'Geen spam. We respecteren je inbox.')}
              </div>
            </form>
          )}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `@media (max-width: 820px) { .nl-grid { grid-template-columns: 1fr !important; gap: 28px !important; } }` }} />
    </section>
  );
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
  topics: [tx('New product releases', 'Nieuwe productreleases'), tx('Salesforce updates', 'Salesforce-updates'), tx('Business solutions', 'Business solutions')],
});
const NlArrow = () => <span className="nlx-arrow" aria-hidden="true">→</span>;
function NlForm({ c, email, setEmail, status, err, submit, round }) {
  if (status === 'done') return <div className="nlx-done" role="status"><b>{c.done} <NlArrow /></b><span>{c.doneP}</span></div>;
  return (
    <form className="nlx-form" onSubmit={submit} noValidate>
      <div className="nlx-field">
        <label className="nlx-sr" htmlFor="nlx-email">{c.ph}</label>
        <input id="nlx-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={c.ph} />
        <button type="submit" disabled={status === 'sending'} aria-label={round ? c.btn : undefined}>
          {round ? <NlArrow /> : <>{status === 'sending' ? c.sending : c.btn} <NlArrow /></>}
        </button>
      </div>
      {status === 'error' && <div className="nlx-err" role="alert">{err}</div>}
      <div className="nlx-note">{c.note}</div>
    </form>
  );
}
const NlEnvelope = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" /></svg>
);
function NewsletterDesign({ v, ...f }) {
  const c = NL_COPY();
  const spot = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px'); e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
  const Head = ({ big }) => (
    <div className="nlx-head">
      <span className="nlx-eyebrow"><i />{c.eyebrow}</span>
      <h2 className={big ? 'nlx-big' : ''}>{c.a}<em>{c.b}</em></h2>
      {!big && <p>{c.p}</p>}
    </div>
  );
  return (
    <section className={'nlx nlx--' + v}>
      <div className="container-wide">
        {(v === 1 || v === 6) && (
          <div className="nlx-card nlx-spot" onPointerMove={spot}><Head /><NlForm c={c} {...f} /></div>
        )}
        {v === 2 && (
          <div className="nlx-split">
            <div><Head /><NlForm c={c} {...f} /></div>
            <div className="nlx-inbox" aria-hidden="true">
              <div className="nlx-inbox-top"><span /><span /><span /><b>{tx('Inbox', 'Inbox')}</b></div>
              {c.topics.map((t, i) => (
                <div key={t} className="nlx-mail" style={{ '--i': i }}>
                  <span className="nlx-mail-dot" /><div><b>Intigris</b><span>{t}</span></div><small>{tx('new', 'nieuw')}</small>
                </div>
              ))}
            </div>
          </div>
        )}
        {v === 3 && (
          <div className="nlx-type">
            <Head big />
            <div className="nlx-type-row"><p>{c.p}</p><NlForm c={c} {...f} round /></div>
          </div>
        )}
        {v === 4 && (
          <div className="nlx-glass-wrap">
            {[[8, 22, .9], [18, 70, .7], [84, 18, .8], [92, 64, 1], [70, 86, .6]].map(([x, y, s], i) => (
              <span key={i} className="nlx-float" style={{ left: x + '%', top: y + '%', '--s': s, '--d': (-i * 1.7) + 's' }} aria-hidden="true"><NlEnvelope /></span>
            ))}
            <div className="nlx-center"><Head /><NlForm c={c} {...f} /></div>
          </div>
        )}
        {v === 5 && (
          <div className="nlx-ticket">
            <div className="nlx-stub">
              <span className="nlx-stub-ico"><NlEnvelope /></span>
              <b>{tx('A few times', 'Een paar keer')}<br />{tx('a quarter', 'per kwartaal')}</b>
              <ul>{c.topics.map((t) => <li key={t}>{t}</li>)}</ul>
            </div>
            <div className="nlx-main"><Head /><NlForm c={c} {...f} /></div>
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{ __html: NLX_CSS }} />
    </section>
  );
}
const NLX_CSS = `
.nlx { --nl-coral: var(--intigris-coral, #ff5f36); --nl-ink: #2a1708; --nl-cream: var(--intigris-off-white, #fcf7eb); --nl-night: #0e0804; --nl-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  padding: clamp(64px, 8vw, 110px) 0; background: var(--nl-cream); color: var(--nl-ink); }
.nlx-sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
.nlx-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: var(--nl-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--nl-coral); }
.nlx-eyebrow i { width: 7px; height: 7px; border-radius: 2px; background: currentColor; box-shadow: 0 0 10px currentColor; }
.nlx h2 { margin: 12px 0 0; font-size: clamp(36px, 4.4vw, 60px); font-weight: 500; letter-spacing: -.045em; line-height: 1; color: inherit; }
.nlx h2 em { font-style: normal; color: var(--nl-coral); }
.nlx-head p { margin: 16px 0 0; font-size: 17px; line-height: 1.55; max-width: 34em; opacity: .8; }
.nlx-arrow { display: inline-block; transition: transform .3s cubic-bezier(.22,.61,.36,1); }
.nlx-form { width: 100%; max-width: 520px; }
.nlx-field { display: flex; align-items: center; gap: 8px; padding: 6px; border-radius: 999px; background: #fff; box-shadow: 0 14px 34px -18px rgba(64,35,1,.45), inset 0 0 0 1px rgba(42,23,8,.1); transition: box-shadow .25s ease; }
.nlx-field:focus-within { box-shadow: 0 14px 34px -18px rgba(64,35,1,.45), 0 0 0 3px rgba(255,95,54,.35); }
.nlx-field input { flex: 1; min-width: 0; height: 46px; border: 0; background: none; padding: 0 16px; font: inherit; font-size: 16px; color: var(--nl-ink); outline: none; }
.nlx-field input::placeholder { color: rgba(42,23,8,.45); }
.nlx-field button { flex: none; display: inline-flex; align-items: center; gap: 10px; height: 46px; padding: 0 22px; border: 0; border-radius: 999px; cursor: pointer; font: inherit; font-weight: 500; font-size: 15px; background: var(--nl-ink); color: var(--nl-cream); transition: transform .3s cubic-bezier(.22,.61,.36,1), background .3s ease; }
.nlx-field button:hover { transform: translateY(-1px); } .nlx-field button:hover .nlx-arrow { transform: translateX(4px); }
.nlx-field button:disabled { opacity: .7; cursor: default; }
.nlx-note { margin-top: 12px; font-size: 13px; opacity: .7; }
.nlx-err { margin-top: 10px; font-size: 14px; font-weight: 500; color: #b42318; }
.nlx-done { display: grid; gap: 6px; } .nlx-done b { font-size: 24px; font-weight: 500; letter-spacing: -.02em; } .nlx-done span { font-size: 15px; opacity: .8; }
/* N1 · coral card */
.nlx-card { position: relative; isolation: isolate; overflow: hidden; display: flex; align-items: center; justify-content: space-between; gap: clamp(24px, 4vw, 60px); padding: clamp(32px, 4.5vw, 64px); border-radius: 32px;
  background: linear-gradient(120deg, #ff9166 0%, var(--nl-coral) 50%, #c8411a 100%); color: var(--nl-cream); box-shadow: 0 40px 90px -40px rgba(200,65,26,.7); }
.nlx-card .nlx-eyebrow { color: #402301; } .nlx-card h2 em { color: #402301; }
.nlx-card .nlx-head { flex: 1; } .nlx-card .nlx-form { flex: none; width: min(460px, 100%); }
.nlx-card .nlx-field { background: rgba(255,255,255,.95); }
.nlx-card .nlx-err { color: #fff; }
/* N6 · N1 side-by-side layout + the N4 coral glass field, full width (Bing 2026-12-07: 'cover the whole page') */
.nlx--6 { position: relative; isolation: isolate; background: linear-gradient(120deg, #ff9166 0%, var(--nl-coral) 45%, #d9481f 85%, #b23a14 100%); color: var(--nl-cream); }
.nlx--6 .nlx-card { background: none; box-shadow: none; border-radius: 0; padding: 0; overflow: visible; isolation: auto; }
.nlx--6 .nlx-card.nlx-spot::before { display: none; }
.nlx--6 .nlx-field { background: rgba(255,255,255,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 0 1px rgba(255,255,255,.35), 0 20px 40px -20px rgba(110,30,0,.6); -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3); }
.nlx--6 .nlx-field:focus-within { box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 0 1px rgba(255,255,255,.55), 0 0 0 3px rgba(255,255,255,.35), 0 20px 40px -20px rgba(110,30,0,.6); }
.nlx--6 .nlx-field input { color: #fff; } .nlx--6 .nlx-field input::placeholder { color: rgba(255,255,255,.82); }
.nlx--6 .nlx-field button { background: #fff; color: var(--nl-ink); }
.nlx-spot::before { content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .3s; background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.nlx-spot:hover::before { opacity: 1; }
/* N2 · dark with inbox */
.nlx--2 { background: radial-gradient(60% 80% at 100% 0%, rgba(255,95,54,.22), transparent 60%), var(--nl-night); color: var(--nl-cream); }
.nlx--2 .nlx-field { background: rgba(252,247,235,.08); box-shadow: inset 0 0 0 1px rgba(252,247,235,.18); }
.nlx--2 .nlx-field:focus-within { box-shadow: inset 0 0 0 1px rgba(252,247,235,.18), 0 0 0 3px rgba(255,95,54,.45); }
.nlx--2 .nlx-field input { color: var(--nl-cream); } .nlx--2 .nlx-field input::placeholder { color: rgba(252,247,235,.45); }
.nlx--2 .nlx-field button { background: var(--nl-coral); color: #2a1300; }
.nlx--2 .nlx-err { color: #ff8a6a; }
.nlx-split { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
.nlx-inbox { padding: 16px; border-radius: 26px; background: rgba(252,247,235,.05); border: 1px solid rgba(252,247,235,.12); box-shadow: 0 40px 80px -40px rgba(0,0,0,.8); }
.nlx-inbox-top { display: flex; align-items: center; gap: 6px; padding: 2px 6px 14px; font-family: var(--nl-mono); font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.5); }
.nlx-inbox-top span { width: 9px; height: 9px; border-radius: 50%; background: rgba(252,247,235,.18); } .nlx-inbox-top b { margin-left: 8px; font-weight: 400; }
.nlx-mail { display: flex; align-items: center; gap: 12px; padding: 14px 16px; margin-top: 8px; border-radius: 16px; background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.08); animation: nlxMail 7.5s cubic-bezier(.22,.61,.36,1) infinite; animation-delay: calc(var(--i) * .5s); }
.nlx-mail div { flex: 1; display: grid; gap: 2px; } .nlx-mail b { font-size: 14px; font-weight: 500; } .nlx-mail span { font-size: 13px; color: rgba(252,247,235,.65); }
.nlx-mail small { font-family: var(--nl-mono); font-size: 10px; letter-spacing: .1em; text-transform: uppercase; padding: 3px 8px; border-radius: 999px; background: var(--nl-coral); color: #2a1300; }
.nlx-mail-dot { width: 34px; height: 34px; flex: none; border-radius: 10px; background: linear-gradient(135deg, #ff9166, var(--nl-coral)); box-shadow: 0 0 18px -4px rgba(255,95,54,.8); }
@keyframes nlxMail { 0%, 4% { opacity: 0; transform: translateY(14px) scale(.98); } 12%, 82% { opacity: 1; transform: none; } 92%, 100% { opacity: 0; transform: translateY(-6px); } }
/* N3 · big type */
.nlx-big { font-size: clamp(54px, 9vw, 150px) !important; letter-spacing: -.06em !important; line-height: .92 !important; }
.nlx-type-row { margin-top: clamp(26px, 4vw, 48px); padding-top: 26px; border-top: 1px solid rgba(42,23,8,.14); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 5vw, 80px); align-items: start; }
.nlx-type-row > p { margin: 0; font-size: 17px; line-height: 1.55; opacity: .8; max-width: 30em; }
.nlx--3 .nlx-field { padding: 0 0 0 0; border-radius: 0; background: none; box-shadow: inset 0 -2px 0 rgba(42,23,8,.25); }
.nlx--3 .nlx-field:focus-within { box-shadow: inset 0 -2px 0 var(--nl-coral); }
.nlx--3 .nlx-field input { height: 64px; padding: 0; font-size: 20px; }
.nlx--3 .nlx-field button { width: 58px; height: 58px; padding: 0; justify-content: center; border-radius: 50%; background: var(--nl-coral); color: #fff; font-size: 20px; margin-bottom: 4px; box-shadow: 0 14px 30px -12px rgba(255,95,54,.8); }
.nlx--3 .nlx-field button:hover { transform: rotate(-45deg); }
/* N4 · coral glass */
.nlx--4 { background: linear-gradient(120deg, #ff9166 0%, var(--nl-coral) 45%, #d9481f 85%, #b23a14 100%); color: var(--nl-cream); overflow: hidden; }
.nlx-glass-wrap { position: relative; }
.nlx-center { position: relative; z-index: 1; display: grid; justify-items: center; text-align: center; max-width: 720px; margin: 0 auto; gap: 26px; }
.nlx-center .nlx-head p { margin-left: auto; margin-right: auto; } .nlx--4 .nlx-eyebrow { color: #402301; } .nlx--4 h2 em { color: #402301; }
.nlx--4 .nlx-field { background: rgba(255,255,255,.18); box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 0 0 1px rgba(255,255,255,.35), 0 20px 40px -20px rgba(110,30,0,.6); -webkit-backdrop-filter: blur(14px) saturate(1.3); backdrop-filter: blur(14px) saturate(1.3); }
.nlx--4 .nlx-field input { color: #fff; } .nlx--4 .nlx-field input::placeholder { color: rgba(255,255,255,.8); }
.nlx--4 .nlx-field button { background: #fff; color: var(--nl-ink); }
.nlx--4 .nlx-err { color: #fff; }
.nlx-float { position: absolute; width: calc(54px * var(--s)); height: calc(54px * var(--s)); margin: calc(-27px * var(--s)); display: grid; place-items: center; border-radius: 16px; color: #fff; background: rgba(255,255,255,.16); box-shadow: inset 0 1px 0 rgba(255,255,255,.5); animation: nlxFloat 7s ease-in-out infinite; animation-delay: var(--d); }
.nlx-float svg { width: 55%; height: 55%; }
@keyframes nlxFloat { 0%, 100% { transform: translateY(-8px) rotate(-6deg); } 50% { transform: translateY(8px) rotate(6deg); } }
/* N5 · ticket */
.nlx-ticket { display: grid; grid-template-columns: minmax(220px, .55fr) minmax(0, 1.45fr); border-radius: 32px; background: #fff; box-shadow: 0 30px 70px -40px rgba(42,23,8,.45), 0 0 0 1px rgba(42,23,8,.07); overflow: hidden; }
.nlx-stub { position: relative; display: flex; flex-direction: column; gap: 16px; padding: clamp(28px, 3.5vw, 44px); background: linear-gradient(150deg, #ff9166 0%, var(--nl-coral) 55%, #c8411a 100%); color: var(--nl-cream); }
.nlx-stub::after { content: ''; position: absolute; top: 18px; bottom: 18px; right: -1px; border-right: 3px dotted rgba(252,247,235,.9); }
.nlx-stub-ico { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 16px; background: rgba(255,255,255,.2); box-shadow: inset 0 1px 0 rgba(255,255,255,.5); } .nlx-stub-ico svg { width: 28px; height: 28px; }
.nlx-stub b { font-size: 26px; font-weight: 500; letter-spacing: -.03em; line-height: 1.05; }
.nlx-stub ul { list-style: none; margin: auto 0 0; padding: 0; display: grid; gap: 6px; font-size: 13.5px; } .nlx-stub li::before { content: '✓ '; }
.nlx-main { display: flex; flex-direction: column; gap: 26px; justify-content: center; padding: clamp(28px, 4vw, 56px); }
@media (max-width: 900px) {
  .nlx-card { flex-direction: column; align-items: flex-start; } .nlx-split, .nlx-type-row, .nlx-ticket { grid-template-columns: 1fr; }
  .nlx-stub::after { top: auto; bottom: -1px; left: 18px; right: 18px; border-right: 0; border-bottom: 3px dotted rgba(252,247,235,.9); }
  .nlx-field button { padding: 0 16px; }
}
@media (prefers-reduced-motion: reduce) { .nlx-mail, .nlx-float { animation: none; } }
`;

export { SiteNewsletter };
