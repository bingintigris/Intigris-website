/* ==================================================================== */
/*  /ai-implementations (Bing 2026-12-08): V1 'Agent at work' with the   */
/*  dark hero of V2. Dark hero with a process strip, the bento of live   */
/*  mini UIs, a one-time scroll stop for pilot → production → run, the   */
/*  workshop-style plan cards, workplace + fractional AI lead, the FAQ.  */
/*  V2 'Blueprint' and V3 'Control room': git 414f8a9.                   */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import {
  Head, useGsap, useIn, spot, Arrow, Icon, reduced, scrollToId, HxStyles, AiFaq, SvList,
  MiniAgent, MiniFlow, MiniCrm, MiniHub, MiniDoc, MiniRouter, MiniWorkplace,
  Photo,
} from '../home/HomeAI.jsx';
import { wsCss } from '../workshops/AIWorkshopsPage.jsx';
import { HERO, FACTS, BUILD, TOOLS, WORKPLACE, FRAC, PATH, PLANS, PLANS_HEAD, BRIDGE, IMPL_FAQ, Ico, useStickyProgress, IMPL_BASE_CSS } from './ImplShared.jsx';

const MINI = { agent: MiniAgent, flow: MiniFlow, crm: MiniCrm, hub: MiniHub, doc: MiniDoc, router: MiniRouter };

/* ---------- hero: dark, a process strip where agents take over and one step stays human (from V2, Bing 2026-12-08) ---------- */
const STRIP = () => [
  [tx('Email comes in', 'Mail komt binnen'), 'ai'], [tx('Read the request', 'Vraag uitlezen'), 'ai'], [tx('Check the CRM', 'CRM checken'), 'ai'],
  [tx('Draft the answer', 'Antwoord opstellen'), 'ai'], [tx('Approve', 'Goedkeuren'), 'human'], [tx('Send & log', 'Versturen & loggen'), 'ai'],
];
/* Bing 2026-12-08: the hero's coral glow rests top-right and follows the mouse with a soft lag */
function useHeroGlow(ref) {
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const home = { x: 92, y: 8 };
    const cur = { ...home }, to = { ...home };
    let raf = 0;
    const tick = () => {
      cur.x += (to.x - cur.x) * .06; cur.y += (to.y - cur.y) * .06;
      el.style.setProperty('--gx', cur.x.toFixed(2) + '%'); el.style.setProperty('--gy', cur.y.toFixed(2) + '%');
      raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > .05 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { const r = el.getBoundingClientRect(); to.x = (e.clientX - r.left) / r.width * 100; to.y = (e.clientY - r.top) / r.height * 100; go(); };
    const leave = () => { to.x = home.x; to.y = home.y; go(); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
}
/* TEMP preview switch: ?<key>=1..n picks a variation (0 = the current design) */
function usePreviewVariant(key, max) {
  const [v, setV] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(window.location.search).get(key); if (n >= 1 && n <= max) setV(n); }, []);
  return v;
}
/* a step counter 0..len-1 that loops; reduced motion parks it on the last step */
function useTick(ms, len) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (reduced()) { setN(len - 1); return undefined; }
    const t = setInterval(() => setN((k) => (k + 1) % len), ms);
    return () => clearInterval(t);
  }, [ms, len]);
  return n;
}

/* ---- hero bottom visual: TEMP variations ?hero=1..5 (Bing 2026-12-09) ----
   1 · live run log: an agent's log types itself out, one line waits for a person
   2 · work board: tickets move Incoming → Agent at work → A person approves → Done
   3 · day pulse: a heartbeat line draws a working day; coral spikes = agent runs, cream = approvals
   4 · orbit: an agent core linked to your systems, pulses travel, each step lights up in turn
   5 · approve in one tap: notification cards arrive, a cursor taps Approve, the card turns into Sent */
const RUNLOG = () => [
  ['09:14:02', tx('Email in', 'Mail binnen'), tx('Van Dijk BV · “Can you send a quote for 40 units?”', 'Van Dijk BV · “Kunnen jullie een offerte sturen voor 40 stuks?”'), 'ai'],
  ['09:14:03', tx('Read', 'Uitgelezen'), tx('request: quote · 40 units · existing customer', 'vraag: offerte · 40 stuks · bestaande klant'), 'ai'],
  ['09:14:05', 'CRM', tx('account found · price agreement 2026 · last order 12 Nov', 'account gevonden · prijsafspraak 2026 · laatste order 12 nov'), 'ai'],
  ['09:14:09', tx('Draft', 'Concept'), tx('quote drafted from the price agreement', 'offerte opgesteld op basis van de prijsafspraak'), 'ai'],
  ['09:14:09', tx('Waiting', 'Wacht'), tx('for approval by the account manager', 'op goedkeuring door de accountmanager'), 'human'],
  ['09:31:40', tx('Approved', 'Goedgekeurd'), tx('by the account manager · 1 small change', 'door de accountmanager · 1 kleine aanpassing'), 'human'],
  ['09:31:41', tx('Sent & logged', 'Verstuurd & gelogd'), tx('reply sent · CRM updated · follow-up in 5 days', 'antwoord verstuurd · CRM bijgewerkt · opvolging over 5 dagen'), 'ai'],
];
function HeroLog() {
  const L = RUNLOG();
  const n = useTick(1000, L.length + 4);
  const shown = Math.min(n + 1, L.length);
  const cur = L[shown - 1];
  return (
    <div className="hv hv1">
      <div className="hv1-win" aria-hidden="true">
        <div className="hv1-bar"><i /><i /><i /><span className="hx-mono">agent · {tx('quote requests', 'offerteaanvragen')}</span><em className="hx-mono"><b />live</em></div>
        <ol className="hv1-log hx-mono">
          {L.slice(0, shown).map(([t, k, d, who], i) => (
            <li key={i} className={'hv1-l hv1-l--' + who + (i === shown - 1 ? ' now' : '')}><time>{t}</time><b>{k}</b><span>{d}</span></li>
          ))}
          {shown < L.length && <li className="hv1-caret" />}
        </ol>
      </div>
      <div className={'hv1-now hv1-now--' + cur[3]}>
        <span className="hx-mono">{cur[3] === 'human' ? tx('a person decides', 'een mens beslist') : tx('the agent works', 'de agent werkt')}</span>
        <b>{cur[1]}</b>
        <small>{cur[3] === 'human' ? tx('Nothing leaves without your OK.', 'Er gaat niets de deur uit zonder jouw akkoord.') : tx('Routine work, done in seconds.', 'Routinewerk, in seconden gedaan.')}</small>
      </div>
    </div>
  );
}

