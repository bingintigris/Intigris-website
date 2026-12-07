/* ==================================================================== */
/*  AI-ify scan page (/ai-ify-scan, Bing 2026-12-07)                     */
/*  Same sections as the Agentris concept site's ai-ify page (hero, the  */
/*  8-step method, packages, what we score + tested on ourselves, FAQ),  */
/*  rebuilt in the design of the AI home page. Prices stay off, as on    */
/*  Agentris (agreed 19-11-2026). The previous page lives on as          */
/*  /ai-ify-scan-inspo (apps/AIifyScanInspo.jsx).                         */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx, lp } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import {
  Head, useGsap, useIn, spot, Arrow, reduced, scrollToId, NeuralCanvas, AGENT_SPOTS, AgentGlyph,
  HxStyles, AiFaq, AI_FAQ, SvList, AI_LINKS, STEPS,
} from '../home/HomeAI.jsx';
import { MethodVariant } from './MethodVariants.jsx'; /* temporary: ?mv=1..5 method variations (Bing 2026-12-07) */

const pad = (n) => String(n).padStart(2, '0');

/* ---------- 1 · hero: coral page hero + a live 'scan in progress' card ---------- */
const SCAN_ROWS = () => [
  [tx('Intake', 'Intake'), tx('3 processes picked', '3 processen gekozen')],
  [tx('As-is', 'As-is'), tx('14 steps mapped', '14 stappen in kaart')],
  [tx('Identify', 'Identificeren'), tx('6 agent opportunities', '6 kansen voor agents')],
  [tx('Assess', 'Beoordelen'), tx('Top 3 + business case', 'Top 3 + business case')],
];
function ScanLive() {
  const rows = SCAN_ROWS();
  const [n, setN] = useState(reduced() ? rows.length : 0);
  useEffect(() => {
    if (reduced()) return;
    const t = setTimeout(() => setN((k) => (k >= rows.length + 2 ? 0 : k + 1)), n === 0 ? 900 : n >= rows.length ? 2600 : 1300);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="sh-card" aria-hidden="true">
      <div className="sh-card-top"><span className="hx-mono"><i />{tx('AI-IFY SCAN', 'AI-IFY-SCAN')}</span><span className="hx-mono sh-card-n">{pad(Math.min(n + 1, 4))} / 04</span></div>
      <ul>
        {rows.map(([t, r], i) => (
          <li key={t} className={i < n ? 'done' : i === n ? 'run' : ''}>
            <span className="sh-dot">{i < n ? '✓' : pad(i + 1)}</span><b>{t}</b><em>{i < n ? r : i === n ? tx('working…', 'bezig…') : ''}</em>
          </li>
        ))}
      </ul>
      <div className={'sh-card-go' + (n >= rows.length ? ' on' : '')}><i>✓</i>{tx('Go / no-go: your call', 'Go / no-go: jij beslist')}</div>
    </div>
  );
}
function ScanHero({ onCta }) {
  const ref = useRef(null);
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.sh-crumbs, .hx-scan-eyebrow', { y: 14, opacity: 0, duration: .6, stagger: .06 }, .1)
      .from('.hx-hero-lede', { y: 22, opacity: 0, duration: .8 }, '-=.6')
      .from('.hx-hero-ctas .hx-btn', { y: 16, opacity: 0, duration: .7, stagger: .08 }, '-=.55')
      .from('.sh-card', { y: 28, opacity: 0, duration: 1 }, .35)
      .from('.hx-agent', { scale: 0, opacity: 0, duration: .7, stagger: .06, ease: 'back.out(2)' }, .5);
  });
  const toMethod = (e) => { e.preventDefault(); scrollToId('ai-method'); };
  return (
    <section className="hx-hero hx-hero--page sh" data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      {AGENT_SPOTS.slice(0, 5).map(([x, y, sc], i) => (
        <span key={i} className={'hx-agent' + (i % 3 === 0 ? ' is-busy' : '')} aria-hidden="true"
          style={{ left: x + '%', top: y + '%', '--s': sc, '--d': (-i * 1.3) + 's' }}><AgentGlyph /><i /></span>
      ))}
      <div className="container-wide hx-hero-inner">
        <div className="hx-hero-copy">
          <nav className="sh-crumbs hx-mono" aria-label={tx('Breadcrumb', 'Kruimelpad')}><a href={lp('/')}>Home</a><span>/</span>{tx('AI-ify scan & upgrade', 'AI-ify-scan & upgrade')}</nav>
          <span className="hx-eyebrow hx-scan-eyebrow"><i />{tx('AI-IFY · UPGRADE YOUR PROCESSES WITH AI', 'AI-IFY · JE PROCESSEN UPGRADEN MET AI')}</span>
          <h1 className="hx-h1">
            <span className="hx-mask"><span className="hx-line">{tx('Know exactly where', 'Weet precies waar')}</span></span>
            <span className="hx-mask"><span className="hx-line">{tx('AI saves you time.', 'AI je tijd bespaart.')}</span></span>
          </h1>
          <p className="hx-hero-lede">{tx('AI-ify is our method to upgrade processes with AI, step by step. We map how the work runs today, score where an agent makes the difference and build the improvement. For sales, marketing, service, delivery, finance: any process, any sector.',
            'AI-ify is onze methode om processen stap voor stap te upgraden met AI. We brengen in kaart hoe het werk nu loopt, scoren waar een agent het verschil maakt en bouwen de verbetering. Voor sales, marketing, service, delivery, finance: elk proces, elke branche.')}</p>
          <div className="hx-hero-ctas">
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{tx('Plan a call', 'Plan een kennismaking')} <Arrow /></button>
            <a className="hx-btn hx-btn--ghost" href="#ai-method" onClick={toMethod}>{tx('See the method', 'Bekijk de methode')}</a>
          </div>
        </div>
        <div className="hx-hero-side"><ScanLive /></div>
      </div>
      <HxStyles />
    </section>
  );
}