const TICKETS = () => [
  [tx('Quote request', 'Offerteaanvraag'), 'Van Dijk BV', true],
  [tx('Invoice question', 'Factuurvraag'), 'Bakker Installatie', false],
  [tx('Address change', 'Adreswijziging'), 'Groen & Zn.', false],
  [tx('Complaint', 'Klacht'), 'De Vries Logistiek', true],
  [tx('Planning request', 'Planningsverzoek'), 'Smit Techniek', false],
];
function HeroBoard() {
  const T = TICKETS();
  const t = useTick(1100, T.length * 2 + 7);
  const cols = [tx('Incoming', 'Binnen'), tx('Agent at work', 'Agent aan het werk'), tx('A person approves', 'Een mens keurt goed'), tx('Done', 'Klaar')];
  /* ticket i enters at tick 2i and moves one column per tick; tickets without a person step skip column 3 */
  const stageOf = (i, human) => { const s = t - i * 2; if (s < 0) return -1; if (!human && s >= 2) return 3; return Math.min(s, 3); };
  return (
    <div className="hv hv2" aria-hidden="true">
      {cols.map((c, ci) => (
        <div key={c} className={'hv2-col' + (ci === 2 ? ' hv2-col--human' : '')}>
          <span className="hv2-h hx-mono">{c}<em>{T.filter((x, i) => stageOf(i, x[2]) === ci).length}</em></span>
          <div className="hv2-stack">
            {T.map(([k, who, human], i) => stageOf(i, human) === ci && (
              <div key={i + '-' + ci} className={'hv2-card' + (ci === 1 ? ' work' : '') + (ci === 2 ? ' wait' : '') + (ci === 3 ? ' done' : '')}>
                <b>{k}</b><span>{who}</span>
                <i className="hx-mono">{ci === 0 ? tx('new', 'nieuw') : ci === 1 ? tx('reading · checking CRM', 'lezen · CRM checken') : ci === 2 ? tx('waiting for you', 'wacht op jou') : human ? tx('approved · sent', 'goedgekeurd · verstuurd') : tx('handled · logged', 'afgehandeld · gelogd')}</i>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* run positions along a 1200-wide day (07:00-19:00), h = a person approved that one */
const PULSES = [[60], [120], [170, 'h'], [230], [270], [330], [390], [420, 'h'], [480], [540], [600], [640], [700, 'h'], [760], [800], [860], [910], [960, 'h'], [1010], [1060], [1120]];
function HeroPulse() {
  let d = 'M0 120';
  PULSES.forEach(([x, h]) => { const up = h ? 40 : 18 + ((x * 7) % 40); d += ` L${x - 10} 120 L${x - 4} ${120 - up * 1.8} L${x + 3} ${120 + 14} L${x + 9} 120`; });
  d += ' L1200 120';
  const hours = ['07:00', '09:00', '11:00', '13:00', '15:00', '17:00', '19:00'];
  return (
    <div className="hv hv3">
      <div className="hv3-chart" aria-hidden="true">
        <svg viewBox="0 0 1200 170" preserveAspectRatio="none">
          <defs><linearGradient id="hv3g" x1="0" x2="1"><stop offset="0" stopColor="#ff5f36" stopOpacity=".55" /><stop offset=".5" stopColor="#ff5f36" /><stop offset="1" stopColor="#ff9166" /></linearGradient></defs>
          {hours.map((h, i) => <line key={h} x1={i * 200} x2={i * 200} y1="10" y2="160" className="hv3-grid" />)}
          <path d={d} className="hv3-line" pathLength="1" />
        </svg>
        <div className="hv3-marks">{PULSES.filter((p) => p[1]).map(([x], i) => <span key={x} style={{ left: (x / 12) + '%', '--i': i }}><i />{tx('approved', 'goedgekeurd')}</span>)}</div>
        <div className="hv3-hours hx-mono">{hours.map((h) => <span key={h}>{h}</span>)}</div>
      </div>
      <div className="hv3-stats">
        <div><b>21</b><span>{tx('runs by the agent', 'runs door de agent')}</span></div>
        <div><b>4</b><span>{tx('needed a person', 'vroegen om een mens')}</span></div>
        <div><b>0</b><span>{tx('left waiting at 19:00', 'bleven liggen om 19:00')}</span></div>
        <small className="hx-mono">{tx('An example working day', 'Een voorbeeld-werkdag')}</small>
      </div>
    </div>
  );
}

const ORBIT = () => [
  ['Mail', tx('reads the email', 'leest de mail'), 210], ['CRM', tx('looks up the customer', 'zoekt de klant op'), 270], ['ERP', tx('checks stock and prices', 'checkt voorraad en prijzen'), 330],
  ['Docs', tx('drafts the reply', 'stelt het antwoord op'), 30], [tx('Person', 'Mens'), tx('a person approves', 'een mens keurt goed'), 90, 'h'], [tx('Planning', 'Planning'), tx('books the follow-up', 'plant de opvolging'), 150],
];
function HeroOrbit() {
  const O = ORBIT();
  const n = useTick(1400, O.length);
  const pos = (deg) => ({ x: 50 + 40 * Math.cos(deg * Math.PI / 180), y: 50 + 38 * Math.sin(deg * Math.PI / 180) });
  return (
    <div className="hv hv4">
      <ol className="hv4-steps">
        {O.map(([k, d, , h], i) => <li key={k} className={(i === n ? 'on' : '') + (i < n ? ' done' : '') + (h ? ' h' : '')}><span className="hx-mono">{String(i + 1).padStart(2, '0')}</span><b>{d}</b></li>)}
      </ol>
      <div className="hv4-map" aria-hidden="true">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none">
          {O.map(([k, , deg, h], i) => { const p = pos(deg); return <line key={k} x1="50" y1="50" x2={p.x} y2={p.y} className={'hv4-wire' + (i === n ? ' on' : '') + (h ? ' h' : '')} vectorEffect="non-scaling-stroke" />; })}
        </svg>
        {O.map(([k, , deg, h], i) => { const p = pos(deg); return (
          <span key={k} className={'hv4-node' + (i === n ? ' on' : '') + (h ? ' h' : '')} style={{ left: p.x + '%', top: p.y + '%' }}>{k}
            {i === n && <i className="hv4-dot" style={{ '--dx': (50 - p.x) * 5.6 + 'px', '--dy': (50 - p.y) * 3.2 + 'px' }} />}
          </span>); })}
        <span className="hv4-core"><Icon k="spark" />agent</span>
      </div>
    </div>
  );
}

const NOTES = () => [
  [tx('Quote ready for Van Dijk BV', 'Offerte klaar voor Van Dijk BV'), tx('40 units · from the 2026 price agreement', '40 stuks · volgens prijsafspraak 2026')],
  [tx('Reply ready: complaint De Vries', 'Antwoord klaar: klacht De Vries'), tx('apology + replacement on Thursday', 'excuses + vervanging op donderdag')],
  [tx('Planning proposal for Smit Techniek', 'Planningsvoorstel voor Smit Techniek'), tx('engineer Tuesday 10:00 · 2 hours', 'monteur dinsdag 10:00 · 2 uur')],
];
function HeroNotes() {
  const N = NOTES();
  /* per note: 0 arrives · 1 cursor moves · 2 pressed · 3 sent */
  const t = useTick(900, N.length * 4);
  const cur = Math.floor(t / 4), ph = t % 4;
  return (
    <div className="hv hv5">
      <ul className="hv5-points">
        <li><Ico k="check" /><span>{tx('The agent prepares everything', 'De agent bereidt alles voor')}</span></li>
        <li><Ico k="check" /><span>{tx('You approve in one tap', 'Jij keurt goed met één tik')}</span></li>
        <li><Ico k="check" /><span>{tx('Sent, logged and followed up', 'Verstuurd, gelogd en opgevolgd')}</span></li>
      </ul>
      <div className="hv5-stack" aria-hidden="true">
        {N.map(([a, b], i) => {
          const st = i < cur ? 'sent' : i === cur ? (ph === 3 ? 'sent' : 'live') : 'next';
          return (
            <div key={i} className={'hv5-card hv5-card--' + st + (i === cur && ph === 2 ? ' press' : '') + (i < cur - 1 ? ' old' : '')} style={{ '--o': i - cur }}>
              <span className="hv5-app"><Icon k="spark" /></span>
              <div className="hv5-txt"><span className="hx-mono">agent · {st === 'sent' ? tx('sent', 'verstuurd') : tx('now', 'nu')}</span><b>{st === 'sent' ? '✓ ' + a.replace(/ready|klaar/i, tx('sent', 'verstuurd')) : a}</b><small>{b}</small></div>
              {st !== 'sent' && <div className="hv5-btns"><em>{tx('Edit', 'Aanpassen')}</em><strong>{tx('Approve', 'Goedkeuren')}</strong></div>}
              {i === cur && (ph === 1 || ph === 2) && <svg className="hv5-cursor" viewBox="0 0 24 24"><path d="M4 2l14 9-6 1.5L9.5 19z" /></svg>}
            </div>
          );
        })}
      </div>
    </div>
  );
}
const HERO_VIZ = { 1: HeroLog, 2: HeroBoard, 3: HeroPulse, 4: HeroOrbit, 5: HeroNotes };

function ImplHero({ onCta }) {
  const ref = useRef(null);
  useHeroGlow(ref);
  const hv = usePreviewVariant('hero', 5);
  const Viz = HERO_VIZ[hv];
  const h = HERO();
  const S = STRIP();
  const [n, setN] = useState(reduced() ? S.length : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    const t = setTimeout(() => setN((k) => (k >= S.length + 2 ? 0 : k + 1)), n === 0 ? 1400 : n >= S.length ? 3600 : 700);
    return () => clearTimeout(t);
  }, [n]);
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.ip2-h1 .hx-line', { yPercent: 110, duration: 1.1, stagger: .12 })
      .from('.ip2-eyebrow', { y: 14, opacity: 0, duration: .6 }, .1)
      .from('.ip2-lede, .ip2-ctas', { y: 22, opacity: 0, duration: .8, stagger: .08 }, '-=.7')
      .from('.ip2-strip li', { y: 24, opacity: 0, duration: .7, stagger: .06 }, '-=.6')
      .from('.ip2-legend', { opacity: 0, duration: .6 }, '-=.3');
  });
  const toBuild = (e) => { e.preventDefault(); scrollToId('ip-build'); };
  return (
    <section className="ip2-hero" ref={ref}>
      <div className="container-wide">
        <span className="hx-eyebrow ip2-eyebrow"><i />{h.eyebrow}</span>
        <h1 className="hx-h1 ip2-h1">
          <span className="hx-mask"><span className="hx-line">{h.a}</span></span>
          <span className="hx-mask"><span className="hx-line"><em>{h.b}</em></span></span>
        </h1>
        <div className="ip2-row">
          <p className="ip2-lede">{h.lede}</p>
          <div className="ip2-ctas">
            <a className="hx-btn hx-btn--glow" href="#ip-build" onClick={toBuild}>{h.primary} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{h.secondary}</button>
          </div>
        </div>
        {Viz ? <Viz /> : <>
        <ol className="ip2-strip" aria-label={tx('Example: an incoming email handled by an agent, approved by a person', 'Voorbeeld: een binnenkomende mail, afgehandeld door een agent en goedgekeurd door een mens')}>
          {S.map(([t, who], i) => (
            <li key={t} className={'ip2-chip ip2-chip--' + who + (i < n ? ' on' : '') + (i === n - 1 ? ' now' : '')} style={{ '--i': i }}>
              <span className="ip2-chip-ico" aria-hidden="true">{who === 'human' ? <Ico k="hand" /> : <Icon k="spark" />}</span>
              <b>{t}</b>
              <span className="hx-mono">{who === 'human' ? tx('person', 'mens') : tx('agent', 'agent')}</span>
            </li>
          ))}
        </ol>
        <div className="ip2-legend hx-mono" aria-hidden="true">
          <span><i className="a" />{tx('agent does the work', 'agent doet het werk')}</span>
          <span><i className="h" />{tx('a person signs off', 'een mens keurt goed')}</span>
          <span className="ip2-legend-facts">{FACTS().map(([, t]) => t).join(' · ')}</span>
        </div>
        </>}
      </div>
      <HxStyles />
    </section>
  );
}


/* ---------- what we build: bento of live mini UIs ---------- */
/* Colourway (Bing 2026-12-09, 'WB 2'): cream background, white cards, coral animation panels, coral icon tiles.
   The other colourways (dark, peach, dark screens, hero-dark, orange cards): git d8319d6. */
function V1Build() {
  const ref = useRef(null);
  const B = BUILD();
  const span = { agent: 2, route: 1 };
  const W = WORKPLACE();
  useGsap(ref, ({ gsap }) => {
    /* fromTo with explicit end values + clearProps: the cards always land in place (a plain from() could stay stuck at y 70 / scale .96) */
    gsap.fromTo('.hx-bento-card', { y: 70, opacity: 0, scale: .96 }, { y: 0, opacity: 1, scale: 1, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'transform,translate,scale,opacity', scrollTrigger: { trigger: '.hx-bento', start: 'top 82%', once: true } });
  });
  return (
    <section id="ip-build" className="hx-sheet hx-light hx-build ip1-build" ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('WHAT WE BUILD', 'WAT WE BOUWEN')} a={tx('System-independent,', 'Systeemonafhankelijk,')} b={tx('built on what you have.', 'gebouwd op wat je hebt.')}
          lede={tx('Six things we build, in your own environment and with the tools you already pay for.', 'Zes dingen die we bouwen, in je eigen omgeving en met de tools waar je al voor betaalt.')} />
        <div className="hx-bento">
          {B.map((b) => {
            const M = MINI[b.mini];
            return (
              <div key={b.k} className={'hx-bento-card hx-spot' + (span[b.k] ? ' span-' + span[b.k] : '')} onPointerMove={spot}>
                <div className="hx-bento-visual"><M /></div>
                <div className="hx-bento-text"><span className="hx-ico"><Icon k={b.k} /></span><div><h3>{b.t}</h3><p>{b.d}</p></div></div>
              </div>
            );
          })}
          <div className="hx-bento-card hx-spot span-2" onPointerMove={spot}>
            <div className="hx-bento-visual"><MiniWorkplace /></div>
            <div className="hx-bento-text"><span className="hx-ico"><Icon k="team" /></span><div><h3>{tx('The AI workplace', 'De AI-werkplek')}</h3><p>{W.lede}</p></div></div>
          </div>
        </div>
      </div>
      <ToolBanner />
    </section>
  );
}

/* 'We work with what you already use' as a sliding banner, final (Bing 2026-12-09, 'Banner 1'): a full-width coral
   band, big cream tool names sliding left, a dark label tag pinned on the left (above the band on phones).
   The other banners (dark two-row band, crossed ribbons, editorial): git 2be2a33. */
function ToolBanner() {
  const label = tx('We work with what you already use', 'We werken met wat je al gebruikt');
  const T = TOOLS();
  return (
    <div className="tb" role="note" aria-label={label + ': ' + T.join(', ')}>
      <div className="tb-band">
        <span className="tb-tag hx-mono">{label}</span>
        {/* two identical halves: the track slides -50% and loops without a seam */}
        <div className="tb-track" aria-hidden="true">
          {[0, 1].map((h) => <div key={h}>{T.map((t, i) => <span key={i}><b>{t}</b><i>✦</i></span>)}</div>)}
        </div>
      </div>
    </div>
  );
}

/* ---------- pilot → production → run: one-time scroll stop on a lit rail ---------- */
function V1Path() {
  const trackRef = useRef(null), secRef = useRef(null), railRef = useRef(null);
  const [step, setStep] = useState(-1);
  const P = PATH();
  const { stick } = useStickyProgress(trackRef, secRef, (q) => {
    if (railRef.current) railRef.current.style.transform = `scaleY(${Math.min(1, q * 1.08)})`;
    const n = q >= .97 ? 2 : q > .4 ? 1 : q > .02 ? 0 : -1;
    setStep((s) => (n > s ? n : s));
  });
  const [ioRef, inV] = useIn(.3);
  const shown = stick ? step : inV ? 2 : -1;
  return (
    <div className={'ip-track' + (stick ? ' on' : '')} ref={trackRef} style={{ '--run': '140vh' }}>
      <section id="ip-path" className="hx-sheet hx-dark ip-stick ip1-path" ref={secRef}>
        <div className="container-wide ip1-path-grid" ref={ioRef}>
          <div className="ip1-path-copy">
            <Head eyebrow={tx('HOW WE GET THERE', 'ZO PAKKEN WE HET AAN')} a={tx('Pilot, production,', 'Pilot, productie,')} b={tx('run & improve.', 'beheer.')}
              lede={tx('Small first, measured, then scaled. You decide at every step whether we go on.', 'Eerst klein, gemeten, dan opschalen. Bij elke stap beslis je of we doorgaan.')} />
          </div>
          <ol className="ip1-rail">
            <li className="ip1-rail-line" aria-hidden="true"><i ref={railRef} /></li>
            {P.map((s, i) => (
              <li key={s.k} className={'ip1-step' + (i <= shown ? ' on' : '') + (i === shown ? ' now' : '')}>
                <span className="ip1-node" aria-hidden="true">{i < shown ? <Ico k="check" /> : <i />}</span>
                <div className="ip1-card">
                  <span className="hx-mono ip1-m">{s.m}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  {s.link && <a className="ip1-link" href={s.link[0]} onClick={s.link[0][0] === '#' ? (e) => { e.preventDefault(); scrollToId('manage'); } : undefined}>{s.link[1]} <Arrow /></a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="ip-runway" aria-hidden="true" />
    </div>
  );
}

/* ---------- run & improve: the workshops page's plan cards ---------- */
function V1Plans({ onCta }) {
  const [ref, inV] = useIn(.15);
  const H = PLANS_HEAD();
  return (
    <section id="manage" className={'hx-sheet hx-light wp ip1-plans' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head center eyebrow={H.eyebrow} a={H.a} b={H.b} lede={H.lede} />
        <div className="wp-grid">
          {PLANS().map((p, i) => (
            <div key={p.k} className="wp-cell" style={{ '--i': i }}>
              {p.badge && <span className="wp-badge hx-mono">{p.badge}</span>}
              <article className={'wp-card wp-card--' + p.tone + ' hx-spot'} style={{ '--i': i }} onPointerMove={spot}>
                <div className="wp-top">
                  <span className="wp-lvl" aria-label={tx(`Level ${p.lvl} of 3`, `Niveau ${p.lvl} van 3`)}>{[1, 2, 3].map((x) => <i key={x} className={x <= p.lvl ? 'on' : ''} style={{ '--j': x }} />)}</span>
                  <span className="hx-mono wp-tag">{p.tag}</span>
                </div>
                <h3>{p.t}</h3>
                <SvList li={p.li} />
                <button type="button" className="wp-bar" onClick={onCta}><span>{H.cta}</span><i><Arrow /></i></button>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- AI workplace + fractional AI lead + Salesforce bridge ---------- */
/* Fractional AI lead, final (Bing 2026-12-09, 'Frac 2'): the whole card is a photo of the team in our meeting
   room (DSC06560), the copy on a dark fade, 'Wed · AI lead at the table' and the stats as glass chips. The photo
   stays still; the card fades in once. The week-strip card and variations 1/3/4: git 3f7bc0b. */
function FracBlock({ F, onCta }) {
  const [ref, inV] = useIn(.2);
  return (
    <div ref={ref} className={'fr' + (inV ? ' in' : '')}>
      <div id="fractional-ai-lead" className="hx-frac frB" onPointerMove={spot}>
        <Photo src="asterweg-office-team" alt={tx('The Intigris team around the table in our meeting room', 'Het Intigris-team aan tafel in onze vergaderruimte')} className="frB-ph" pos="85% 60%" />
        <div className="hx-frac-copy">
          <span className="hx-eyebrow"><i />{F.tag}</span>
          <h3>{F.a} <em>{F.b}</em></h3>
          <p>{F.p}</p>
          <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{F.b2} <Arrow /></button>
        </div>
        <div className="frB-r">
          <span className="fr-chip hx-mono"><i />{F.days[2]} · {tx('AI lead at the table', 'AI-lead aan tafel')}</span>
          <div className="fr-glass">{F.stats.map(([b2, l]) => <div key={l}><b>{b2}</b><span>{l}</span></div>)}</div>
        </div>
      </div>
    </div>
  );
}
/* AI workplace, final (Bing 2026-12-09, 'WP 1'): an orange sheet (the site's coral gradient), cream heading with
   dark-brown highlight, cream checklist cards with dark ticks, the Frac 2 photo card, a cream Agentforce bar.
   The other orange variations (glass, editorial, two-tone): git b2390be. */
function V1Lead({ onCta }) {
  const ref = useRef(null);
  const W = WORKPLACE(), F = FRAC(), B = BRIDGE();
  useGsap(ref, ({ gsap }) => {
    gsap.fromTo('.ip1-wp li', { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: .7, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.ip1-wp', start: 'top 80%', once: true } });
  });
  return (
    <section id="ip-workplace" className="hx-sheet hx-light hx-run ip1-lead ipw" ref={ref} onPointerMove={spot}>
      <div className="container-wide">
        <div className="ip1-wp">
          <Head eyebrow={W.eyebrow} a={W.a} b={W.b} lede={W.lede} />
          <ul>{W.li.map((l) => <li key={l}><span><Ico k="check" /></span>{l}</li>)}</ul>
        </div>
        <FracBlock F={F} onCta={onCta} />
        <div className="hx-bridge">
          <div><span className="hx-mono hx-tag">{B.tag}</span><b>{B.a} <em>{B.b}</em></b><p>{B.p}</p></div>
          <div className="hx-bridge-actions"><a className="hx-btn hx-btn--dark" href={B.href}>{B.btn} <Arrow /></a></div>
        </div>
      </div>
    </section>
  );
}

export function ImplPage({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <ImplHero onCta={onCta} />
      <div className="hx-root hx-root--ip" ref={ref}>
        <V1Build />
        <V1Path />
        <V1Plans onCta={onCta} />
        <V1Lead onCta={onCta} />
        <AiFaq onCta={onCta} id="ip-faq" items={IMPL_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: wsCss() + IMPL_BASE_CSS + V1_CSS }} />
      </div>
    </>
  );
}

const V1_CSS = `
/* hero: dark, editorial (the overlay header is light, so the hero must be dark or coral) */
.ip2-hero { --hx-night: #0e0804; --hx-coral: #ff5f36; --hx-paper: #fbf8f2; --hx-paper-2: #f3ede0; --hx-ink: #2a1708; --hx-muted: rgba(42,23,8,.66); --hx-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); }
.ip2-hero { position: relative; z-index: 3; background: var(--hx-night); color: #fcf7eb; padding: clamp(150px, 15vw, 210px) 0 clamp(80px, 8vw, 120px); border-radius: 0 0 clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px); overflow: hidden; }
.ip2-hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 70% at var(--gx, 92%) var(--gy, 8%), rgba(255,95,54,.28), transparent 60%), radial-gradient(50% 60% at 0% 100%, rgba(255,95,54,.12), transparent 60%); pointer-events: none; }
.ip2-hero .container-wide { position: relative; }
.ip2-eyebrow { color: var(--intigris-coral); }
.ip2-h1 { margin: 18px 0 0; font-size: clamp(46px, 7vw, 124px); line-height: .98; letter-spacing: -.04em; color: #fcf7eb; }
.ip2-h1 em { font-style: normal; color: var(--intigris-coral); }
.ip2-row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 48px; margin-top: clamp(24px, 3vw, 40px); }
.ip2-lede { margin: 0; max-width: 56ch; font-size: clamp(17px, 1.3vw, 20px); line-height: 1.55; color: rgba(252,247,235,.72); }
.ip2-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.ip2-strip { list-style: none; margin: clamp(48px, 6vw, 80px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 10px; position: relative; }
.ip2-strip::before { content: ''; position: absolute; left: 4%; right: 4%; top: 32px; height: 1px; background: repeating-linear-gradient(90deg, rgba(252,247,235,.25) 0 6px, transparent 6px 12px); }
.ip2-chip { position: relative; display: grid; gap: 6px; justify-items: start; align-content: start; padding: 16px; border-radius: 18px; background: #1a110b; border: 1px solid rgba(252,247,235,.12); transition: background .6s cubic-bezier(.16,1,.3,1), border-color .6s ease, color .6s ease, transform .6s cubic-bezier(.16,1,.3,1); }
.ip2-chip b { font-weight: 500; font-size: 15px; line-height: 1.3; }
.ip2-chip .hx-mono { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: rgba(252,247,235,.5); transition: color .6s ease; }
.ip2-chip-ico { display: grid; place-items: center; width: 32px; height: 32px; border-radius: 10px; background: rgba(252,247,235,.08); color: rgba(252,247,235,.6); transition: background .6s ease, color .6s ease; }
.ip2-chip-ico svg { width: 17px; height: 17px; }
.ip2-chip--ai.on { background: var(--intigris-coral); border-color: var(--intigris-coral); color: #1d0e05; }
.ip2-chip--ai.on .hx-mono { color: rgba(29,14,5,.7); }
.ip2-chip--ai.on .ip2-chip-ico { background: rgba(255,255,255,.28); color: #1d0e05; }
.ip2-chip--human.on { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); }
.ip2-chip--human.on .hx-mono { color: var(--hx-muted); }
.ip2-chip--human.on .ip2-chip-ico { background: var(--hx-ink); color: #fcf7eb; }
.ip2-chip.now { transform: translateY(-6px); }
.ip2-legend { position: relative; display: flex; flex-wrap: wrap; gap: 10px 24px; margin-top: 30px; font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: rgba(252,247,235,.6); }
.ip2-legend i { display: inline-block; width: 10px; height: 10px; margin-right: 8px; border-radius: 3px; vertical-align: -1px; }
.ip2-legend i.a { background: var(--intigris-coral); } .ip2-legend i.h { background: #fcf7eb; }
.ip2-legend-facts { margin-left: auto; }
@media (max-width: 700px) { .ip2-h1 { font-size: clamp(40px, 11.5vw, 64px); line-height: 1.02; } .ip2-h1 .hx-line { white-space: normal; } .ip2-hero { padding-top: 130px; } }
@media (max-width: 1000px) { .ip2-strip { grid-template-columns: repeat(3, minmax(0, 1fr)); } .ip2-strip::before { display: none; } .ip2-legend-facts { margin-left: 0; } }
@media (max-width: 560px) { .ip2-strip { grid-template-columns: repeat(2, minmax(0, 1fr)); } }

/* ===== hero bottom visual: TEMP variations ?hero=1..5 (Bing 2026-12-09) ===== */
.hv { position: relative; margin-top: clamp(48px, 6vw, 80px); animation: hvIn 1s .5s cubic-bezier(.22,.61,.36,1) both; }
@keyframes hvIn { from { opacity: 0; transform: translateY(24px); } }
@keyframes hvPop { from { opacity: 0; transform: translateY(10px) scale(.97); } }
/* 1 · live run log */
.hv1 { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: 16px; align-items: stretch; }
.hv1-win { border-radius: 22px; background: rgba(26,17,11,.82); border: 1px solid rgba(252,247,235,.12); box-shadow: 0 40px 80px -40px rgba(0,0,0,.8); overflow: hidden; -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); }
.hv1-bar { display: flex; align-items: center; gap: 7px; padding: 12px 16px; border-bottom: 1px solid rgba(252,247,235,.08); }
.hv1-bar > i { width: 10px; height: 10px; border-radius: 50%; background: rgba(252,247,235,.16); }
.hv1-bar span { margin-left: 10px; font-size: 11px; letter-spacing: .08em; color: rgba(252,247,235,.55); }
.hv1-bar em { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; font-style: normal; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: #7fd49b; }
.hv1-bar em b { width: 7px; height: 7px; border-radius: 50%; background: #7fd49b; box-shadow: 0 0 10px #7fd49b; animation: frPulse 1.6s ease-in-out infinite; }
.hv1-log { list-style: none; margin: 0; padding: 16px 18px 20px; min-height: 236px; text-transform: none; letter-spacing: 0; display: grid; align-content: start; gap: 7px; font-size: 13px; }
.hv1-l { display: grid; grid-template-columns: 74px 128px minmax(0, 1fr); gap: 12px; color: rgba(252,247,235,.5); animation: hvPop .45s cubic-bezier(.22,.61,.36,1) both; }
.hv1-l b { font-weight: 500; color: var(--intigris-coral); }
.hv1-l span { color: rgba(252,247,235,.78); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.hv1-l--human b { color: #fcf7eb; }
.hv1-l--human span { color: #fcf7eb; }
.hv1-l.now { color: rgba(252,247,235,.8); }
.hv1-caret { width: 9px; height: 16px; background: var(--intigris-coral); animation: hvBlink 1s steps(1) infinite; }
@keyframes hvBlink { 50% { opacity: 0; } }
.hv1-now { display: grid; align-content: end; gap: 8px; padding: 24px; border-radius: 22px; transition: background .5s ease, color .5s ease; background: var(--intigris-coral); color: #1d0e05; }
.hv1-now span { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; opacity: .75; }
.hv1-now b { font-size: clamp(30px, 3.2vw, 46px); font-weight: 500; letter-spacing: -.035em; line-height: 1; }
.hv1-now small { font-size: 14.5px; opacity: .8; }
.hv1-now--human { background: #fcf7eb; color: var(--hx-ink); }
/* 2 · work board */
.hv2 { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 12px; }
.hv2-col { min-height: 250px; padding: 12px; border-radius: 20px; background: rgba(252,247,235,.035); border: 1px solid rgba(252,247,235,.09); }
.hv2-col--human { background: rgba(252,247,235,.07); border-color: rgba(252,247,235,.22); border-style: dashed; }
.hv2-h { display: flex; justify-content: space-between; align-items: center; padding: 4px 4px 12px; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: rgba(252,247,235,.6); }
.hv2-h em { font-style: normal; min-width: 22px; padding: 2px 7px; border-radius: 999px; text-align: center; background: rgba(252,247,235,.1); color: #fcf7eb; }
.hv2-stack { display: grid; gap: 8px; }
.hv2-card { display: grid; gap: 3px; padding: 12px 14px; border-radius: 14px; background: #1f150e; border: 1px solid rgba(252,247,235,.1); animation: hvPop .5s cubic-bezier(.22,.61,.36,1) both; }
.hv2-card b { font-size: 14.5px; font-weight: 500; }
.hv2-card span { font-size: 12.5px; color: rgba(252,247,235,.55); }
.hv2-card i { font-style: normal; margin-top: 4px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.45); }
.hv2-card.work { background: var(--intigris-coral); border-color: var(--intigris-coral); color: #1d0e05; box-shadow: 0 16px 40px -16px rgba(255,95,54,.7); }
.hv2-card.work span, .hv2-card.work i { color: rgba(29,14,5,.7); }
.hv2-card.wait { background: #fcf7eb; color: var(--hx-ink); }
.hv2-card.wait span, .hv2-card.wait i { color: var(--hx-muted); }
.hv2-card.done { opacity: .7; }
.hv2-card.done i { color: #7fd49b; }
/* 3 · day pulse */
.hv3 { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: clamp(24px, 4vw, 56px); align-items: end; }
.hv3-chart { position: relative; }
.hv3-chart svg { display: block; width: 100%; height: clamp(150px, 15vw, 200px); overflow: visible; }
.hv3-grid { stroke: rgba(252,247,235,.08); stroke-width: 1; }
.hv3-line { fill: none; stroke: url(#hv3g); stroke-width: 2.6; stroke-linejoin: round; vector-effect: non-scaling-stroke; stroke-dasharray: 1; stroke-dashoffset: 1; animation: hvDraw 7s cubic-bezier(.45,.05,.4,1) .6s infinite; filter: drop-shadow(0 0 6px rgba(255,95,54,.6)); }
@keyframes hvDraw { 0% { stroke-dashoffset: 1; } 70%, 96% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 0; opacity: 0; } }
.hv3-marks span { position: absolute; top: 2px; transform: translateX(-50%); display: grid; justify-items: center; gap: 4px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: #fcf7eb; font-family: var(--hx-mono); opacity: 0; animation: hvMark 7s ease .6s infinite; animation-delay: calc(.6s + var(--i) * 1.15s + .9s); }
.hv3-marks i { width: 10px; height: 10px; border-radius: 50%; background: #fcf7eb; box-shadow: 0 0 14px rgba(252,247,235,.8); order: 2; }
@keyframes hvMark { 0% { opacity: 0; transform: translate(-50%, 6px); } 8%, 60% { opacity: 1; transform: translate(-50%, 0); } 75%, 100% { opacity: 0; } }
.hv3-hours { display: flex; justify-content: space-between; margin-top: 10px; font-size: 10.5px; letter-spacing: .1em; color: rgba(252,247,235,.45); }
.hv3-stats { display: grid; gap: 14px; min-width: 210px; }
.hv3-stats div { display: grid; gap: 2px; padding-left: 16px; border-left: 2px solid var(--intigris-coral); }
.hv3-stats div:nth-child(2) { border-color: #fcf7eb; }
.hv3-stats b { font-size: clamp(34px, 3.4vw, 50px); font-weight: 500; letter-spacing: -.04em; line-height: 1; }
.hv3-stats span { font-size: 13.5px; color: rgba(252,247,235,.65); }
.hv3-stats small { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.4); }
/* 4 · orbit */
.hv4 { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
.hv4-steps { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.hv4-steps li { display: flex; align-items: baseline; gap: 14px; padding: 10px 14px; border-radius: 14px; color: rgba(252,247,235,.4); transition: background .5s ease, color .5s ease; }
.hv4-steps li span { font-size: 11px; letter-spacing: .1em; }
.hv4-steps li b { font-size: 17px; font-weight: 500; }
.hv4-steps li.done { color: rgba(252,247,235,.7); }
.hv4-steps li.on { background: rgba(255,95,54,.14); color: #fcf7eb; }
.hv4-steps li.on span { color: var(--intigris-coral); }
.hv4-steps li.on.h { background: rgba(252,247,235,.12); }
.hv4-map { position: relative; height: clamp(260px, 24vw, 330px); }
.hv4-map > svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.hv4-wire { stroke: rgba(252,247,235,.14); stroke-width: 1; stroke-dasharray: 3 5; transition: stroke .4s ease; }
.hv4-wire.on { stroke: var(--intigris-coral); stroke-dasharray: none; stroke-width: 1.6; }
.hv4-wire.on.h { stroke: #fcf7eb; }
.hv4-node { position: absolute; transform: translate(-50%, -50%); padding: 8px 14px; border-radius: 999px; font-size: 13.5px; background: #1f150e; border: 1px solid rgba(252,247,235,.14); color: rgba(252,247,235,.75); white-space: nowrap; transition: background .4s ease, color .4s ease, box-shadow .4s ease, transform .4s ease; }
.hv4-node.h { border-style: dashed; }
.hv4-node.on { background: var(--intigris-coral); border-color: var(--intigris-coral); color: #1d0e05; box-shadow: 0 0 30px rgba(255,95,54,.6); transform: translate(-50%, -50%) scale(1.08); }
.hv4-node.on.h { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); box-shadow: 0 0 30px rgba(252,247,235,.45); }
.hv4-dot { position: absolute; left: 50%; top: 50%; width: 8px; height: 8px; margin: -4px; border-radius: 50%; background: #fff; box-shadow: 0 0 12px #fff; animation: hvTravel 1.3s ease-in-out infinite; }
@keyframes hvTravel { from { transform: translate(var(--dx), var(--dy)); opacity: 0; } 20% { opacity: 1; } to { transform: translate(0, 0); opacity: 0; } }
.hv4-core { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); display: grid; place-items: center; gap: 2px; width: 92px; height: 92px; border-radius: 28px; background: var(--hx-night); border: 1px solid rgba(255,95,54,.5); color: var(--intigris-coral); font-family: var(--hx-mono); font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; box-shadow: 0 0 0 10px rgba(255,95,54,.06), 0 0 60px rgba(255,95,54,.45); animation: hvCore 2.8s ease-in-out infinite; }
.hv4-core svg { width: 26px; height: 26px; }
@keyframes hvCore { 50% { box-shadow: 0 0 0 18px rgba(255,95,54,.03), 0 0 80px rgba(255,95,54,.6); } }
/* 5 · approve in one tap */
.hv5 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 64px); align-items: center; }
.hv5-points { list-style: none; margin: 0; padding: 0; display: grid; gap: 14px; }
.hv5-points li { display: flex; align-items: center; gap: 14px; font-size: clamp(18px, 1.6vw, 22px); letter-spacing: -.01em; }
.hv5-points li svg { flex: none; width: 30px; height: 30px; padding: 6px; border-radius: 9px; background: rgba(255,95,54,.16); color: var(--intigris-coral); }
.hv5-stack { position: relative; height: 260px; }
.hv5-card { position: absolute; left: 0; right: 0; top: 0; display: grid; grid-template-columns: auto minmax(0, 1fr) auto; gap: 14px; align-items: center; padding: 16px 18px; border-radius: 20px; background: rgba(42,28,19,.9); border: 1px solid rgba(252,247,235,.14); -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); box-shadow: 0 30px 60px -30px rgba(0,0,0,.8); transition: transform .7s cubic-bezier(.22,.61,.36,1), opacity .6s ease, background .5s ease; transform: translateY(calc(var(--o) * -88px)) scale(calc(1 + var(--o) * .04)); }
.hv5-card--next { opacity: 0; transform: translateY(-30px) scale(.94); }
.hv5-card--live { z-index: 3; }
.hv5-card--sent { opacity: .5; background: rgba(26,17,11,.9); }
.hv5-card.old { opacity: 0; }
.hv5-stack { margin-top: 0; }
.hv5-app { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 12px; background: var(--intigris-coral); color: #fff; }
.hv5-app svg { width: 20px; height: 20px; }
.hv5-txt { display: grid; gap: 2px; min-width: 0; }
.hv5-txt span { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.5); }
.hv5-txt b { font-size: 15px; font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.hv5-txt small { font-size: 13px; color: rgba(252,247,235,.6); }
.hv5-card--sent .hv5-txt b { color: #7fd49b; }
.hv5-btns { display: flex; gap: 6px; }
.hv5-btns em, .hv5-btns strong { font-style: normal; font-weight: 500; font-size: 13px; padding: 8px 12px; border-radius: 10px; }
.hv5-btns em { background: rgba(252,247,235,.08); color: rgba(252,247,235,.7); }
.hv5-btns strong { background: #fcf7eb; color: var(--hx-ink); transition: transform .15s ease, background .2s ease; }
.hv5-card.press .hv5-btns strong { transform: scale(.92); background: var(--intigris-coral); color: #fff; }
.hv5-cursor { position: absolute; right: 22px; bottom: -8px; width: 26px; height: 26px; fill: #fff; stroke: #1d0e05; stroke-width: 1.4; filter: drop-shadow(0 4px 8px rgba(0,0,0,.5)); animation: hvCursor .9s cubic-bezier(.22,.61,.36,1) both; }
@keyframes hvCursor { from { transform: translate(-120px, 60px); opacity: 0; } }
@media (max-width: 960px) {
  .hv1, .hv3, .hv4, .hv5 { grid-template-columns: minmax(0, 1fr); }
  .hv1-l { grid-template-columns: 62px minmax(0, 1fr); } .hv1-l span { grid-column: 1 / -1; white-space: normal; }
  .hv2 { grid-template-columns: repeat(2, minmax(0, 1fr)); } .hv2-col { min-height: 0; }
  .hv3-stats { grid-template-columns: repeat(3, minmax(0, 1fr)); min-width: 0; } .hv3-stats small { grid-column: 1 / -1; }
  .hv3-marks span { font-size: 0; gap: 0; }
  .hv4-map { height: 260px; } .hv4-node { font-size: 12px; padding: 6px 10px; }
  .hv5-btns em { display: none; }
}
@media (prefers-reduced-motion: reduce) { .hv, .hv1-l, .hv2-card, .hv5-cursor { animation: none; } .hv3-line { animation: none; stroke-dashoffset: 0; } .hv3-marks span { animation: none; opacity: 1; } .hv4-dot, .hv4-core, .hv1-caret { animation: none; } }


/* build */
/* section titles at the homepage size (Bing 2026-12-09: the default 80px felt too big here) */
#ip-build .hx-h2, #ip-path .hx-h2, #manage .hx-h2, #ip-workplace .hx-h2 { font-size: clamp(34px, 4vw, 60px); }
.ip1-build .hx-head { max-width: none; } .ip1-build .hx-h2 em { display: block; }
/* Bing 2026-12-08: subtitle closer to the title and on one row, cards closer, one marquee row with more air above */
.ip1-build .hx-head { gap: 10px; margin-bottom: 20px; }
.ip1-build .hx-head .hx-eyebrow { margin-bottom: 8px; }
.ip1-build .hx-head .hx-lede { max-width: none; margin-top: 0; }
@media (min-width: 900px) { .ip1-build .hx-head .hx-lede { white-space: nowrap; } }
.ip1-build .hx-marquee { margin-top: clamp(80px, 8vw, 120px); }

/* path: sticky stop */
.ip1-path { border-radius: 0; }
.ip-track:has(.ip1-path) { background: var(--hx-night); }
.ip1-path-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
.ip1-path .hx-h2 em { display: block; }
.ip1-rail { position: relative; list-style: none; margin: 0; padding: 0 0 0 54px; display: grid; gap: 14px; }
.ip1-rail-line { position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: rgba(252,247,235,.12); border-radius: 2px; }
.ip1-rail-line i { position: absolute; inset: 0; display: block; background: linear-gradient(var(--intigris-coral), #ffb08f); transform-origin: top; transform: scaleY(0); border-radius: 2px; box-shadow: 0 0 14px rgba(255,95,54,.6); }
.ip1-step { position: relative; }
.ip1-node { position: absolute; left: -54px; top: 22px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--hx-night); border: 1px solid rgba(252,247,235,.25); color: #fff; transition: background .6s ease, border-color .6s ease, box-shadow .6s ease; }
.ip1-node i { width: 8px; height: 8px; border-radius: 50%; background: rgba(252,247,235,.4); transition: background .6s ease; }
.ip1-node svg { width: 17px; height: 17px; }
.ip1-step.on .ip1-node { background: var(--intigris-coral); border-color: var(--intigris-coral); }
.ip1-step.now .ip1-node { box-shadow: 0 0 0 8px rgba(255,95,54,.18); }
.ip1-step.now .ip1-node i { background: #fff; }
.ip1-card { padding: 22px 26px; border-radius: 22px; background: rgba(252,247,235,.04); border: 1px solid rgba(252,247,235,.08); opacity: .42; transform: translateX(10px); transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1), background .7s ease, border-color .7s ease; }
.ip1-step.on .ip1-card { opacity: 1; transform: none; }
.ip1-step.now .ip1-card { background: rgba(252,247,235,.09); border-color: rgba(255,95,54,.45); }
.ip1-card h3 { margin: 6px 0 6px; font-size: clamp(22px, 2vw, 28px); font-weight: 500; letter-spacing: -.02em; color: #fcf7eb; }
.ip1-card p { margin: 0; color: rgba(252,247,235,.72); font-size: 16px; line-height: 1.55; max-width: 52ch; }
.ip1-m { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.ip1-link { display: inline-flex; gap: 8px; margin-top: 12px; color: #fcf7eb; font-weight: 500; font-size: 15px; text-decoration: underline; text-decoration-color: rgba(255,95,54,.7); text-underline-offset: 5px; }
.ip1-link:hover { text-decoration-color: #fcf7eb; }
@media (max-width: 899px) { .ip1-path-grid { grid-template-columns: 1fr; } }

/* plans: title on two rows */
.ip1-plans .hx-head { max-width: none; } .ip1-plans .hx-h2 em { display: block; }

/* workplace + lead */
.ip1-wp { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(24px, 5vw, 80px); align-items: end; margin-bottom: clamp(36px, 4vw, 56px); }
.ip1-wp .hx-head { margin-bottom: 0; }
.ip1-wp ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ip1-wp li { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 16px; background: #fff; border: 1px solid rgba(42,23,8,.08); font-weight: 500; color: var(--hx-ink); }
.ip1-wp li span { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--intigris-coral); color: #fff; }
.ip1-wp li svg { width: 16px; height: 16px; }
@media (max-width: 899px) { .ip1-wp { grid-template-columns: 1fr; } }

/* fractional AI lead, final ('Frac 2', Bing 2026-12-09): a photo card; CSS reveal (was a one-off GSAP tween) */
.fr { margin-top: 18px; opacity: 0; transform: translateY(60px) scale(.98); transition: opacity 1s ease, transform 1.2s cubic-bezier(.22,.61,.36,1); }
.fr.in { opacity: 1; transform: none; }
.fr .hx-frac { margin-top: 0; }
.frB { min-height: 560px; grid-template-columns: minmax(0, .95fr) minmax(0, 1fr); align-items: end; }
.hx-photo.frB-ph { position: absolute; inset: 0; z-index: -2; border-radius: 0; box-shadow: none; }
.frB::after { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(90deg, rgba(20,12,6,.95) 0%, rgba(20,12,6,.84) 36%, rgba(20,12,6,.28) 68%, rgba(20,12,6,.08) 100%), linear-gradient(0deg, rgba(20,12,6,.55), transparent 45%); }
.frB-r { position: relative; align-self: stretch; min-height: 100%; }
.fr-chip { position: absolute; top: 0; right: 0; z-index: 2; display: inline-flex; align-items: center; gap: 8px; padding: 8px 13px; border-radius: 999px; font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: #fff; background: rgba(255,95,54,.88); box-shadow: 0 0 34px -4px rgba(255,95,54,.75); }
.fr-chip i { width: 6px; height: 6px; border-radius: 50%; background: #fff; animation: frPulse 1.8s ease-in-out infinite; }
@keyframes frPulse { 50% { opacity: .35; } }
.fr-glass { position: absolute; left: 0; right: 0; bottom: 0; z-index: 2; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.fr-glass div { padding: 12px 14px; border-radius: 16px; background: rgba(20,12,6,.46); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); border: 1px solid rgba(252,247,235,.18); }
.fr-glass b { display: block; font-size: 22px; font-weight: 500; letter-spacing: -.02em; color: #ff8a6a; }
.fr-glass span { font-size: 12.5px; color: rgba(252,247,235,.82); }
@media (max-width: 960px) {
  .frB { grid-template-columns: minmax(0, 1fr); min-height: 0; }
  .frB::after { background: linear-gradient(0deg, rgba(20,12,6,.96) 0%, rgba(20,12,6,.86) 55%, rgba(20,12,6,.3) 100%); }
  .frB-r { min-height: 0; display: grid; gap: 12px; }
  .fr-chip, .fr-glass { position: relative; inset: auto; }
  .fr-chip { justify-self: start; }
}
@media (max-width: 560px) { .fr-glass b { font-size: 18px; } .fr-glass div { padding: 10px; } .fr-glass span { font-size: 11.5px; } }
@media (prefers-reduced-motion: reduce) { .fr { opacity: 1 !important; transform: none !important; } .fr-chip i { animation: none; } }

/* ===== What we build, colourway 'WB 2' (Bing 2026-12-09): white cards, coral animation panels ===== */
.ip1-build .hx-bento-visual { background: radial-gradient(90% 80% at 90% 0%, rgba(255,196,160,.55), transparent 60%), linear-gradient(140deg, #ff9166 0%, var(--intigris-coral) 50%, #e0501f 100%); }
.ip1-build .hx-ico { background: var(--intigris-coral); color: #fff; }

/* ===== tools banner, final ('Banner 1', Bing 2026-12-09): coral band, cream words, dark label tag ===== */
.tb { margin-top: clamp(80px, 8vw, 120px); }
.tb-track { display: flex; width: max-content; animation: tbSlide 48s linear infinite; }
.tb-track > div { display: flex; flex: none; }
.tb-track span { display: inline-flex; align-items: center; white-space: nowrap; }
.tb-track i { font-style: normal; }
@keyframes tbSlide { to { transform: translateX(-50%); } }
.tb .tb-band { position: relative; overflow: hidden; padding: clamp(14px, 1.5vw, 20px) 0; background: radial-gradient(60% 120% at 85% 0%, rgba(255,196,160,.45), transparent 60%), linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 45%, #d9481f 100%); }
.tb .tb-track b { font-size: clamp(22px, 2.5vw, 36px); font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; }
.tb .tb-track i { margin: 0 .8em; font-size: clamp(11px, 1.1vw, 15px); color: var(--intigris-dark-brown, #402301); }
.tb .tb-tag { position: absolute; z-index: 2; left: clamp(16px, 4vw, 64px); top: 50%; transform: translateY(-50%); padding: 8px 14px; border-radius: 999px; background: var(--hx-night, #0e0804); color: #fcf7eb; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; }
/* the words slide in from under a coral fade behind the tag */
.tb .tb-band::before { content: ''; position: absolute; z-index: 1; left: 0; top: 0; bottom: 0; width: clamp(200px, 30vw, 460px); background: linear-gradient(90deg, #ff8a5c 0%, #ff8a5c 55%, rgba(255,138,92,0) 100%); pointer-events: none; }
@media (max-width: 700px) { .tb .tb-tag { position: relative; left: auto; top: auto; transform: none; display: table; margin: 0 auto 14px; } .tb .tb-band::before { display: none; } }
@media (prefers-reduced-motion: reduce) { .tb-track { animation: none; } }
/* items that were coral-on-coral: the AI step in the flow goes dark, the AI-policy chip goes solid */
.ip1-build .hx-flow-nodes .ai { background: var(--hx-night, #0e0804); color: #ff8a6a; border-color: transparent; }
.ip1-build .hx-skills .pol { background: #eef3e8; color: #3f5a2f; }

/* ===== AI workplace on orange, final ('WP 1', Bing 2026-12-09) ===== */
.hx-sheet.ipw { position: relative; isolation: isolate; color: #fcf7eb; background: radial-gradient(70% 55% at 88% 0%, rgba(255,196,160,.45), transparent 60%), linear-gradient(140deg, #ff9166 0%, var(--intigris-coral) 42%, #d9481f 82%, #b23a14 100%); }
/* the WP 2 background (Bing 2026-12-09): a soft light that follows the mouse over the coral */
.ipw::before { content: ''; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: radial-gradient(560px circle at var(--mx, 75%) var(--my, 18%), rgba(255,232,214,.38), transparent 62%); }
.ipw .ip1-wp .hx-eyebrow { color: var(--intigris-dark-brown, #402301); }
.ipw .hx-h2 { color: #fcf7eb; }
.ipw .hx-h2 em { color: var(--intigris-dark-brown, #402301); }
.ipw .hx-lede { color: rgba(252,247,235,.9); font-weight: 450; }
.ipw .ip1-wp li { background: #fcf7eb; border-color: transparent; box-shadow: 0 22px 44px -30px rgba(110,28,0,.7); }
.ipw .ip1-wp li span { background: var(--intigris-dark-brown, #402301); }
.ipw .hx-frac { box-shadow: 0 50px 100px -40px rgba(90,22,0,.65); }
.ipw .hx-bridge { border: 0; color: var(--hx-ink, #2a1708); background: #fcf7eb; box-shadow: 0 30px 60px -40px rgba(110,28,0,.6); }
`;