/* ---------- 2 · the method: sticky intro + phase switch, 8 steps along a line that fills while scrolling ---------- */
function ScanMethod() {
  const S = STEPS();
  const ref = useRef(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const root = ref.current; if (!root) return;
    if (reduced()) { root.style.setProperty('--mp', 1); setCur(S.length - 1); return; }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const list = root.querySelector('.mt-list'); const mark = window.innerHeight * .55;
      const r = list.getBoundingClientRect();
      root.style.setProperty('--mp', Math.max(0, Math.min(1, (mark - r.top) / r.height)).toFixed(3));
      let c = 0; root.querySelectorAll('.mt-step').forEach((el, i) => { if (el.getBoundingClientRect().top < mark) c = i; });
      setCur(c);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(tick); };
    tick(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  const up = cur >= 4;
  return (
    <section id="ai-method" className="hx-sheet hx-light mt" ref={ref}>
      <div className="container-wide mt-grid">
        <div className="mt-side">
          <div className="mt-sticky">
            <Head eyebrow={tx('THE METHOD', 'DE METHODE')} a={tx('Eight steps from', 'Acht stappen van')} b={tx('insight to result.', 'inzicht naar resultaat.')}
              lede={tx('The first four steps are the scan, the last four the upgrade. After each phase you decide whether we carry on.',
                'De eerste vier stappen vormen de scan, de laatste vier de upgrade. Na elke fase beslis jij of we verdergaan.')} />
            <div className="mt-phases">
              <div className={'mt-ph' + (!up ? ' on' : '')}><span className="hx-mono">{tx('AI-ify scan', 'AI-ify-scan')}</span><b>{tx('Steps 1–4 · insight', 'Stap 1–4 · inzicht')}</b></div>
              <div className={'mt-ph mt-ph--up' + (up ? ' on' : '')}><span className="hx-mono">{tx('AI-ify upgrade', 'AI-ify-upgrade')}</span><b>{tx('Steps 5–8 · result', 'Stap 5–8 · resultaat')}</b></div>
            </div>
            <div className="mt-count hx-mono" aria-hidden="true"><b>{pad(cur + 1)}</b><span>/ 08</span></div>
          </div>
        </div>
        <ol className="mt-list">
          <span className="mt-line" aria-hidden="true"><i /></span>
          {S.map((s, i) => (
            <React.Fragment key={s.t}>
              {i === 4 && (
                <li className={'mt-gate' + (up ? ' on' : '')}>
                  <span className="mt-node mt-node--gate" aria-hidden="true">✓</span>
                  <div className="mt-gate-in"><span className="hx-mono">GO / NO-GO</span><b>{tx('You decide, with the business case on the table.', 'Jij beslist, met de business case op tafel.')}</b><p>{tx('No lock-in: if AI doesn’t pay off, we say so.', 'Je zit nergens aan vast: loont AI niet, dan zeggen we dat.')}</p></div>
                </li>
              )}
              <li className={'mt-step' + (i === cur ? ' cur' : '') + (i < cur ? ' done' : '') + (i >= 4 ? ' is-up' : '')}>
                <span className="mt-node" aria-hidden="true">{pad(i + 1)}</span>
                <div className="mt-card hx-spot" onPointerMove={spot}>
                  <span className="hx-mono mt-tag">{(i < 4 ? tx('AI-ify scan', 'AI-ify-scan') : tx('AI-ify upgrade', 'AI-ify-upgrade')) + ' · ' + tx('step', 'stap') + ' ' + pad(i + 1)}</span>
                  <h3>{s.t}</h3><p>{s.d}</p>
                </div>
              </li>
            </React.Fragment>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- 3 · packages: scan (recommended, coral) and upgrade (dark), no prices ---------- */
const PACKAGES = () => [
  { k: 'scan', tone: 'coral', badge: tx('Recommended', 'Aanbevolen'), tag: tx('AI-ify scan · steps 1–4', 'AI-ify-scan · stap 1–4'),
    t: tx('Opportunities mapped, with a business case', 'Kansen in kaart, met business case'), meta: [tx('± 2 weeks', '± 2 weken'), tx('Up to 3 processes', 'Tot 3 processen')],
    li: [tx('Intake and interviews with your team', 'Intake en interviews met je team'), tx('As-is process model with time spent', 'As-is procesmodel met tijdsbesteding'), tx('Opportunity map with a score per step', 'Kansenkaart met scores per stap'),
      tx('Top 3 use cases with savings in hours and euros', 'Top-3 use cases met besparing in uren en euro’s'), tx('GDPR and AI Act check per use case', 'AVG- en AI Act-check per use case'), tx('90-day roadmap and a go/no-go', 'Roadmap voor 90 dagen en go/no-go')],
    b: tx('Request the scan', 'Vraag de scan aan') },
  { k: 'up', tone: 'night', tag: tx('AI-ify upgrade · steps 5–8', 'AI-ify-upgrade · stap 5–8'),
    t: tx('From plan to a working pilot', 'Van plan naar werkende pilot'), meta: [tx('4–6 weeks', '4–6 weken'), tx('1–3 agents', '1–3 agents')],
    li: [tx('To-be process design', 'To-be procesontwerp'), tx('Specification and choice of tools', 'Specificatie en toolkeuze'), tx('Build of 1–3 agents or automations', 'Bouw van 1–3 agents of automatiseringen'),
      tx('Measured against the baseline', 'Meting tegen de nulmeting'), tx('Go/no-go towards production', 'Go/no-go richting productie')],
    b: tx('Discuss a pilot', 'Bespreek een pilot') },
];
function ScanPackages({ onCta }) {
  const [ref, inV] = useIn(.2);
  return (
    <section id="ai-packages" className={'hx-sheet hx-light hx-light--2 pk' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head center eyebrow={tx('PACKAGES', 'PAKKETTEN')} a={tx('Start small,', 'Begin klein,')} b={tx('scale what works.', 'schaal op wat werkt.')}
          lede={tx('Two phases, two decisions. After the scan you decide whether we build, with the business case on the table.', 'Twee fases, twee beslismomenten. Na de scan beslis jij of we bouwen, met de business case op tafel.')} />
        <div className="pk-grid">
          {PACKAGES().map((p, i) => (
            <article key={p.k} className={'pk-card pk-card--' + p.tone + ' hx-spot'} style={{ '--i': i }} onPointerMove={spot}>
              <div className="pk-top"><span className="hx-mono pk-tag">{p.tag}</span>{p.badge && <span className="pk-badge">{p.badge}</span>}</div>
              <h3>{p.t}</h3>
              <div className="pk-meta">{p.meta.map((m) => <span key={m}>{m}</span>)}</div>
              <SvList li={p.li} />
              <button type="button" className="pk-btn" onClick={onCta}>{p.b} <Arrow /></button>
            </article>
          ))}
        </div>
        <p className="pk-note">{tx('Production rollout and management are quoted separately.', 'Productie-implementatie en beheer op basis van offerte.')} <a href={lp(AI_LINKS.impl)}>{tx('See Build & improve', 'Bekijk Bouwen & verbeteren')} <Arrow /></a></p>
      </div>
    </section>
  );
}

/* ---------- 4 · tested on ourselves first + what we score (bars fill in view) ---------- */
const SCORES = () => [
  { t: tx('Repeatability', 'Herhaalbaarheid'), d: tx('How often does the work happen, and how alike is it?', 'Hoe vaak en hoe gelijksoortig is het werk?'), v: .9, s: tx('High', 'Hoog') },
  { t: tx('Autonomy', 'Autonomie'), d: tx('Can an agent do this on its own, or only support?', 'Kan een agent dit zelfstandig, of alleen ondersteunend?'), v: .55, s: tx('Supporting', 'Ondersteunend') },
  { t: tx('Safety', 'Veiligheid'), d: tx('What is the impact of a mistake, and where must a person sign off?', 'Wat is de impact van een fout, en waar moet een mens tekenen?'), v: .8, s: tx('Person signs off', 'Mens tekent af') },
  { t: tx('Savings', 'Besparing'), d: tx('How many hours a month does it free up?', 'Hoeveel uur per maand levert het op?'), v: .7, s: tx('20 h / month', '20 u / maand') },
];
function ScanScore({ onCta }) {
  const [ref, inV] = useIn(.3);
  return (
    <section id="ai-score" className={'hx-sheet hx-dark sc' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide sc-grid">
        <div className="sc-copy">
          <Head eyebrow={tx('TESTED ON OURSELVES FIRST', 'EERST GETEST OP ONSZELF')} a={tx('What we advise,', 'Wat we adviseren,')} b={tx('we do ourselves first.', 'doen we eerst zelf.')}
            lede={tx('We use AI-ify within Intigris itself: from meeting reports and quotes to backlog and delivery. So we know what works in practice, and what doesn’t.',
              'We passen AI-ify toe binnen Intigris zelf: van gespreksverslagen en offertes tot backlog en oplevering. Zo weten we wat in de praktijk werkt, en wat niet.')} />
          <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{tx('Plan a call', 'Plan een kennismaking')} <Arrow /></button>
        </div>
        <div className="sc-panel hx-spot" onPointerMove={spot}>
          <div className="sc-ph"><span className="hx-mono">{tx('WHAT WE SCORE', 'WAT WE SCOREN')}</span><span className="hx-mono sc-ex">{tx('EXAMPLE · ILLUSTRATIVE', 'VOORBEELD · ILLUSTRATIEF')}</span></div>
          <h3>{tx('Not everything that can, should.', 'Niet alles wat kan, moet ook.')}</h3>
          <ul className="sc-rows">
            {SCORES().map((r, i) => (
              <li key={r.t} style={{ '--i': i, '--v': r.v }}>
                <div className="sc-row-top"><b>{r.t}</b><span className="hx-mono">{r.s}</span></div>
                <p>{r.d}</p>
                <div className="sc-bar"><i /></div>
              </li>
            ))}
          </ul>
          <div className="sc-verdict"><i>✓</i><b>GO</b><span>{tx('Use case: drafting quotes from meeting notes', 'Use case: offertes opstellen uit gespreksnotities')}</span></div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 5 · FAQ (the Agentris questions about AI-ify first) ---------- */
const SCAN_FAQ = () => {
  const home = AI_FAQ();
  return [
    ...home.slice(0, 4),
    { label: tx('Duration', 'Doorlooptijd'), q: tx('How long does the scan take?', 'Hoe lang duurt de scan?'),
      a: tx('About two weeks, for up to three processes. You end with an opportunity map, the top 3 use cases with a business case and a 90-day roadmap.', 'Zo’n twee weken, voor maximaal drie processen. Je eindigt met een kansenkaart, de top-3 use cases met business case en een roadmap voor 90 dagen.') },
    home[5],
  ];
};

function SiteAIifyScanPage({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  const [mv, setMv] = useState(0);
  useEffect(() => { const v = +new URLSearchParams(window.location.search).get('mv'); if (v >= 1 && v <= 8) setMv(v); }, []);
  return (
    <>
      <ScanHero onCta={onCta} />
      <div className="hx-root hx-root--scan2" ref={ref}>
        {mv ? <MethodVariant v={mv} onCta={onCta} /> : <ScanMethod />}
        <ScanPackages onCta={onCta} />
        <ScanScore onCta={onCta} />
        <AiFaq onCta={onCta} id="scan-faq" items={SCAN_FAQ()} a={tx('Questions about', 'Vragen over')} b={tx('AI-ify.', 'AI-ify.')} />
        <style dangerouslySetInnerHTML={{ __html: SCAN_CSS }} />
      </div>
    </>
  );
}
export { SiteAIifyScanPage };

const SCAN_CSS = `
/* hero */
.sh-crumbs { display: flex; gap: 8px; align-items: center; margin-bottom: 18px; font-size: 12px; letter-spacing: .08em; color: rgba(252,247,235,.75); }
.sh-crumbs a { color: inherit; text-decoration: none; border-bottom: 1px solid rgba(252,247,235,.35); transition: border-color .3s, color .3s; }
.sh-crumbs a:hover { color: #fff; border-color: #fff; }
.sh-card { position: relative; z-index: 2; width: min(400px, 100%); padding: 22px; border-radius: 24px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.32); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 30px 60px -30px rgba(80,20,0,.55), inset 0 1px 0 rgba(255,255,255,.35); color: #fcf7eb; }
.sh-card-top { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; letter-spacing: .12em; margin-bottom: 14px; }
.sh-card-top i { display: inline-block; width: 8px; height: 8px; margin-right: 8px; border-radius: 50%; background: #fcf7eb; box-shadow: 0 0 10px #fff; animation: hxPulse 1.8s ease-in-out infinite; }
.sh-card-n { opacity: .75; }
.sh-card ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.sh-card li { display: grid; grid-template-columns: 30px 1fr auto; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; background: rgba(252,247,235,.08); transition: background .4s ease; font-size: 14.5px; }
.sh-card li b { font-weight: 500; }
.sh-card li em { font-style: normal; font-size: 12.5px; opacity: .85; white-space: nowrap; }
.sh-dot { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 10px; font-family: var(--hx-mono); font-size: 11px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.28); transition: background .4s, color .4s; }
.sh-card li.run { background: rgba(252,247,235,.18); }
.sh-card li.run .sh-dot { animation: hxPulse 1.2s ease-in-out infinite; }
.sh-card li.done .sh-dot { background: #fcf7eb; color: var(--intigris-coral); font-size: 14px; font-weight: 700; border-color: #fff; box-shadow: inset 0 1.5px 0 #fff, 0 4px 10px -4px rgba(80,20,0,.4); }
.sh-card-go { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 500; background: #fcf7eb; color: var(--hx-ink); opacity: .35; transform: translateY(4px); transition: opacity .5s ease, transform .5s ease; }
.sh-card-go i { font-style: normal; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--intigris-coral); color: #fff; font-size: 12px; }
.sh-card-go.on { opacity: 1; transform: none; }

/* method */
.mt-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: clamp(40px, 6vw, 110px); align-items: start; }
.mt-side { align-self: stretch; } /* the column must be as tall as the list, or the sticky block has no room to stick */
.mt-sticky { position: sticky; top: 110px; }
.mt .hx-head { margin-bottom: 34px; }
.mt .hx-h2 { font-size: clamp(38px, 4.6vw, 68px); }
.mt-phases { display: grid; gap: 10px; max-width: 440px; }
.mt-ph { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 20px; border-radius: 16px; background: #fff; border: 1px solid rgba(42,23,8,.08); color: var(--hx-muted); transition: background .5s ease, color .5s ease, box-shadow .5s ease, transform .5s ease; }
.mt-ph span { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); transition: color .5s ease; }
.mt-ph b { font-weight: 500; font-size: 15px; }
.mt-ph.on { background: linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%); color: #fcf7eb; border-color: transparent; box-shadow: 0 18px 36px -18px rgba(255,95,54,.8); transform: translateX(6px); }
.mt-ph.on span { color: #fcf7eb; }
.mt-ph--up.on { background: radial-gradient(90% 120% at 90% 0%, rgba(255,95,54,.35), transparent 60%), var(--hx-night); box-shadow: 0 18px 36px -18px rgba(14,8,4,.7); }
.mt-ph--up.on span { color: var(--hx-coral); }
.mt-count { display: flex; align-items: baseline; gap: 10px; margin-top: 30px; color: var(--hx-muted); font-size: 14px; }
.mt-count b { font-size: clamp(56px, 6vw, 88px); line-height: 1; font-weight: 500; letter-spacing: -.04em; color: var(--hx-ink); }
.mt-list { position: relative; list-style: none; margin: 0; padding: 0 0 0 78px; display: grid; gap: 18px; }
.mt-line { position: absolute; left: 25px; top: 30px; bottom: 30px; width: 2px; border-radius: 2px; background: rgba(42,23,8,.1); }
.mt-line > i { position: absolute; inset: 0; display: block; border-radius: inherit; transform-origin: top; transform: scaleY(var(--mp, 0)); background: linear-gradient(var(--intigris-coral), #c8411a); }
.mt-step, .mt-gate { position: relative; }
.mt-node { position: absolute; left: -78px; top: 22px; z-index: 1; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 16px; font-family: var(--hx-mono); font-size: 13px; background: #fff; color: var(--hx-muted);
  box-shadow: inset 0 0 0 1px rgba(42,23,8,.1), 0 6px 14px -8px rgba(42,23,8,.3); transition: background .45s ease, color .45s ease, box-shadow .45s ease, transform .45s cubic-bezier(.22,.61,.36,1); }
.mt-step.done .mt-node, .mt-step.cur .mt-node, .mt-gate.on .mt-node { background: radial-gradient(120% 120% at 30% 20%, #ffb199 0%, var(--intigris-coral) 45%, #c8411a 100%); color: #fff;
  box-shadow: inset 0 1.5px 0 rgba(255,255,255,.55), inset 0 0 0 1px rgba(255,255,255,.25), 0 10px 22px -8px rgba(255,95,54,.75); }
.mt-step.cur .mt-node { transform: scale(1.08); }
.mt-card { position: relative; overflow: hidden; border-radius: 24px; padding: 26px 28px; background: #fff; border: 1px solid rgba(42,23,8,.07); opacity: .5; transform: scale(.985); transform-origin: left center;
  transition: opacity .5s ease, transform .6s cubic-bezier(.22,.61,.36,1), box-shadow .5s ease; }
.mt-step.cur .mt-card, .mt-step.done .mt-card { opacity: 1; transform: none; }
.mt-step.cur .mt-card { box-shadow: 0 30px 60px -34px rgba(42,23,8,.45), 0 0 0 1px rgba(255,95,54,.35); }
.mt-tag { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.mt-card h3 { margin: 10px 0 8px; font-size: clamp(24px, 2.2vw, 32px); font-weight: 500; letter-spacing: -.03em; line-height: 1.05; color: var(--hx-ink); }
.mt-card p { margin: 0; max-width: 34em; font-size: 16px; line-height: 1.55; color: var(--hx-muted); }
.mt-node--gate { font-family: inherit; font-size: 20px; }
.mt-gate-in { display: grid; gap: 6px; padding: 22px 28px; border-radius: 24px; border: 1.5px dashed rgba(255,95,54,.45); background: rgba(255,95,54,.05); transition: background .5s ease, border-color .5s ease; }
.mt-gate-in span { font-size: 11.5px; letter-spacing: .14em; color: var(--hx-coral); }
.mt-gate-in b { font-size: clamp(19px, 1.6vw, 22px); font-weight: 500; letter-spacing: -.02em; color: var(--hx-ink); }
.mt-gate-in p { margin: 0; font-size: 15px; color: var(--hx-muted); }
.mt-gate.on .mt-gate-in { border-style: solid; border-color: rgba(255,95,54,.35); background: rgba(255,95,54,.09); }
@media (max-width: 899px) {
  .mt-grid { grid-template-columns: 1fr; }
  .mt-sticky { position: static; }
  .mt-count { display: none; }
  .mt-ph.on { transform: none; }
  .mt-list { padding-left: 58px; }
  .mt-line { left: 19px; }
  .mt-node { left: -58px; width: 40px; height: 40px; border-radius: 12px; font-size: 11.5px; top: 20px; }
  .mt-card, .mt-gate-in { padding: 22px; }
}

/* packages */
.pk-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 24px; max-width: 1160px; margin: 0 auto; }
.pk-card { position: relative; overflow: hidden; border-radius: 30px; padding: clamp(28px, 3vw, 40px); display: flex; flex-direction: column; gap: 18px; color: #fcf7eb; opacity: 0; transform: translateY(24px);
  transition: opacity .7s ease calc(var(--i) * 120ms), transform .8s cubic-bezier(.22,.61,.36,1) calc(var(--i) * 120ms); }
.pk.in .pk-card { opacity: 1; transform: none; }
.pk-card--coral { background: linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%); box-shadow: 0 40px 80px -40px rgba(200,65,26,.7); }
.pk-card--night { background: radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night); box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.pk-card--coral.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.24), transparent 60%); }
.pk-card--night.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.22), transparent 60%); }
.pk-top { display: flex; justify-content: space-between; align-items: center; gap: 12px; min-height: 34px; }
.pk-tag { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; }
.pk-card--night .pk-tag { color: var(--hx-coral); }
.pk-badge { padding: 7px 13px; border-radius: 999px; font-size: 12.5px; font-weight: 500; background: rgba(252,247,235,.2); border: 1px solid rgba(255,255,255,.45); box-shadow: inset 0 1px 0 rgba(255,255,255,.4); }
.pk-card h3 { color: #fcf7eb; margin: 0; font-size: clamp(28px, 2.7vw, 40px); font-weight: 500; letter-spacing: -.035em; line-height: 1.05; text-wrap: balance; }
.pk-meta { display: flex; flex-wrap: wrap; gap: 8px; }
.pk-meta span { padding: 8px 12px; border-radius: 12px; font-size: 13.5px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.24); }
.pk-card .sv-li { font-size: 15.5px; gap: 11px; margin: 4px 0 18px; }
.pk-card--coral .sv-li li::before { background: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1.5px 0 #fff, 0 2px 6px -1px rgba(80,20,0,.3); }
.pk-card--coral .sv-li li::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23ff5f36' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.pk-btn { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 15px 22px; border: 0; border-radius: 16px; font: inherit; font-size: 15.5px; font-weight: 500; line-height: 1; cursor: pointer;
  transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease, background-color .3s ease, color .3s ease; }
.pk-btn .hx-arrow { transition: transform .3s cubic-bezier(.22,.61,.36,1); }
.pk-btn:hover { transform: translateY(-2px); } .pk-btn:hover .hx-arrow { transform: translateX(5px); }
.pk-card--coral .pk-btn { background: #fcf7eb; color: var(--hx-ink); }
.pk-card--coral .pk-btn:hover { background: #fff; color: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(80,20,0,.55); }
.pk-card--night .pk-btn { background: var(--intigris-coral); color: #fff; }
.pk-card--night .pk-btn:hover { background: #fff; color: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(255,95,54,.6); }
.pk-note { margin: 30px 0 0; text-align: center; font-size: 15px; color: var(--hx-muted); }
.pk-note a { color: var(--hx-coral); font-weight: 500; text-decoration: none; white-space: nowrap; }
.pk-note a .hx-arrow { display: inline-block; transition: transform .3s ease; } .pk-note a:hover .hx-arrow { transform: translateX(4px); }
@media (max-width: 899px) { .pk-grid { grid-template-columns: 1fr; } }

/* score */
.sc-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(40px, 6vw, 100px); align-items: center; }
.sc .hx-head { margin-bottom: 32px; }
.sc .hx-h2 { font-size: clamp(38px, 4.4vw, 64px); }
.sc-panel { position: relative; overflow: hidden; border-radius: 30px; padding: clamp(26px, 3vw, 38px); background: rgba(252,247,235,.045); border: 1px solid rgba(252,247,235,.12); box-shadow: 0 40px 80px -40px rgba(0,0,0,.6); }
.sc-panel.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.16), transparent 60%); }
.sc-ph { display: flex; justify-content: space-between; gap: 12px; font-size: 11.5px; letter-spacing: .12em; color: var(--hx-coral); }
.sc-ex { color: rgba(252,247,235,.45); }
.sc-panel h3 { color: #fcf7eb; margin: 14px 0 24px; font-size: clamp(24px, 2.3vw, 32px); font-weight: 500; letter-spacing: -.03em; line-height: 1.08; }
.sc-rows { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; }
.sc-row-top { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; }
.sc-row-top b { font-size: 17px; font-weight: 500; }
.sc-row-top span { font-size: 11.5px; letter-spacing: .08em; text-transform: uppercase; color: var(--hx-coral); opacity: 0; transition: opacity .4s ease calc(.6s + var(--i) * .15s); }
.sc-rows p { margin: 4px 0 10px; font-size: 14.5px; line-height: 1.5; color: rgba(252,247,235,.66); }
.sc-bar { height: 6px; border-radius: 6px; overflow: hidden; background: rgba(252,247,235,.1); }
.sc-bar i { display: block; height: 100%; width: calc(var(--v) * 100%); border-radius: inherit; background: linear-gradient(90deg, #c8411a, var(--intigris-coral), #ffb199); transform-origin: left; transform: scaleX(0); transition: transform 1.1s cubic-bezier(.22,.61,.36,1) calc(.2s + var(--i) * .15s); }
.sc.in .sc-bar i { transform: scaleX(1); }
.sc.in .sc-row-top span { opacity: 1; }
.sc-verdict { display: flex; align-items: center; gap: 12px; margin-top: 26px; padding: 14px 16px; border-radius: 16px; background: rgba(127,212,155,.1); border: 1px solid rgba(127,212,155,.3); opacity: 0; transform: translateY(8px); transition: opacity .5s ease 1.3s, transform .5s ease 1.3s; }
.sc.in .sc-verdict { opacity: 1; transform: none; }
.sc-verdict i { font-style: normal; display: grid; place-items: center; flex: none; width: 26px; height: 26px; border-radius: 50%; background: #7fd49b; color: #0e0804; font-size: 13px; font-weight: 700; }
.sc-verdict b { font-family: var(--hx-mono); font-weight: 500; letter-spacing: .12em; color: #7fd49b; }
.sc-verdict span { font-size: 14px; color: rgba(252,247,235,.72); }
@media (max-width: 899px) { .sc-grid { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .pk-card, .sc-bar i, .sc-verdict, .sc-row-top span { transition: none; } }
`;
