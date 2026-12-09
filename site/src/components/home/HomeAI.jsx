/* ==================================================================== */
/*  HOMEPAGE · AI SOLUTIONS view (index, mode = ai, the default)         */
/*  v2 "futuristic" redesign (Bing 2026-11-25): own look, does not need  */
/*  to match the Salesforce view. Inspiration: openwhispr.com (clean     */
/*  bento cards with live mini product demos) + dark AI-tech hero with   */
/*  a live neural canvas and scroll transitions (sticky ladder,          */
/*  horizontal method track, word-by-word statement).                    */
/*  Content = the Agentris market proposition (Bitbucket                 */
/*  intigris/agentris-market-proposition, 20 Nov 2026) under the         */
/*  Intigris brand (decision 1A). AI-ify = umbrella approach; the AI     */
/*  Readiness Scan is the light "step 0" below it (decision 2).          */
/*  Rules: no prices, no free check, no "fixed prices", system-          */
/*  independent, no certification claims, no tool logos (text only).     */
/*  Motion: GSAP + ScrollTrigger (page copy synced with Lenis, npm copy  */
/*  elsewhere); everything is static for prefers-reduced-motion and the  */
/*  pinned/horizontal parts fall back to plain stacks below 900px.       */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { scrollShift } from '../../lib/scrollShift.js';
import { tx, lp } from '../../lib/i18n.js';
import { V3Styles } from '../../legacy/components/CloudKitV3.jsx';
import { CkStyles } from '../../legacy/components/CloudKit.jsx';
import { TalkChatAsk, TkStyles } from './TalkVariants.jsx';
import { useHeadingReveal } from '../../lib/headingReveal.js';

/* ---------- Hero colours: look C "coral + paper" (chosen by Bing 2026-11-25) ----------
   Salesforce coral gradient, dark-brown neural lines, paper console and stats.
   Earlier looks (dark / A same as Salesforce / B sunset) are in git history (commit d2608e2). */
const PALETTE = { line: [64, 35, 1, .26], hot: [252, 247, 235, .75], dot: 'rgba(64,35,1,.45)', dotHot: 'rgba(252,247,235,.95)' };
/* the visitor just flipped the AI / Salesforce selector (set in apps/index.jsx):
   the new hero's selector then slides its thumb over instead of jumping */
export const justSwitched = () => typeof window !== 'undefined' && Date.now() - (window.__modeSwitchAt || 0) < 1500;

const isBrowser = typeof window !== 'undefined';
const reduced = () => isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const wide = () => isBrowser && window.matchMedia('(min-width: 900px)').matches;

/* ---------- GSAP loader: the page's own copy (synced with Lenis) or npm ---------- */
function loadGsap() {
  const w = window;
  if (w.gsap && w.ScrollTrigger) return Promise.resolve({ gsap: w.gsap, ScrollTrigger: w.ScrollTrigger, SplitText: w.SplitText });
  return Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText')])
    .then(([a, b, c]) => ({ gsap: a.gsap || a.default, ScrollTrigger: b.ScrollTrigger, SplitText: c.SplitText }));
}
function useGsap(ref, setup) {
  useEffect(() => {
    if (reduced()) return;
    let ctx, alive = true;
    loadGsap().then((g) => {
      if (!alive || !ref.current) return;
      g.gsap.registerPlugin(g.ScrollTrigger, ...(g.SplitText ? [g.SplitText] : []));
      ctx = g.gsap.context(() => setup({ ...g, root: ref.current }), ref.current);
      clearTimeout(window.__hxRefresh);
      window.__hxRefresh = setTimeout(() => { g.ScrollTrigger.sort && g.ScrollTrigger.sort(); g.ScrollTrigger.refresh(); }, 300);
    });
    return () => { alive = false; ctx && ctx.revert(); };
  }, []);
}
/* "in" once the element is on screen (CSS-driven micro animations) */
function useIn(threshold = 0.25) {
  const ref = useRef(null); const [inV, setIn] = useState(false);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    if (!('IntersectionObserver' in window) || reduced()) { setIn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setIn(true); io.disconnect(); } }, { threshold });
    io.observe(el); return () => io.disconnect();
  }, []);
  return [ref, inV];
}
/* cursor spotlight on cards: sets --mx / --my */
const spot = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px'); e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
const Arrow = () => <span className="hx-arrow" aria-hidden="true">→</span>;
/* office photos, Asterweg 71 (Bing 2026-12-09: a human touch in the AI sections). Web copies in
   public/assets/photos/office; the masters are on the shared drive (03 Brand & Templates/Photos). */
const OFFICE_CAP = () => tx('Our office · Asterweg 71', 'Ons kantoor · Asterweg 71');
const Photo = ({ src, alt = '', className = '', pos, cap, children }) => (
  <figure className={'hx-photo ' + className}>
    <img src={'/assets/photos/office/' + src + '.webp'} alt={alt} loading="lazy" decoding="async" data-par="" style={pos ? { objectPosition: pos } : undefined} />
    {cap && <figcaption className="hx-photo-cap hx-mono"><i />{cap}</figcaption>}
    {children}
  </figure>
);
/* soft parallax on every photo inside ref (scroll events, so it works with Lenis and after a variant switch) */
function usePhotoParallax(ref, dep) {
  useEffect(() => {
    const root = ref.current; if (!root || reduced()) return undefined;
    const imgs = [...root.querySelectorAll('img[data-par]')]; if (!imgs.length) return undefined;
    let raf = 0;
    const run = () => {
      raf = 0; const vh = window.innerHeight;
      imgs.forEach((im) => { const r = im.parentElement.getBoundingClientRect(); if (r.bottom < -50 || r.top > vh + 50) return;
        const p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2)));
        im.style.transform = 'translate3d(0,' + (p * 6).toFixed(2) + '%,0) scale(1.14)'; });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(run); };
    run(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, [dep]);
}
/* TEMP preview switch: ?<key>=1..n picks a variation (0 = the current design) */
function usePreviewVariant(key, max) {
  const [v, setV] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(window.location.search).get(key); if (n >= 1 && n <= max) setV(n); }, []);
  return v;
}
const scrollToId = (id) => { const el = document.getElementById(id); if (!el) return; if (window.lenis) window.lenis.scrollTo(el, { offset: -20 }); else el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth' }); };

/* ---------- icons ---------- */
const ICONS = {
  agent: <><rect x="4" y="7" width="16" height="12" rx="3" /><path d="M12 3v4M9 12h.01M15 12h.01M9 16h6" /></>,
  flow: <><circle cx="5" cy="12" r="2" /><circle cx="19" cy="6" r="2" /><circle cx="19" cy="18" r="2" /><path d="M7 12h5l5-6M12 12l5 6" /></>,
  cloud: <><path d="M7 18a5 5 0 01-.6-9.96A6 6 0 0118 9a4 4 0 01-1 7.87" /><path d="M8 18h9" /></>,
  link: <><path d="M9 7H6a3 3 0 000 6h3M15 7h3a3 3 0 010 6h-3M8 10h8" /><path d="M12 17v4" /></>,
  doc: <><path d="M7 3h7l5 5v13H7z" /><path d="M14 3v5h5M10 13h6M10 17h6" /></>,
  route: <><circle cx="5" cy="6" r="2" /><circle cx="5" cy="18" r="2" /><circle cx="19" cy="12" r="2" /><path d="M7 6h3a4 4 0 014 4v0a2 2 0 002 2h1M7 18h3a4 4 0 004-4" /></>,
  team: <><circle cx="9" cy="8" r="3" /><circle cx="17" cy="9" r="2.4" /><path d="M3 20a6 6 0 0112 0M15 20a5 5 0 016-4.6" /></>,
  learn: <><path d="M4 19V6a2 2 0 012-2h12a2 2 0 012 2v13" /><path d="M2 19h20M9 9h6M9 13h4" /></>,
  scan: <><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3M8 11h6M11 8v6" /></>,
  build: <><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" /></>,
  run: <><path d="M3 12h4l3-8 4 16 3-8h4" /></>,
  spark: <><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z" /></>,
};
const Icon = ({ k }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[k]}</svg>;

/* Section heading with a word-rise reveal (SplitText, see SiteAIHome) */
const Head = ({ eyebrow, a, b, lede, center }) => (
  <div className={'hx-head' + (center ? ' hx-head--c' : '')}>
    <span className="hx-eyebrow"><i />{eyebrow}</span>
    <h2 className="hx-h2 hx-split">{a} <em>{b}</em></h2>
    {lede && <p className="hx-lede">{lede}</p>}
  </div>
);

/* ==================================================================== */
/*  0 · HERO (AI view only): neural canvas, scramble word, agent console  */
/* ==================================================================== */
function NeuralCanvas({ palette = PALETTE }) {
  const ref = useRef(null);
  const pal = useRef(palette); pal.current = palette;
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const host = c.parentElement;
    const ctx = c.getContext('2d'); let W = 0, H = 0, dpr = 1, raf = 0, on = true;
    const mouse = { x: -9999, y: -9999 };
    let pts = [];
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = c.clientWidth; H = c.clientHeight; c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, (W * H) / 14000));
      pts = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35, r: Math.random() * 1.6 + .6, hot: Math.random() < .18 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      for (const p of pts) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        const dx = mouse.x - p.x, dy = mouse.y - p.y, d = Math.hypot(dx, dy);
        if (d < 180) { p.x += dx * .006; p.y += dy * .006; }
      }
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i];
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j], d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 130) {
            const near = Math.hypot(mouse.x - a.x, mouse.y - a.y) < 200;
            const P = pal.current, c2 = near ? P.hot : P.line;
            ctx.strokeStyle = `rgba(${c2[0]},${c2[1]},${c2[2]},${(1 - d / 130) * c2[3]})`;
            ctx.lineWidth = near ? 1 : .7; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of pts) {
        ctx.fillStyle = p.hot ? pal.current.dotHot : pal.current.dot;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.hot ? p.r + .8 : p.r, 0, Math.PI * 2); ctx.fill();
      }
    };
    const loop = () => { if (on) draw(); raf = requestAnimationFrame(loop); };
    size(); draw();
    const move = (e) => { const r = c.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    const leave = () => { mouse.x = mouse.y = -9999; };
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; });
    io.observe(c);
    window.addEventListener('resize', size);
    host.addEventListener('pointermove', move); host.addEventListener('pointerleave', leave);
    if (!reduced()) raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', size); host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', leave); };
  }, []);
  return <canvas ref={ref} className="hx-canvas" aria-hidden="true" />;
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789<>/_#';
function Scramble({ words }) {
  const [i, setI] = useState(0);
  const [txt, setTxt] = useState(words[0]);
  useEffect(() => {
    const t = setTimeout(() => setI((k) => (k + 1) % words.length), i === 0 ? 3600 : 2400);
    return () => clearTimeout(t);
  }, [i]);
  useEffect(() => {
    const target = words[i]; if (reduced()) { setTxt(target); return; }
    let f = 0, raf; const N = 22;
    const step = () => {
      f++;
      const keep = Math.floor((f / N) * target.length);
      setTxt(target.split('').map((ch, k) => (k < keep || ch === ' ' ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0])).join(''));
      if (f < N) raf = requestAnimationFrame(step); else setTxt(target);
    };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [i]);
  /* ghost stacks every word so the slot is as wide as the widest one in pixels ('Workflows.' is wider than 'Processes.'; Bing 2026-12-07: the dot was clipped) */
  return <span className="hx-scramble"><span aria-hidden="true" className="hx-scramble-ghost">{words.map((w) => <span key={w}>{w}.</span>)}</span><span className="hx-scramble-live">{txt}<b>.</b></span></span>;
}

const CONSOLE = () => [
  { k: 'run', t: tx('Reading meeting notes', 'Gespreksverslag lezen'), ok: tx('14 requirements found', '14 eisen gevonden') },
  { k: 'run', t: tx('Matching earlier quotes', 'Eerdere offertes vergelijken'), ok: tx('3 similar quotes', '3 vergelijkbare offertes') },
  { k: 'run', t: tx('Drafting the quote', 'Offerte opstellen'), ok: tx('Draft ready', 'Concept klaar'), bar: true },
  { k: 'hold', t: tx('Waiting for approval', 'Wacht op goedkeuring'), ok: tx('Consultant approved', 'Consultant akkoord') },
];
function AgentConsole() {
  const L = CONSOLE();
  const [s, setS] = useState(0); /* odd = step running, even = step done */
  useEffect(() => {
    if (reduced()) { setS(L.length * 2); return; }
    const t = setTimeout(() => setS((v) => (v >= L.length * 2 + 3 ? 0 : v + 1)), s === 0 ? 700 : s % 2 ? 1300 : 500);
    return () => clearTimeout(t);
  }, [s]);
  return (
    <div className="hx-console">
      <div className="hx-console-top">
        <span className="hx-dots"><i /><i /><i /></span>
        <span className="hx-mono">agent://quote-writer</span>
        <span className="hx-live"><i />live</span>
      </div>
      <div className="hx-console-body">
        {L.map((l, k) => {
          const state = s > k * 2 + 1 ? 'done' : s === k * 2 + 1 ? 'busy' : 'todo';
          return (
            <div key={k} className={'hx-cl hx-cl--' + state + (l.k === 'hold' ? ' hx-cl--hold' : '')}>
              <span className="hx-cl-ico">{state === 'done' ? '✓' : state === 'busy' ? <i className="hx-spin" /> : '·'}</span>
              <div>
                <b>{l.t}</b>
                {state === 'done' && <small>{l.ok}</small>}
                {l.bar && state !== 'todo' && <span className="hx-cl-bar"><i className={state === 'done' ? 'full' : ''} /></span>}
              </div>
            </div>
          );
        })}
      </div>
      <div className="hx-console-foot hx-mono">
        <span>{tx('human in the loop', 'mens in de loop')}</span>
        <span>{tx('illustrative demo', 'illustratieve demo')}</span>
      </div>
    </div>
  );
}

/* simple floating agents (Bing 2026-11-25: replaces the tool labels, no text) */
const AGENT_SPOTS = [[4, 18, 1], [41, 11, .8], [94, 16, .9], [3, 74, .85], [56, 70, .75], [93, 82, 1.05], [55, 15, .7]];
const AgentGlyph = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3.2v3" /><circle cx="12" cy="2.6" r=".9" fill="currentColor" stroke="none" />
    <rect x="5" y="6.5" width="14" height="11.5" rx="4" />
    <circle cx="9.5" cy="12" r="1.25" fill="currentColor" stroke="none" /><circle cx="14.5" cy="12" r="1.25" fill="currentColor" stroke="none" />
    <path d="M10 15.2h4" /><path d="M3 11v3M21 11v3" />
  </svg>
);
/* Hero CTAs + trust checks (Bing 2026-12-01, taken from the Agentris concept site hero). Chosen layout V8:
   switcher above the title, lede, the two buttons under the lede; the agent console on the right with the three
   checks stacked under it. Earlier variations V1-V7: git history 7a1c082 / 3ac4b5b / db05aaa / 86ff2ce.
   Links point to the future AI-ify scan and workshop pages (phase 2): change them here. */
const AI_LINKS = { scan: '/ai-ify-scan', workshops: '/ai-workshops', impl: '/ai-implementations' };
/* Agentris ladder: a button at the bottom of each card (Bing 2026-12-07; labels as on the Agentris concept site) */
const LADDER_LINKS = () => ({
  learn: [AI_LINKS.workshops, tx('Workshops', 'Workshops')],
  scan: [AI_LINKS.scan, tx('AI-ify scan', 'AI-ify-scan')],
  build: [AI_LINKS.impl, tx('Implementations', 'Implementaties')],
  run: [AI_LINKS.impl + '#manage', tx('Manage & improve', 'Beheer & verbeteren')],
});
const LadderBtn = ({ k }) => { const [href, label] = LADDER_LINKS()[k]; return <a className="hx-pp-btn" href={lp(href)}>{label} <Arrow /></a>; };
const HERO_CHECKS = () => [
  { k: 'loc', t: tx('On site or online', 'Op locatie of online') },
  { k: 'sys', t: tx('System-independent', 'Systeemonafhankelijk') },
  { k: 'lang', t: tx('Dutch or English', 'Nederlands of Engels') },
];
const TrustIco = ({ k }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    {k === 'loc' && <><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>}
    {k === 'sys' && <><rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8M12 16v4" /></>}
    {k === 'lang' && <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" /></>}
  </svg>
);
function HeroCtas() {
  return (
    <div className="hx-hero-ctas">
      <a className="hx-btn hx-btn--glow" href={lp(AI_LINKS.scan)}>{tx('Do the AI scan', 'Doe de AI-scan')} <Arrow /></a>
      <a className="hx-btn hx-btn--ghost" href={lp(AI_LINKS.workshops)}>{tx('Discover our workshops', 'Ontdek onze workshops')}</a>
    </div>
  );
}
function HeroChecks() {
  return (
    <ul className="hx-checks">
      {HERO_CHECKS().map((c) => <li key={c.k}><span className="hx-checks-ico"><TrustIco k={c.k} /></span>{c.t}</li>)}
    </ul>
  );
}

function AiHero({ mode, onMode, onCta }) {
  const ref = useRef(null);
  const [arrive] = useState(() => justSwitched());
  useEffect(() => { if (!arrive) return; const t = setTimeout(() => ref.current && ref.current.classList.remove('is-arriving'), 1500); return () => clearTimeout(t); }, []);
  const words = tx('Team|Processes|Workflows|Business', 'Team|Processen|Workflows|Business') /* Bing 2026-11-25: 'AI-ify your team, processes, workflows…'; 'Back office' dropped (too wide) */.split('|');
  useGsap(ref, ({ gsap }) => {
    /* Smooth intro (Bing 2026-12-01: the switch Salesforce → AI felt glitchy):
       - .is-arriving hides these elements in CSS from the very first frame; the from-tweens below take over
         (immediateRender), then the class goes, so nothing flashes visible → invisible → visible.
       - .hx-intro switches off the buttons' hover transition while GSAP moves them (they juddered).
       - console: plain slide-up (no 3D tilt), the three checks follow it one by one. */
    const root = ref.current;
    root.classList.add('hx-intro');
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => root.classList.remove('hx-intro') });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.hx-hero-lede', { y: 22, opacity: 0, duration: .8 }, '-=.6')
      .from('.hx-hero-ctas .hx-btn', { y: 16, opacity: 0, duration: .7, stagger: .08 }, '-=.55')
      .from('.hx-console', { y: 28, opacity: 0, duration: 1, force3D: true }, .35)
      .from('.hx-checks li', { y: 14, opacity: 0, duration: .6, stagger: .09 }, .85)
      .from('.hx-agent', { scale: 0, opacity: 0, duration: .7, stagger: .06, ease: 'back.out(2)' }, .5);
    root.classList.remove('is-arriving');
    gsap.to('.hx-hero-inner', { yPercent: -12, opacity: .35, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: .5 } });
  });
  return (
    <section className={'hx-hero' + (arrive ? ' is-arriving' : '')} data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      {AGENT_SPOTS.map(([x, y, sc], i) => (
        <span key={i} className={'hx-agent' + (i % 3 === 0 ? ' is-busy' : '')} aria-hidden="true"
          style={{ left: x + '%', top: y + '%', '--s': sc, '--d': (-i * 1.3) + 's' }}><AgentGlyph /><i /></span>
      ))}
      <div className="container-wide hx-hero-inner">
        <div className="hx-hero-copy">
          {/* glossy selector, same look as on the Salesforce hero (Hero.jsx .mode-toggle) */}
          <div className="hx-mode" role="tablist" aria-label={tx('Choose solutions view', 'Kies weergave')} data-mode={mode}>
            <span className="hx-mode-thumb" aria-hidden="true" />
            <button type="button" role="tab" aria-selected={mode === 'ai'} className={mode === 'ai' ? 'on' : ''} onClick={() => onMode && onMode('ai')}>{tx('AI solutions', 'AI-oplossingen')}</button>
            <button type="button" role="tab" aria-selected={mode === 'salesforce'} className={mode === 'salesforce' ? 'on' : ''} onClick={() => onMode && onMode('salesforce')}>{tx('Salesforce solutions', 'Salesforce-oplossingen')}</button>
          </div>
          <h1 className="hx-h1">
            <span className="hx-mask"><span className="hx-line">{tx('AI-ify', 'AI-ify je')}</span></span>
            <span className="hx-mask"><span className="hx-line">{tx('your ', '')}<Scramble words={words} /></span></span>
          </h1>
          <p className="hx-hero-lede">{tx('From “we do something with Claude” to processes where AI agents save time every day. With a proven method, and a team that actually builds it.',
            'Van “we doen iets met Claude” naar processen waarin AI-agents elke dag tijd besparen. Met een bewezen methode, en een team dat het ook echt bouwt.')}</p>
          <HeroCtas />
        </div>
        <div className="hx-hero-side">
          <AgentConsole />
          {/* stats cards and the two buttons removed (Bing 2026-11-25); new CTAs under the console (2026-12-01) */}
          <HeroChecks />
        </div>
      </div>
      <HxStyles />
    </section>
  );
}

/* ==================================================================== */
/*  1 · The AI gap: the statement lights up word by word while scrolling  */
/* ==================================================================== */
/* ---------- The AI gap cards: G3 'animated visuals' (chosen by Bing 2026-11-30; G1/G2/G4/G5 in git history 1fdd423).
   Every visual goes from chaos to order (7 s CSS loop).
   - No structure: V1's loose chips fly into an 'AI policy' document and become its lines (Bing 2026-11-30)
   - A legal duty: V1 (papers → record folder + §4 stamp) plus a '✓ measures in place' label
   - Tools, not processes: three new versions to compare, ?anim=1|2|3 (default 1)
   Earlier versions of all nine animations: git history 00cfef1. ---------- */
const NS_CHIPS = () => [
  [tx('my own prompt', 'mijn eigen prompt'), tx('shared prompts', 'gedeelde prompts'), 6, 12, -8],
  ['copy-paste', tx('templates', 'templates'), 56, 8, 7],
  [tx('no policy', 'geen beleid'), tx('AI policy', 'AI-beleid'), 24, 44, -5],
  [tx('random tool', 'losse tool'), tx('approved tools', 'vaste tools'), 60, 46, 9],
  [tx('private account', 'privé-account'), tx('team account', 'teamaccount'), 4, 76, 6],
  [tx('who knows?', 'wie weet?'), tx('one way of working', 'één werkwijze'), 50, 78, -6],
];
const Ord = ({ children, cls = '' }) => <span className={'gv-ord ' + cls}>{children}</span>;
function GapVisual({ k }) {
  /* ---- 1 · no structure: loose chips → lines of an AI policy ---- */
  if (k === 0) return (
    <div className="gv-vis gv-ns" aria-hidden="true">
      <div className="gv-doc"><span className="gv-doc-title">{tx('AI policy', 'AI-beleid')}</span></div>
      {NS_CHIPS().map(([c, o, x, y, r], i) => (
        <span key={c} className="gv-chip" style={{ '--x': x + '%', '--y': y + '%', '--r': r + 'deg', '--gy': (26 + i * 10.5) + '%' }}><b className="c">{c}</b><b className="o"><em>✓</em> {o}</b></span>
      ))}
    </div>
  );
  /* ---- 2 · a legal duty: loose papers → AI literacy record block + §4 stamp + 'measures in place'
     (V1, kept by Bing 2026-11-30 with rounder corners; R1/R2/R3 alternatives in git history 532b8a4) ---- */
  if (k === 1) return (
    <div className="gv-vis gv-b1" aria-hidden="true">
      <div className="gv-folder"><span>{tx('AI literacy record', 'AI-geletterdheidsdossier')}</span></div>
      {[[10, 14, -12], [66, 10, 10], [18, 52, 8], [70, 50, -9]].map(([x, y, r], i) => (
        <span key={i} className="gv-sheet" style={{ '--x': x + '%', '--y': y + '%', '--r': r + 'deg' }}><i /><i /><i /><em>?</em></span>
      ))}
      <span className="gv-stamp">§4 ✓<small>{tx('documented', 'vastgelegd')}</small></span>
      <Ord cls="gv-measures">✓ {tx('measures in place', 'maatregelen genomen')}</Ord>
    </div>
  );
  /* ---- 3 · tools, not processes: switching between apps → one flow with AI in every step
     (T3 + the AI badge from T1, chosen by Bing 2026-11-30; T1/T2 in git history 12337ed) ---- */
  return (
    <div className="gv-vis gv-t3" aria-hidden="true">
      <span className="gv-t3-line"><i /></span>
      {[['Chat', 22, 18, -7, 4], ['Mail', 40, 26, 5, 28], ['CRM', 30, 40, -4, 52], ['Excel', 46, 12, 8, 76]].map(([t, x, y, r, gx], i) => (
        <span key={t} className="gv-app" style={{ '--x': x + '%', '--y': y + '%', '--r': r + 'deg', '--gx': gx + '%', '--z': i, '--d': (i * .25) + 's', '--sd': (i * .22) + 's' }}><small>{t}</small><i /><i /><b className="gv-app-spark"><Icon k="spark" /></b></span>
      ))}
      <span className="gv-t3-cursor"><svg viewBox="0 0 16 20"><path d="M2 2 L2 16 L6 12 L9 18 L11 17 L8 11 L14 11 Z" /></svg></span>
      <span className="gv-pulse gv-pulse--t3" />
      <Ord cls="gv-ord--bottom">✓ {tx('AI in every step', 'AI in elke stap')}</Ord>
    </div>
  );
}
function GapCards({ items }) {
  const [ref, inV] = useIn(.2);
  return (
    <div ref={ref} className={'gv-wrap gv-wrap--3' + (inV ? ' in' : '')}>
      {/* Bing 2026-11-30: say what the three cards are about */}
      <div className="gv-head" style={{ '--i': 0 }}>
        <span className="hx-mono">{tx('WHERE IT GOES WRONG', 'WAAR HET MISGAAT')}</span>
        <h3>{tx('Three Common Problems', 'Drie veelvoorkomende problemen')}</h3>
      </div>
      <div className="gv3">
        {items.map((it, i) => (
          <div key={it.n} className="gv3-card hx-spot" style={{ '--i': i + 1 }} onPointerMove={spot}>
            <GapVisual k={it.v} />
            <div className="gv3-text"><span className="hx-mono hx-num">{it.n}</span><h3>{it.t}</h3><p>{it.d}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AiGap() {
  const ref = useRef(null);
  const statement = tx('Everyone uses AI. Few get real value from it. Most teams try Claude or ChatGPT on their own, without a plan, without rules and without a link to how the work actually runs.',
    'Iedereen gebruikt AI. Weinigen halen er echt waarde uit. De meeste teams proberen Claude of ChatGPT op eigen houtje: zonder plan, zonder afspraken en los van hoe het werk echt loopt.');
  const hot = new Set(tx('Few|get|real|value|from|it.', 'Weinigen|halen|er|echt|waarde|uit.').split('|'));
  const items = [
    { n: '01', v: 0, t: tx('A Lack of Structure', 'Een gebrek aan structuur'), d: tx('Everyone uses their own tool, their own prompts and their own rules. The result depends on who is at the keyboard.', 'Iedereen gebruikt een eigen tool, eigen prompts en eigen regels. Het resultaat hangt af van wie er achter het toetsenbord zit.') },
    { n: '02', v: 2, t: tx('You Use Tools, Not Processes', 'Je gebruikt tools, geen processen'), d: tx('A chatbot next to your systems saves minutes. AI built into the way your work flows is where the real time comes back.', 'Een chatbot naast je systemen bespaart minuten. AI die in je werkprocessen zit, is waar de echte tijd terugkomt.') },
    { n: '03', v: 1, t: tx('Unaware of Legal Duty', 'Onbewust van je wettelijke plicht'), d: tx('Under the EU AI Act (Art. 4), organisations take measures to support their staff’s AI literacy. That includes business use of ChatGPT. Supervision started on 2 August 2026.', 'Onder de EU AI Act (art. 4) nemen organisaties maatregelen om de AI-geletterdheid van hun medewerkers te ondersteunen. Dat geldt ook voor zakelijk gebruik van ChatGPT. Het toezicht loopt sinds 2 augustus 2026.') },
  ];
  useGsap(ref, ({ gsap }) => {
    gsap.fromTo('.hx-gap-text .w', { opacity: .14 }, { opacity: 1, stagger: .1, ease: 'none', scrollTrigger: { trigger: '.hx-gap-text', start: 'top 78%', end: 'bottom 45%', scrub: true } });
    if (ref.current.querySelector('.hx-gap-cards')) gsap.from('.hx-gap-card', { y: 60, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.hx-gap-cards', start: 'top 80%' } });
  });
  return (
    <section className="hx-sheet hx-dark hx-gap" ref={ref}>
      <div className="container-wide">
        <span className="hx-eyebrow"><i />{tx('THE AI GAP', 'DE AI-KLOOF')}</span>
        <p className="hx-gap-text">{statement.split(' ').map((w, i) => <span key={i} className={'w' + (hot.has(w) ? ' hot' : '')}>{w} </span>)}</p>
        <GapCards items={items} />
      </div>
    </section>
  );
}

/* ==================================================================== */
/*  2 · The ladder (sticky): Learn → Scan → Build → Run                  */
/* ==================================================================== */
const RUNGS = () => [
  { k: 'learn', n: '01', t: tx('Learn', 'Leren'), sub: tx('Workshops', 'Workshops'), href: 'ai-workshops',
    d: tx('Your team understands what AI can and can’t do, works with it safely and meets the AI literacy duty.', 'Je team snapt wat AI wel en niet kan, werkt er veilig mee en voldoet aan de AI-geletterdheidsplicht.'),
    li: [tx('Basic, Advanced or tailored', 'Basis, Advanced of maatwerk'), tx('On site or online, Dutch or English', 'Op locatie of online, Nederlands of Engels'), tx('AI literacy record for your files', 'AI-geletterdheidsdossier voor je eigen administratie')] },
  { k: 'scan', n: '02', t: tx('Scan', 'Scannen'), sub: tx('The AI-ify scan', 'De AI-ify-scan'), href: 'ai-method',
    d: tx('We measure where the time goes and which steps an agent can take over, with a business case per use case.', 'We meten waar de tijd zit en welke stappen een agent kan overnemen, met een business case per use case.'),
    li: [tx('Interviews and time measurement', 'Interviews en tijdsmeting'), tx('Opportunity map, scored per step', 'Kansenkaart, gescoord per stap'), tx('Top 3 use cases and a 90-day roadmap', 'Top-3 use cases en een roadmap voor 90 dagen')] },
  { k: 'build', n: '03', t: tx('Build', 'Bouwen'), sub: tx('Pilot & implementation', 'Pilot & implementatie'), href: 'ai-build',
    d: tx('A pilot of 4 to 6 weeks with a clear go/no-go, then on to production in your own systems.', 'Een pilot van 4 tot 6 weken met een heldere go/no-go, daarna door naar productie in je eigen systemen.'),
    li: [tx('Agents and workflow automation', 'Agents en workflow-automatisering'), tx('Connected to the systems you use', 'Gekoppeld aan de systemen die je gebruikt'), tx('Measured against the baseline', 'Gemeten tegen de nulmeting')] },
  { k: 'run', n: '04', t: tx('Run', 'Beheren'), sub: tx('Manage & improve', 'Beheer & verbeteren'), href: 'ai-run',
    d: tx('We measure the effect, keep sharpening the agents and keep the costs of AI under control.', 'We meten het effect, maken de agents steeds beter en houden de kosten van AI in de hand.'),
    li: [tx('Monitoring and fixes', 'Monitoring en fixes'), tx('Monthly improvement rounds', 'Maandelijkse verbeterrondes'), tx('Or a Fractional AI lead at your table', 'Of een Fractional AI-lead aan tafel')] },
];
/* a small live scene per step */
/* Learn scene: "better prompt" (L2, chosen by Bing 2026-11-30; L1/L3/L4/L5 in git history 24dc9c1).
   A weak prompt gets a 3/10 answer; role, goal and format snap in and the answer becomes 9/10. 6 s CSS loop. */
function LearnScene() {
  return (
    <div className="hx-scene hx-scene--learn">
      <div className="hx-l2">
        <div className="hx-l2-prompt"><span className="hx-mono">{tx('prompt', 'prompt')}</span><em>{tx('write an email', 'schrijf een mail')}</em>
          <i className="c1">{tx('role', 'rol')}</i><i className="c2">{tx('goal', 'doel')}</i><i className="c3">{tx('format', 'vorm')}</i></div>
        <div className="hx-l2-out"><div className="hx-l2-lines"><b /><b /><b /></div><span className="hx-l2-score bad">3/10</span><span className="hx-l2-score good">9/10</span></div>
      </div>
    </div>
  );
}
function RungScene({ k }) {
  if (k === 'learn') return <LearnScene />;
  if (k === 'scan') return (
    <div className="hx-scene hx-scene--scan">
      <div className="hx-radar"><i className="hx-sweep" />{[[28, 30], [62, 22], [70, 64], [36, 70], [50, 46]].map(([x, y], i) => <b key={i} style={{ left: x + '%', top: y + '%', '--d': i * .6 + 's' }} />)}</div>
      <div className="hx-scan-legend hx-mono"><span><b className="c" />{tx('high potential', 'hoge potentie')}</span><span><b />{tx('stays human', 'blijft menselijk')}</span></div>
    </div>
  );
  if (k === 'build') return (
    <div className="hx-scene hx-scene--build">
      <svg viewBox="0 0 320 180" aria-hidden="true">
        <path className="hx-wire" d="M40 90 C100 90 100 40 160 40 S220 90 280 90" />
        <path className="hx-wire" d="M40 90 C100 90 100 140 160 140 S220 90 280 90" />
        <path className="hx-wire hx-wire--hot" d="M40 90 C100 90 100 40 160 40 S220 90 280 90" />
        {[[40, 90], [160, 40], [160, 140], [280, 90]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" className={'hx-node' + (i === 3 ? ' hx-node--end' : '')} />)}
      </svg>
      <div className="hx-build-labels hx-mono"><span>input</span><span>agent</span><span>check</span><span>{tx('done', 'klaar')}</span></div>
    </div>
  );
  return (
    <div className="hx-scene hx-scene--run">
      <svg viewBox="0 0 320 140" preserveAspectRatio="none" aria-hidden="true"><path className="hx-spark-fill" d="M0 110 L40 100 L80 104 L120 86 L160 90 L200 66 L240 70 L280 44 L320 30 L320 140 L0 140Z" /><path className="hx-spark" d="M0 110 L40 100 L80 104 L120 86 L160 90 L200 66 L240 70 L280 44 L320 30" /></svg>
      <div className="hx-run-kpis hx-mono"><span>monitoring <b>●</b></span><span>{tx('improvement round', 'verbeterronde')} <b>↻</b></span></div>
    </div>
  );
}
/* ==================================================================== */
/*  3 · Workshops (Learn) · no prices                                    */
/* ==================================================================== */
function AiWorkshops({ onCta }) {
  const ref = useRef(null);
  const W = [
    { tag: tx('BASIC', 'BASIS'), name: tx('AI Foundations & AI Literacy', 'AI-fundamenten & AI-geletterdheid'), meta: tx('Half day · up to 12 people', 'Halve dag · max. 12 deelnemers'),
      li: [tx('What LLMs and agents are, and what AI can and can’t do', 'Wat LLM’s en agents zijn, en wat AI wel en niet kan'), tx('The right tool per task: ChatGPT, Claude, Copilot, Gemini', 'De juiste tool per taak: ChatGPT, Claude, Copilot, Gemini'), tx('Prompting essentials', 'Prompting essentials'), tx('AI Act Art. 4: data & GDPR, hallucinations, AI policy', 'AI Act art. 4: data & AVG, hallucinaties, AI-beleid'), tx('Hands-on with your own daily tasks', 'Hands-on met je eigen dagelijkse taken')],
      cta: tx('Ask about Basic', 'Vraag Basis aan') },
    { tag: 'ADVANCED', featured: true, name: tx('AI Process Automation', 'AI-procesautomatisering'), meta: tx('Full day · up to 12 people', 'Hele dag · max. 12 deelnemers'),
      li: [tx('Everything in Basic', 'Alles uit Basis'), tx('2–3 of your own processes, analysed in advance', '2–3 eigen processen, vooraf geanalyseerd'), tx('Find opportunities for agents and automation together', 'Samen kansen vinden voor agents en automatisering'), tx('Any system: from email to CRM and ERP', 'Elk systeem: van mail tot CRM en ERP'), tx('You leave with a top-5 use-case roadmap', 'Je gaat naar huis met een top-5 use-case-roadmap')],
      cta: tx('Ask about Advanced', 'Vraag Advanced aan') },
    { tag: tx('CUSTOM', 'OP MAAT'), name: tx('Custom AI Programme', 'AI-traject op maat'), meta: tx('Programme · several teams', 'Traject · meerdere teams'),
      li: [tx('Workshops per team or role', 'Workshops per team of rol'), tx('Combined with the AI-ify scan', 'Gecombineerd met de AI-ify-scan'), tx('Your first use case live (proof of concept)', 'Je eerste use case live (proof of concept)'), tx('Training internal AI champions', 'Interne AI-champions opleiden'), tx('AI policy and your AI Act obligations', 'AI-beleid en je AI Act-verplichtingen')],
      cta: tx('Discuss a programme', 'Bespreek een traject') },
  ];
  useGsap(ref, ({ gsap }) => {
    gsap.from('.hx-ws-card', { y: 80, opacity: 0, rotateX: -8, transformOrigin: '50% 100%', duration: 1.1, stagger: .14, ease: 'power3.out', scrollTrigger: { trigger: '.hx-ws-grid', start: 'top 82%' } });
  });
  return (
    <section id="ai-workshops" className="hx-sheet hx-light hx-light--2 hx-ws" ref={ref}>
      <div className="container-wide">
        <Head center eyebrow={tx('STEP 1 · LEARN', 'STAP 1 · LEREN')} a={tx('Get your team', 'Zet je team')} b={tx('working with AI.', 'aan het werk met AI.')}
          lede={tx('Safe, practical and useful the next morning. On site or online, in Dutch or English. On site has our preference: more interaction in the room.',
            'Veilig, praktisch en de volgende ochtend al bruikbaar. Op locatie of online, in het Nederlands of Engels. Op locatie heeft onze voorkeur: meer interactie in de groep.')} />
        <div className="hx-ws-grid">
          {W.map((w) => (
            <div key={w.tag} className={'hx-ws-card hx-spot' + (w.featured ? ' is-featured' : '')} onPointerMove={spot}>
              {w.featured && <span className="hx-badge">{tx('Recommended', 'Aanbevolen')}</span>}
              <span className="hx-mono hx-tag">{w.tag}</span>
              <h3>{w.name}</h3>
              <span className="hx-meta">{w.meta}</span>
              <ul>{w.li.map((l) => <li key={l}>{l}</li>)}</ul>
              <button type="button" className={'hx-btn ' + (w.featured ? 'hx-btn--glow' : 'hx-btn--line')} onClick={onCta}>{w.cta} <Arrow /></button>
            </div>
          ))}
        </div>
        <div className="hx-record">
          <div className="hx-record-doc" aria-hidden="true">
            <span className="hx-mono">ai-literacy-record.pdf</span>
            {[tx('Programme', 'Programma'), tx('Attendance list', 'Presentielijst'), tx('Proof of attendance', 'Bewijs van deelname')].map((t, i) => <div key={t} className="hx-chk" style={{ '--d': i * .4 + 's' }}><i>✓</i>{t}</div>)}
          </div>
          <div>
            <b>{tx('Every workshop includes an AI literacy record', 'Elke workshop levert een AI-geletterdheidsdossier op')}</b>
            <p>{tx('Programme, attendance list and proof of attendance per employee. It supports your measures under Art. 4 of the AI Act; it is not an official certification or quality mark.',
              'Programma, presentielijst en bewijs van deelname per medewerker. Het ondersteunt je maatregelen onder art. 4 van de AI Act; het is geen officiële certificering of keurmerk.')}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================== */
/*  4 · The AI-ify method: horizontal track + notes-to-quote demo        */
/* ==================================================================== */
const STEPS = () => [
  { t: tx('Intake', 'Intake'), d: tx('A conversation with management. We look at your business as one chain of work and pick the processes with the most potential.', 'Een gesprek met directie of eigenaar. We bekijken je bedrijf als één keten van werk en kiezen de processen met de meeste potentie.') },
  { t: tx('As-is', 'As-is'), d: tx('We map the process with the people who run it: which steps, which input, how much time per step.', 'We brengen het proces in kaart met de mensen die het uitvoeren: welke stappen, welke input, hoeveel tijd per stap.') },
  { t: tx('Identify', 'Identificeren'), d: tx('Per step we decide where an agent can help or take over, and what deliberately stays human.', 'Per stap bepalen we waar een agent kan ondersteunen of overnemen, en wat bewust menselijk blijft.') },
  { t: tx('Assess', 'Beoordelen'), d: tx('Every opportunity is scored on repeatability, autonomy and safety, with an estimate of the time saved.', 'Elke kans krijgt een score op herhaalbaarheid, autonomie en veiligheid, plus een inschatting van de besparing.') },
  { t: tx('To-be', 'To-be'), d: tx('We redesign the process: people and agents working together, with clear checkpoints.', 'We herontwerpen het proces: mensen en agents werken samen, met duidelijke controlemomenten.') },
  { t: tx('Plan', 'Plannen'), d: tx('A spec per agent, the choice of tools and models, and agreements on data and security.', 'Specificatie per agent, keuze van tools en modellen, en afspraken over data en beveiliging.') },
  { t: tx('Build', 'Bouwen'), d: tx('We build the agents and automations in your own environment and systems.', 'We bouwen de agents en automatiseringen in je eigen omgeving en systemen.') },
  { t: tx('Measure', 'Meten'), d: tx('We measure the effect against the baseline from step 2 and improve where needed.', 'We meten het effect tegen de nulmeting uit stap 2 en verbeteren waar nodig.') },
];
function NotesToQuote({ onCta }) {
  const [ref, inV] = useIn(.35);
  const out = [tx('Proposal: new planning tool', 'Voorstel: nieuwe planningstool'), tx('Scope: 25 users, ERP connection, training for team leads', 'Scope: 25 gebruikers, ERP-koppeling, training teamleiders'), tx('Planning: start in Q1, in three phases', 'Planning: start in Q1, in drie fases'), tx('Next step: decision meeting before month end', 'Volgende stap: besluitgesprek voor het einde van de maand')];
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inV) return; if (reduced()) { setN(out.length + 1); return; }
    if (n > out.length) return; const t = setTimeout(() => setN(n + 1), n === 0 ? 600 : 900); return () => clearTimeout(t);
  }, [inV, n]);
  const scores = [[tx('Repeatability', 'Herhaalbaarheid'), tx('High', 'Hoog'), .9], [tx('Autonomy', 'Autonomie'), tx('Supporting', 'Ondersteunend'), .55], [tx('Risk', 'Risico'), tx('Low', 'Laag'), .2], [tx('Who signs off', 'Wie tekent af'), tx('A person', 'Een mens'), 1]];
  return (
    <div className={'hx-demo' + (inV ? ' in' : '')} ref={ref}>
      <div className="hx-demo-head">
        <span className="hx-mono hx-tag">{tx('EXAMPLE FROM THE METHOD', 'VOORBEELD UIT DE METHODE')}</span>
        <h3>{tx('Writing quotes: 5 hours each.', 'Offertes schrijven: 5 uur per stuk.')}</h3>
        <p>{tx('The quotes look a lot alike. An agent drafts the quote from the meeting report; the consultant checks it and sends it.', 'De offertes lijken sterk op elkaar. Een agent maakt het concept op basis van het gespreksverslag; de consultant controleert en verstuurt.')}</p>
      </div>
      <div className="hx-demo-io">
        <div className="hx-io hx-io--in">
          <span className="hx-mono">{tx('INPUT · meeting notes', 'INPUT · gespreksnotities')}</span>
          <ul>{[tx('25 users, start in Q1', '25 gebruikers, start in Q1'), tx('needs a link to the ERP', 'moet koppelen met het ERP'), tx('training for team leads', 'training voor teamleiders'), tx('decision before month end', 'besluit voor einde maand')].map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
        <div className="hx-io-agent" aria-hidden="true"><span><Icon k="spark" /></span><i /></div>
        <div className="hx-io hx-io--out">
          <span className="hx-mono">{tx('OUTPUT · draft quote', 'OUTPUT · conceptofferte')}</span>
          {out.map((t, i) => <p key={t} className={i < n ? 'on' : ''}>{t}</p>)}
          <div className={'hx-approve' + (n > out.length ? ' on' : '')}><i>✓</i>{tx('Checked and sent by the consultant', 'Gecontroleerd en verstuurd door de consultant')}</div>
        </div>
      </div>
      <div className="hx-scores">
        {scores.map(([k, v, w]) => <div key={k} className="hx-score"><span>{k}</span><b>{v}</b><i style={{ '--w': w }} /></div>)}
      </div>
      <div className="hx-demo-foot">
        <small>{tx('Illustrative use case, not a customer result.', 'Illustratief voorbeeld van een use case; geen klantresultaat.')}</small>
        <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{tx('Talk about your processes', 'Bespreek jouw processen')} <Arrow /></button>
      </div>
    </div>
  );
}
function AiMethod({ onCta }) {
  const S = STEPS();
  const ref = useRef(null);
  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const wrap = ref.current.querySelector('.hx-mth-track');
      const rail = ref.current.querySelector('.hx-mth-rail');
      const dist = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      const setH = () => { wrap.style.height = (dist() + window.innerHeight) + 'px'; };
      setH(); ScrollTrigger.addEventListener('refreshInit', setH);
      gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true,
        onUpdate: (s) => ref.current && ref.current.style.setProperty('--mp', s.progress.toFixed(3)) } });
      return () => { ScrollTrigger.removeEventListener('refreshInit', setH); wrap.style.height = ''; };
    });
  });
  const Card = ({ s, i }) => (
    <div className={'hx-mcard' + (i < 4 ? ' is-scan' : ' is-up')} onPointerMove={spot}>
      <span className="hx-mcard-n">{String(i + 1).padStart(2, '0')}</span>
      <span className="hx-mono hx-tag">{i < 4 ? tx('AI-ify scan', 'AI-ify-scan') : tx('AI-ify upgrade', 'AI-ify-upgrade')}</span>
      <h3>{s.t}</h3><p>{s.d}</p>
    </div>
  );
  return (
    <section id="ai-method" className="hx-sheet hx-dark hx-method" ref={ref}>
      <div className="hx-mth-track">
        <div className="hx-mth-sticky">
          <div className="hx-mth-rail">
            <div className="hx-mth-intro">
              <Head eyebrow={tx('STEP 2 · THE AI-IFY METHOD', 'STAP 2 · DE AI-IFY-METHODE')} a={tx('Eight steps from', 'Acht stappen van')} b={tx('insight to result.', 'inzicht naar resultaat.')}
                lede={tx('The first four steps are the scan, the last four the upgrade. After each phase you decide whether we carry on. Any process, any sector.',
                  'De eerste vier stappen vormen de scan, de laatste vier de upgrade. Na elke fase beslis jij of we verdergaan. Elk proces, elke branche.')} />
              <span className="hx-mono hx-hint">scroll →</span>
            </div>
            {S.slice(0, 4).map((s, i) => <Card key={i} s={s} i={i} />)}
            <div className="hx-gatecard">
              <span className="hx-mono">GO / NO-GO</span>
              <b>{tx('You decide.', 'Jij beslist.')}</b>
              <p>{tx('With the business case on the table. No lock-in.', 'Met de business case op tafel. Je zit nergens aan vast.')}</p>
            </div>
            {S.slice(4).map((s, i) => <Card key={i + 4} s={s} i={i + 4} />)}
            <div className="hx-mth-end" aria-hidden="true" />
          </div>
          <div className="hx-mth-progress container-wide" aria-hidden="true">
            <span className="hx-mono">scan</span><div><i /></div><span className="hx-mono">upgrade</span>
          </div>
        </div>
      </div>
      <div className="container-wide"><NotesToQuote onCta={onCta} /></div>
    </section>
  );
}

/* ==================================================================== */
/*  5 · What we build: bento with live mini UIs (OpenWhispr-style)       */
/* ==================================================================== */
function MiniAgent() {
  return (
    <div className="hx-mini hx-mini--agent" aria-hidden="true">
      {[[tx('New ticket: invoice question', 'Nieuw ticket: vraag over factuur'), 'in'], [tx('Summary + suggested answer ready', 'Samenvatting + voorstel-antwoord klaar'), 'ai'], [tx('Approve and send?', 'Goedkeuren en versturen?'), 'ask']].map(([t, c], i) => (
        <div key={i} className={'hx-msg hx-msg--' + c} style={{ '--d': i * 1.1 + 's' }}>{c === 'ai' && <Icon k="spark" />}{t}{c === 'ask' && <span className="hx-msg-btns"><b>✓</b><b>✎</b></span>}</div>
      ))}
    </div>
  );
}
function MiniFlow() {
  return (
    <div className="hx-mini hx-mini--flow" aria-hidden="true">
      <svg viewBox="0 0 260 90" preserveAspectRatio="none"><path className="hx-wire" d="M10 45 H250" /><path className="hx-wire hx-wire--hot" d="M10 45 H250" /></svg>
      <div className="hx-flow-nodes hx-mono"><span>trigger</span><span className="ai">AI</span><span>{tx('rule', 'regel')}</span><span>✓</span></div>
    </div>
  );
}
function MiniCrm() {
  return (
    <div className="hx-mini hx-mini--crm" aria-hidden="true">
      <div className="hx-crm-row"><span>Account</span><b>Van Dijk BV</b></div>
      <div className="hx-crm-row"><span>{tx('Next step', 'Volgende stap')}</span><b className="hx-shimmer"><Icon k="spark" />{tx('Follow up on proposal', 'Voorstel opvolgen')}</b></div>
    </div>
  );
}
function MiniHub() {
  return (
    <div className="hx-mini hx-mini--hub" aria-hidden="true">
      <div className="hx-hub-core">AI</div>
      <div className="hx-orbit">{['CRM', 'ERP', 'Mail', 'Docs', 'Planning'].map((t, i) => <span key={t} style={{ '--a': i * 72 + 'deg' }}><em>{t}</em></span>)}</div>
    </div>
  );
}
function MiniDoc() {
  return (
    <div className="hx-mini hx-mini--doc" aria-hidden="true">
      <div className="hx-invoice"><i className="hx-scanline" /><span /><span /><span className="s" /><span /><span className="s" /></div>
      <div className="hx-fields hx-mono">{[tx('supplier', 'leverancier'), tx('amount', 'bedrag'), tx('PO match', 'PO-match')].map((t, i) => <span key={t} style={{ '--d': i * .7 + 's' }}>✓ {t}</span>)}</div>
    </div>
  );
}
function MiniRouter() {
  return (
    <div className="hx-mini hx-mini--router" aria-hidden="true">
      <div className="hx-lanes">
        <div className="hx-lane"><span className="hx-mono">{tx('small model', 'klein model')}</span><i /><i /><i /></div>
        <div className="hx-lane hx-lane--big"><span className="hx-mono">{tx('large model', 'groot model')}</span><i /></div>
      </div>
      <span className="hx-mono hx-router-note">{tx('routine tasks → small · hard ones → large', 'routinetaken → klein · lastige → groot')}</span>
    </div>
  );
}
function MiniWorkplace() {
  const roles = [['Sales', [tx('quote drafts', 'offerteconcepten'), tx('meeting prep', 'gespreksvoorbereiding')]], ['Service', [tx('ticket summaries', 'ticketsamenvattingen'), tx('answer suggestions', 'antwoordvoorstellen')]], ['Finance', [tx('invoice checks', 'factuurcontrole'), tx('month-end notes', 'maandafsluiting')]]];
  const [i, setI] = useState(0);
  useEffect(() => { if (reduced()) return; const t = setInterval(() => setI((k) => (k + 1) % roles.length), 2600); return () => clearInterval(t); }, []);
  return (
    <div className="hx-mini hx-mini--wp" aria-hidden="true">
      <div className="hx-roles">{roles.map(([r], k) => <span key={r} className={k === i ? 'on' : ''}>{r}</span>)}</div>
      <div className="hx-skills" key={i}>{roles[i][1].map((s) => <em key={s}><Icon k="spark" />{s}</em>)}<em className="pol">{tx('AI policy ✓', 'AI-beleid ✓')}</em></div>
    </div>
  );
}
function AiBuild() {
  const ref = useRef(null);
  const B = [
    { k: 'agent', span: 2, mini: <MiniAgent />, t: tx('AI agents', 'AI-agents'), d: tx('Agents that do the work: drafting quotes, summarising tickets, following up, reporting. Always with clear approval moments.', 'Agents die taken uitvoeren: offertes opstellen, tickets samenvatten, opvolgen, rapporteren. Altijd met heldere goedkeuringsmomenten.') },
    { k: 'flow', mini: <MiniFlow />, t: tx('Workflow automation', 'Workflow-automatisering'), d: tx('Predictable, auditable workflows in n8n, Make or Power Automate, where AI does the thinking and the flow stays in charge.', 'Voorspelbare, controleerbare workflows in n8n, Make of Power Automate, waarin AI het denkwerk doet en de flow de regie houdt.') },
    { k: 'cloud', mini: <MiniCrm />, t: tx('AI in the systems you have', 'AI in je bestaande systemen'), d: tx('Set up and use the AI already inside your CRM, ERP or office software, instead of adding yet another tool.', 'De AI die al in je CRM, ERP of kantoorsoftware zit goed inrichten en benutten, in plaats van er nog een tool naast te zetten.') },
    { k: 'link', mini: <MiniHub />, t: tx('Integrations', 'Koppelingen'), d: tx('Let AI work safely with your CRM, ERP, email, documents and planning, for example through MCP connections.', 'AI veilig laten werken met je CRM, ERP, mail, documenten en planning, onder meer via MCP-koppelingen.') },
    { k: 'doc', mini: <MiniDoc />, t: tx('Documents & invoices', 'Documenten & facturen'), d: tx('Invoices, forms and contracts read, checked and lined up for approval automatically.', 'Facturen, formulieren en contracten automatisch uitlezen, controleren en klaarzetten ter goedkeuring.') },
    { k: 'route', span: 2, mini: <MiniRouter />, t: tx('AI costs & model choice', 'AI-kosten & modelkeuze'), d: tx('The right model for the right task. Smart routing, token optimisation and licence advice keep AI affordable as usage grows.', 'Het juiste model voor de juiste taak. Slimme routering, tokenoptimalisatie en licentieadvies houden AI betaalbaar als het gebruik groeit.') },
    { k: 'team', span: 3, mini: <MiniWorkplace />, t: tx('The AI workplace', 'De AI-werkplek'), d: tx('Business AI environments such as Claude, ChatGPT or Copilot: the right licences, shared instructions and skills per role, connections to your data, an AI policy for your people, and insight into usage and costs.', 'Zakelijke AI-omgevingen zoals Claude, ChatGPT of Copilot: de juiste licenties, gedeelde instructies en vaardigheden per rol, koppelingen met je data, een AI-beleid voor je mensen en inzicht in gebruik en kosten.') },
  ];
  const tools = ['CRM', 'ERP', 'Microsoft 365', 'Google Workspace', 'Claude', 'ChatGPT', 'Copilot', 'Gemini', 'n8n', 'Make', 'Power Automate', tx('open-source models', 'open-source modellen'), 'MCP', tx('EU hosting', 'EU-hosting')];
  useGsap(ref, ({ gsap }) => {
    gsap.from('.hx-bento-card', { y: 70, opacity: 0, scale: .96, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.hx-bento', start: 'top 82%' } });
    gsap.fromTo('.hx-path-line i', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.hx-path', start: 'top 85%', end: 'bottom 60%', scrub: true } });
    gsap.from('.hx-path-step', { y: 30, opacity: 0, stagger: .15, duration: .8, ease: 'power2.out', scrollTrigger: { trigger: '.hx-path', start: 'top 80%' } });
  });
  return (
    <section id="ai-build" className="hx-sheet hx-light hx-build" ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('STEP 3 · BUILD', 'STAP 3 · BOUWEN')} a={tx('From idea to an agent', 'Van idee naar een agent')} b={tx('that runs every day.', 'die elke dag meedraait.')}
          lede={tx('We build AI that fits the systems and the way of working you already have. A person at the wheel where it matters, fully automatic where it can be.',
            'We bouwen AI die past in de systemen en werkwijze die je al hebt. De mens aan het stuur waar het moet, volledig automatisch waar het kan.')} />
        <div className="hx-bento">
          {B.map((b) => (
            <div key={b.k} className={'hx-bento-card hx-spot' + (b.span ? ' span-' + b.span : '')} onPointerMove={spot}>
              <div className="hx-bento-visual">{b.mini}</div>
              <div className="hx-bento-text"><span className="hx-ico"><Icon k={b.k} /></span><div><h3>{b.t}</h3><p>{b.d}</p></div></div>
            </div>
          ))}
        </div>
      </div>
      <div className="hx-marquee">
        <span className="hx-mono hx-marquee-label">{tx('System-independent. We work with what you already use', 'Systeemonafhankelijk. We werken met wat je al gebruikt')}</span>
        {[0, 1].map((row) => (
          <div key={row} className={'hx-marquee-row' + (row ? ' rev' : '')} aria-hidden="true">
            <div>{[...tools, ...tools].map((t, i) => <em key={i}>{t}</em>)}</div>
          </div>
        ))}
      </div>
      <div className="container-wide">
        <div className="hx-path">
          <span className="hx-path-line" aria-hidden="true"><i /></span>
          {[[tx('Pilot', 'Pilot'), tx('4–6 weeks. A working result in your own environment, measured against the baseline. Then a go/no-go.', '4–6 weken. Een werkend resultaat in je eigen omgeving, gemeten tegen de nulmeting. Daarna een go/no-go.')],
            [tx('Production', 'Productie'), tx('Scale up to all users: security, monitoring, documentation and handover.', 'Opschalen naar alle gebruikers: beveiliging, monitoring, documentatie en overdracht.')],
            [tx('Run', 'Beheer'), tx('We keep your agents sharp: monitoring, improvements and new use cases.', 'We houden je agents scherp: monitoring, verbeteringen en nieuwe use cases.')]].map(([t, d], i) => (
            <div key={t} className="hx-path-step"><span className="hx-mono">0{i + 1}</span><b>{t}</b><p>{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==================================================================== */
/*  6 · Run & improve + Fractional AI lead + Salesforce bridge           */
/* ==================================================================== */
function AiRun({ onCta, onMode }) {
  const ref = useRef(null);
  const P = [
    { t: tx('Manage', 'Beheer'), h: tx('Keep it running', 'Draaiend houden'), li: [tx('Monitoring of agents and workflows', 'Monitoring van agents en workflows'), tx('Incidents and small fixes', 'Incidenten en kleine fixes'), tx('Updates when models or APIs change', 'Updates bij model- en API-wijzigingen'), tx('Monthly report', 'Maandrapportage')] },
    { t: tx('Improve', 'Verbeteren'), featured: true, h: tx('Better every month', 'Elke maand beter'), li: [tx('Everything in Manage', 'Alles uit Beheer'), tx('Monthly improvement round', 'Maandelijkse verbeterronde'), tx('Cost and model optimisation', 'Kosten- en modeloptimalisatie'), tx('Quarterly review with roadmap', 'Kwartaalreview met roadmap')] },
    { t: tx('Develop', 'Doorontwikkelen'), h: tx('New use cases', 'Nieuwe use cases'), li: [tx('Everything in Improve', 'Alles uit Verbeteren'), tx('Reserved build capacity', 'Gereserveerde bouwcapaciteit'), tx('New agents and connections', 'Nieuwe agents en koppelingen'), tx('One fixed contact', 'Vaste contactpersoon')] },
  ];
  const days = tx('Mon|Tue|Wed|Thu|Fri', 'Ma|Di|Wo|Do|Vr').split('|');
  useGsap(ref, ({ gsap }) => {
    gsap.from('.hx-plan', { y: 60, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', scrollTrigger: { trigger: '.hx-plans', start: 'top 82%' } });
    gsap.from('.hx-frac', { y: 80, opacity: 0, scale: .97, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.hx-frac', start: 'top 85%' } });
  });
  const toSalesforce = () => { onMode && onMode('salesforce'); window.scrollTo({ top: 0, behavior: reduced() ? 'auto' : 'smooth' }); };
  return (
    <section id="ai-run" className="hx-sheet hx-light hx-light--2 hx-run" ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('STEP 4 · RUN & IMPROVE', 'STAP 4 · BEHEREN & VERBETEREN')} a={tx('Lasting results,', 'Blijvend resultaat,')} b={tx('month after month.', 'maand na maand.')}
          lede={tx('AI is never “done”: models change, costs move and your team finds new ideas. Pick the level of care that fits.', 'AI is nooit “af”: modellen veranderen, kosten bewegen en je team bedenkt nieuwe ideeën. Kies het niveau dat past.')} />
        <div className="hx-plans">
          {P.map((p) => (
            <div key={p.t} className={'hx-plan hx-spot' + (p.featured ? ' is-featured' : '')} onPointerMove={spot}>
              {p.featured && <span className="hx-badge">{tx('Recommended', 'Aanbevolen')}</span>}
              <span className="hx-mono hx-tag">{p.t}</span><h3>{p.h}</h3>
              <ul>{p.li.map((l) => <li key={l}>{l}</li>)}</ul>
            </div>
          ))}
        </div>
        <div id="fractional-ai-lead" className="hx-frac" onPointerMove={spot}>
          <div className="hx-frac-copy">
            <span className="hx-eyebrow"><i />{tx('FRACTIONAL AI LEAD', 'FRACTIONAL AI-LEAD')}</span>
            <h3>{tx('An AI lead at the table,', 'Een AI-lead aan tafel,')} <em>{tx('without a permanent hire.', 'zonder vaste aanstelling.')}</em></h3>
            <p>{tx('Not a project, but one consultant who joins you at fixed moments, for example one day a week. They guard your AI course: roadmap, AI champions, governance and the progress of your use cases.',
              'Geen project, maar één vaste consultant die op vaste momenten aanschuift, bijvoorbeeld één dag per week. Die bewaakt je AI-koers: roadmap, AI-champions, governance en de voortgang van je use cases.')}</p>
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{tx('Discuss a fractional AI lead', 'Bespreek een Fractional AI-lead')} <Arrow /></button>
          </div>
          <div className="hx-week" aria-hidden="true">
            <div className="hx-week-days">{days.map((d, i) => <div key={d} className={i === 2 ? 'on' : ''}><span className="hx-mono">{d}</span>{i === 2 && <em>{tx('AI lead', 'AI-lead')}</em>}</div>)}</div>
            <div className="hx-week-stats">
              <div><b>{tx('1 day', '1 dag')}</b><span>{tx('a week', 'per week')}</span></div>
              <div><b>{tx('3 mo', '3 mnd')}</b><span>{tx('minimum', 'minimaal')}</span></div>
              <div><b>1</b><span>{tx('fixed contact', 'vast aanspreekpunt')}</span></div>
            </div>
          </div>
        </div>
        <div className="hx-bridge">
          <div><span className="hx-mono hx-tag">{tx('ALREADY ON SALESFORCE?', 'WERK JE AL MET SALESFORCE?')}</span>
            <b>{tx('You already pay for Agentforce.', 'Je betaalt al voor Agentforce.')} <em>{tx('We switch it on.', 'Wij zetten hem aan.')}</em></b>
            <p>{tx('With the Agentforce Kickstart we build a working agent on your own Salesforce data in two weeks.', 'Met de Agentforce Kickstart bouwen we in twee weken een werkende agent op je eigen Salesforce-data.')}</p></div>
          <div className="hx-bridge-actions">
            <a className="hx-btn hx-btn--dark" href={lp('/quickstarts/agentforce')}>{tx('The Agentforce Kickstart', 'De Agentforce Kickstart')} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--line" onClick={toSalesforce}>{tx('See Salesforce solutions', 'Bekijk Salesforce-oplossingen')}</button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================== */
/*  7 · Why Intigris: dark grid with one spotlight following the cursor   */
/* ==================================================================== */
/* ==================================================================== */
/*  Why Intigris (Bing 2026-12-07): the 'Waarom Agentris' section of the Agentris concept site, as       */
/*  Intigris, under the AI gap. Design W1 (chosen by Bing): the four points with glossy ticks on the     */
/*  left, the example card with a small flow on the right. W2-W5 and the old dark section: git 97540e8.  */
/* ==================================================================== */
const WHY = () => ({
  pts: [
    { icon: 'build', t: tx('From inspiration to implementation.', 'Van inspiratie naar implementatie.'), d: tx('We don’t only train, we build too.', 'We trainen niet alleen, we bouwen ook.') },
    { icon: 'flow', t: tx('Your processes, not theory.', 'Jouw processen, geen theorie.'), d: tx('We work with your tasks, systems and data.', 'We werken met jouw taken, systemen en data.') },
    { icon: 'link', t: tx('System-independent.', 'Systeemonafhankelijk.'), d: tx('We work with the systems you already have: CRM, ERP, Microsoft, Google, n8n or open-source models.', 'We werken met de systemen die je al hebt: CRM, ERP, Microsoft, Google, n8n of open-source modellen.') },
    { icon: 'scan', t: tx('Transparent.', 'Transparant.'), d: tx('A clear go/no-go at every step; you’re never locked in.', 'Een duidelijke go/no-go per stap; je zit nergens aan vast.') },
  ],
  ex: {
    tag: tx('Example from the AI-ify method', 'Voorbeeld uit de AI-ify-methode'),
    t: tx('Writing quotes: 5 hours each', 'Offertes schrijven: 5 uur per stuk'),
    d: tx('Input: loose notes from client meetings. Quotes look very much alike. Score: high on repeatability, low risk. An agent drafts the quote from the meeting notes; the consultant checks it and sends it.',
      'Input: losse notities uit klantgesprekken. Offertes lijken sterk op elkaar. Score: hoog op herhaalbaarheid, laag risico. Een agent maakt het concept op basis van het gespreksverslag; de consultant controleert en verstuurt.'),
    stats: [[tx('High', 'Hoog'), tx('repeatability', 'herhaalbaarheid')], [tx('Low', 'Laag'), tx('risk', 'risico')], [tx('Human', 'Mens'), tx('stays in charge', 'houdt de regie')]],
    flow: [tx('Meeting notes', 'Gespreksnotities'), tx('Agent drafts', 'Agent maakt concept'), tx('Consultant checks', 'Consultant controleert'), tx('Sent', 'Verstuurd')],
    fine: tx('Illustrative example of a use case; not a client result.', 'Illustratief voorbeeld van een use case; geen klantresultaat.'),
  },
});
const WyHead = ({ center }) => (
  <Head center={center} eyebrow={tx('WHY INTIGRIS', 'WAAROM INTIGRIS')} a={tx('No hype, but processes that', 'Geen hype, maar processen die')} b={tx('measurably run faster.', 'aantoonbaar sneller lopen.')}
    lede={tx('We apply our own method to ourselves first. What works for us, we bring to your organisation.', 'We passen onze eigen methode eerst toe op onszelf. Wat bij ons werkt, brengen we naar jouw organisatie.')} />
);
/* the example card: tag, title, a small flow that lights up step by step, text, three scores */
function WyExample({ ex, tone = 'night', flow = true, lite = false }) {
  return (
    <div className={'wy-ex wy-ex--' + tone + ' hx-spot'} onPointerMove={spot}>
      <span className="wy-tag hx-mono">{ex.tag}</span>
      <h3>{ex.t}</h3>
      {flow && <div className="wy-flow" aria-hidden="true">{ex.flow.map((f, i) => <span key={f} style={{ '--i': i }}><i />{f}</span>)}</div>}
      {!lite && <p>{ex.d}</p>}
      <div className="wy-stats">{ex.stats.map(([b, l]) => <div key={l}><b>{b}</b><span>{l}</span></div>)}</div>
      <small className="wy-fine">{ex.fine}</small>
    </div>
  );
}
/* Photo variations (Bing 2026-12-09, TEMP switch ?why=1..4; no switch = the current W1):
     1 · team photo in place of the example card, the card floats over it
     2 · tall portrait on the left, text + compact example on the right
     3 · heading + points side by side, a wide office band with the example over it
     4 · three-photo mosaic next to the points, the example as a strip underneath
     5 · as 2, with the team-around-the-table photo (DSC06553)
     6 · as 3, with the example card on the left and the office caption on the right
     7 · as 6, with the team-in-the-meeting-box photo (DSC06560)
     8 · as 3, with the colleague-at-her-desk wide photo (DSC06541)
     9 · as 4, mosaic of two portraits on top (DSC06542, DSC06529) and one landscape below (DSC06532)
     10 · as 9, two landscapes stacked: DSC06579 on top, DSC06532 below, in one white card
     11-14 · card layouts for those two photos: seamless block · dark frame with caption bar · overlapping · side by side */
function AiWhy() {
  const [ref, inV] = useIn(.2);
  const { pts, ex } = WHY();
  const v = usePreviewVariant('why', 14);
  /* no scroll parallax in this section (Bing 2026-12-09): the photos stay still, only the one-time reveal */
  const list = <ul className="wy-list">{pts.map((x, i) => <li key={x.t} style={{ '--i': i }}><span className="wy-tick" /><div><b>{x.t}</b> {x.d}</div></li>)}</ul>;
  const team = tx('The Intigris team around the table in our office', 'Het Intigris-team aan tafel in ons kantoor');
  let body;
  if (v === 1) body = (
    <div className="wy1 wyA">
      <div className="wy1-l"><WyHead />{list}</div>
      <div className="wyA-r">
        <Photo src="asterweg-team-table" alt={team} className="wyA-ph" pos="50% 88%" cap={OFFICE_CAP()} />
        <WyExample ex={ex} lite />
      </div>
    </div>
  );
  else if (v === 2 || v === 5) body = (
    <div className="wyB">
      {v === 5
        ? <Photo src="asterweg-team-table" alt={team} className="wyB-ph" pos="50% 88%" cap={OFFICE_CAP()} />
        : <Photo src="asterweg-desk" alt={tx('A colleague at work in our office', 'Een collega aan het werk in ons kantoor')} className="wyB-ph" pos="40% 50%" cap={OFFICE_CAP()} />}
      <div className="wyB-r"><WyHead />{list}<WyExample ex={ex} lite flow={false} /></div>
    </div>
  );
  else if (v === 3 || v === 6 || v === 7 || v === 8) body = (
    <>
      <div className="wyC-top"><WyHead />{list}</div>
      <div className={'wyC-band' + (v === 6 || v === 7 ? ' wyC-band--l' : '')}>
        {v === 7 ? <Photo src="asterweg-office-team" alt={team} className="wyC-ph" pos="70% 55%" cap={OFFICE_CAP()} />
          : v === 8 ? <Photo src="asterweg-office-desk" alt={tx('A colleague at work in our office', 'Een collega aan het werk in ons kantoor')} className="wyC-ph" pos="50% 55%" cap={OFFICE_CAP()} />
          : <Photo src="asterweg-office-wide" alt={tx('Our office at Asterweg 71', 'Ons kantoor aan de Asterweg 71')} className="wyC-ph" pos="50% 55%" cap={OFFICE_CAP()} />}
        <WyExample ex={ex} lite />
      </div>
    </>
  );
  else if (v >= 9) body = (
    <>
      <div className="wy1 wyD">
        <div className="wy1-l"><WyHead />{list}</div>
        {v === 9
          ? <div className="wyD-grid wyD-grid--9">
            <Photo src="asterweg-desk" alt={tx('A colleague at work in our office', 'Een collega aan het werk in ons kantoor')} pos="40% 62%" />
            <Photo src="asterweg-meeting-box" alt={tx('Colleagues in our glass meeting room', 'Collega’s in onze glazen vergaderruimte')} pos="45% 70%" />
            <Photo src="asterweg-office-open" alt={tx('Our office at Asterweg 71', 'Ons kantoor aan de Asterweg 71')} className="wyD-wide" pos="50% 60%" cap={OFFICE_CAP()} />
          </div>
          /* 10-14: the same two landscapes (DSC06579 + DSC06532) in five card layouts */
          : <div className={'wyD-grid wyD-grid--9 wyD-two wyD-c' + v + (v === 10 ? ' wyD-card' : '')}>
            <Photo src="asterweg-office-desks" alt={tx('Colleagues at work in our office', 'Collega’s aan het werk in ons kantoor')} pos={v === 14 ? '60% 50%' : '50% 60%'} />
            {v === 12 && <div className="wyD-bar hx-mono"><i />{OFFICE_CAP()}</div>}
            <Photo src="asterweg-office-open" alt={tx('Our office at Asterweg 71', 'Ons kantoor aan de Asterweg 71')} pos={v === 14 ? '76% 55%' : '50% 60%'} cap={v === 12 ? undefined : OFFICE_CAP()} />
          </div>}
      </div>
      <div className="wyD-ex"><WyExample ex={ex} lite /></div>
    </>
  );
  else if (v === 4) body = (
    <>
      <div className="wy1 wyD">
        <div className="wy1-l"><WyHead />{list}</div>
        <div className="wyD-grid">
          <Photo src="asterweg-team-table-2" alt={team} className="wyD-a" pos="50% 60%" />
          <Photo src="asterweg-meeting-room" alt={tx('A conversation in our meeting room', 'Een gesprek in onze vergaderruimte')} className="wyD-b" pos="60% 50%" />
          <Photo src="asterweg-desk-2" alt={tx('A colleague at his desk', 'Een collega aan zijn bureau')} className="wyD-c" pos="60% 50%" cap={OFFICE_CAP()} />
        </div>
      </div>
      <div className="wyD-ex"><WyExample ex={ex} lite /></div>
    </>
  );
  else body = (
    <div className="wy1">
      <div className="wy1-l"><WyHead />{list}</div>
      <WyExample ex={ex} />
    </div>
  );
  return (
    <section id="ai-why" className={'hx-sheet hx-light wy hx-reveal' + (v >= 10 ? ' wy--tight' : '') + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">{body}</div>
    </section>
  );
}

/* ==================================================================== */
/*  8 · FAQ as a chat with Frank                                         */
/* ==================================================================== */
/* FAQ (Bing 2026-12-07): the four questions from the Agentris concept site ('Over AI-ify', bottom of its AI-ify page)
   come first, in its wording (our earlier versions of these four overlapped and were replaced); then our own three. */
const AI_FAQ = () => [
  { label: tx('Systems', 'Systemen'), q: tx('Does AI-ify work with our systems?', 'Werkt AI-ify met onze systemen?'),
    a: tx('Yes. AI-ify is system-independent and works for every process and every system: CRM, ERP, email, documents and planning.', 'Ja. AI-ify is systeemonafhankelijk en werkt voor elk proces en elk systeem: CRM, ERP, mail, documenten en planning.') },
  { label: tx('Tools', 'Tools'), q: tx('Which AI tools and models do you use?', 'Welke AI-tools en modellen gebruiken jullie?'),
    a: tx('That depends on your situation, your existing licences and your requirements for data and cost. We work with Claude, ChatGPT, Copilot, Gemini, n8n and open-source models, among others.', 'Dat hangt af van je situatie, je bestaande licenties en je eisen aan data en kosten. We werken onder meer met Claude, ChatGPT, Copilot, Gemini, n8n en open-source modellen.') },
  { label: tx('Data', 'Data'), q: tx('What happens to our data?', 'Wat gebeurt er met onze data?'),
    a: tx('We make agreements on data, security and processing up front (a data processing agreement). Where needed, we choose models and hosting within the EU.', 'We maken vooraf afspraken over data, beveiliging en verwerking (verwerkersovereenkomst). Waar nodig kiezen we voor modellen en hosting binnen de EU.') },
  { label: tx('No-go', 'No-go'), q: tx('What if the scan shows that AI doesn’t pay off?', 'Wat als de scan laat zien dat AI niet loont?'),
    a: tx('Then we tell you. Every phase ends with a go/no-go; you’re never locked in.', 'Dan zeggen we dat. Elke fase eindigt met een go/no-go; je zit nergens aan vast.') },
  { label: tx('Where to start', 'Waar begin je'), q: tx('We’re new to AI. Where do we start?', 'We zijn nieuw met AI. Waar beginnen we?'), a: tx('With the AI Readiness Scan: a short check of where you stand and where AI pays off, with a written report in about two working days. Or with a Basic workshop, so your whole team starts on the same page.', 'Met de AI Readiness Scan: een korte check van waar je staat en waar AI loont, met een rapport binnen zo’n twee werkdagen. Of met een Basis-workshop, zodat je hele team vanaf dezelfde plek start.') },
  { label: tx('Workshop or scan', 'Workshop of scan'), q: tx('Advanced workshop or AI-ify scan?', 'Advanced-workshop of AI-ify-scan?'), a: tx('The Advanced workshop is a day with your team where we find opportunities together. The AI-ify scan is a deeper analysis by our consultants, with interviews, time measurements and a business case per use case.', 'De Advanced-workshop is een dag met je team waarin we samen kansen vinden. De AI-ify-scan is een diepere analyse door onze consultants, met interviews, tijdsmetingen en een business case per use case.') },
  { label: tx('AI Act', 'AI Act'), q: tx('What does the AI literacy duty actually ask?', 'Wat vraagt de AI-geletterdheidsplicht precies?'), a: tx('Article 4 of the AI Act asks organisations to take measures that support their staff’s AI literacy. There is no required level and no required certificate. A documented training is a practical way to meet it.', 'Artikel 4 van de AI Act vraagt organisaties maatregelen te nemen om de AI-geletterdheid van medewerkers te ondersteunen. Er geldt geen verplicht niveau en geen verplicht certificaat. Een gedocumenteerde training is een praktische manier om dit in te vullen.') },
];

/* ==================================================================== */
/*  How we AI-ify: progress path + live scene in the active card (B1)    */
/*  (variants A/B/B2/B3/C and the old sticky ladder: git history 506ae1b) */
/*  Ladder variants (Bing 2026-11-25): more feedback while scrolling,     */
/*  cards that pop up, less scroll length. Preview with ?ladder=a|b|c.    */
/*    A · Card stack     pinned; each step card lands on top of the last  */
/*    B · Progress path  pinned; thick glowing line fills, nodes pop,     */
/*                       cards bounce up below them                       */
/*    C · Timeline       no pinning; centre line draws, cards pop in      */
/*                       alternately left and right                       */
/* ==================================================================== */
const LadderHead = ({ center }) => (
  /* renamed 'The Agentris ladder' (Bing 2026-12-01, wording from the Agentris concept site: 'Stap in waar het voor u logisch is') */
  <Head center={center} eyebrow={tx('THE AGENTRIS LADDER', 'DE AGENTRIS-LADDER')} a={tx('Step in where it', 'Stap in waar het')} b={tx('makes sense for you.', 'voor jou logisch is.')}
    lede={tx('Four steps, from learning to running. Start with the one that fits where you are today.', 'Vier stappen, van leren tot beheren. Begin bij de stap die past bij waar je nu staat.')} />
);
/* the four steps as a plain stack (phones, and reduced motion for A/B) */
const LadderMobile = ({ R }) => (
  <div className="container-wide hx-ladder-mobile">
    {/* phones: the section heading was missing here (only the pinned desktop view had it) */}
    <LadderHead center />
    {R.map((x) => (
      <div key={x.k} className="hx-mstep"><span className="hx-mono">{x.n} · {x.sub}</span><h3>{x.t}.</h3><p>{x.d}</p><ul>{x.li.map((l) => <li key={l}>{l}</li>)}</ul><LadderBtn k={x.k} /></div>
    ))}
  </div>
);
/* ---------- B · Progress path ---------- */
/* Placeholder in the scene area of inactive cards: a calm still frame of the card's own scene
   (P1, chosen by Bing 2026-11-30; P2 number + keywords and P3 illustration in git history 49341e7). */
function PhStill({ k }) {
  if (k === 'learn') return <div className="ph1 ph1--learn"><div className="ph1-prompt"><em>{tx('write an email', 'schrijf een mail')}</em><i>{tx('role', 'rol')}</i><i>{tx('goal', 'doel')}</i><i>{tx('format', 'vorm')}</i></div><div className="ph1-lines"><b /><b /><b /></div></div>;
  if (k === 'scan') return <div className="ph1 ph1--scan"><span className="ph1-radar"><b style={{ left: '30%', top: '36%' }} className="c" /><b style={{ left: '66%', top: '28%' }} /><b style={{ left: '58%', top: '66%' }} className="c" /><b style={{ left: '36%', top: '68%' }} /></span></div>;
  if (k === 'build') return <div className="ph1"><svg viewBox="0 0 240 110" aria-hidden="true"><path className="w" d="M30 55 C75 55 75 25 120 25 S165 55 210 55" /><path className="w" d="M30 55 C75 55 75 85 120 85 S165 55 210 55" /><path className="w hot" d="M30 55 C75 55 75 25 120 25 S165 55 210 55" />{[[30, 55], [120, 25], [120, 85], [210, 55]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="7" className={'n' + (i === 3 ? ' end' : '')} />)}</svg></div>;
  return <div className="ph1"><svg viewBox="0 0 240 110" preserveAspectRatio="none" aria-hidden="true"><path className="a" d="M0 96 L30 88 L60 91 L90 76 L120 79 L150 60 L180 63 L210 44 L240 32 L240 110 L0 110Z" /><path className="l" d="M0 96 L30 88 L60 91 L90 76 L120 79 L150 60 L180 63 L210 44 L240 32" /></svg></div>;
}
function LadderPath() {
  const R = RUNGS();
  const ref = useRef(null);
  const [act, setAct] = useState(0);
  const [armed, setArmed] = useState(false);
  /* Bing 2026-11-30: plays once. When the visitor scrolls past Run, the section settles: all four
     cards unfold their text, the pin is removed and the scroll position is corrected so nothing on
     screen moves. Scrolling back up passes a still overview; no replay (until a page reload). */
  const [settled, setSettled] = useState(false);
  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      setArmed(true);
      const root = ref.current;
      let done = false, st;
      const settle = () => {
        if (done) return; done = true;
        const bottomBefore = root.getBoundingClientRect().bottom;
        st && st.kill();
        root.style.setProperty('--p', '1');
        flushSync(() => setSettled(true));
        scrollShift(window.scrollY + (root.getBoundingClientRect().bottom - bottomBefore));
        /* while the cards unfold the section can still grow a little: follow that growth with the
           scroll position frame by frame, so the next section stays exactly where it is */
        let lastH = root.offsetHeight; const t0 = performance.now();
        const follow = () => {
          const dh = root.offsetHeight - lastH;
          if (dh) { scrollShift(window.scrollY + dh); lastH += dh; }
          if (performance.now() - t0 < 1200) requestAnimationFrame(follow); else ScrollTrigger.refresh();
        };
        requestAnimationFrame(follow);
      };
      st = ScrollTrigger.create({ trigger: root.querySelector('.hx-pp-track'), start: 'top top', end: 'bottom bottom',
        onUpdate: (s) => { const p = Math.min(1, s.progress * 1.48); /* Run is reached at ~68%, then a longer hold (Bing 2026-11-30) */ root.style.setProperty('--p', p.toFixed(3)); const i = Math.min(3, Math.floor(p * 3 + .001)); setAct((a) => (a === i ? a : i)); },
        onLeave: () => requestAnimationFrame(settle) });
      /* page opened below the section (anchor link, reload further down): settle straight away */
      requestAnimationFrame(() => { if (st && st.progress >= 1) settle(); });
      return () => setArmed(false);
    });
  });
  return (
    <section id="ai-ify" className={'hx-sheet hx-light hx-ladder hx-pp hx-pp--drop' + ' hx-pp--coral' + (armed ? ' armed' : '') + (settled ? ' is-settled' : '')} ref={ref}>
      <div className="hx-pp-track">
        <div className="hx-ladder-sticky">
          <div className="container-wide hx-pp-inner">
            <LadderHead center />
            <div className="hx-pp-rail" aria-hidden="true">
              <span className="hx-pp-line"><i /></span>
              <span className="hx-pp-head" />
              {R.map((x, i) => <span key={x.k} className={'hx-pp-node' + (settled || i <= act ? ' on' : '') + (!settled && i === act ? ' cur' : '')} style={{ left: (12.5 + 25 * i) + '%' }}><Icon k={x.k} /></span>)}
            </div>
            <div className="hx-pp-cards">
              {R.map((r, i) => (
                <div key={r.k} className={'hx-pp-card' + (settled ? ' hx-spot' : '') + (settled || i <= act ? ' on' : '') + (!settled && i === act ? ' cur' : '')} style={{ '--i': i }} onPointerMove={settled ? spot : undefined}>
                    {/* still frame + title on every card; the text below folds open only on the selected card
                        (E1 'drop-down', chosen by Bing 2026-11-30; E2 flip / E3 grow in place: git history f44204b) */}
                    <div className="hx-pp-scene">{settled ? <RungScene key={'st' + i} k={r.k} /> : i === act ? <RungScene key={'sc' + act} k={r.k} /> : <div className="hx-pp-scene-idle"><PhStill k={r.k} /></div>}</div>
                    <span className="hx-mono hx-stage-n">{r.n} · {r.sub}</span>
                    <h3>{r.t}.</h3>
                    <div className="hx-pp-more"><div>
                      <p>{r.d}</p>
                      <ul>{r.li.map((l) => <li key={l}>{l}</li>)}</ul>
                      <LadderBtn k={r.k} />
                    </div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <LadderMobile R={R} />
    </section>
  );
}

/* ==================================================================== */
/*  The AI home (sections below the hero)                                */
/* ==================================================================== */
/* ==================================================================== */
/*  Our services (Bing 2026-12-01): 'Onze diensten' from the Agentris concept site, as a scroll story   */
/*  (V6, chosen by Bing). The section pins; scrolling opens the panels one by one (Workshops → AI-ify   */
/*  scan & upgrade → Implementation & optimisation), each with an animation strip on top that plays     */
/*  with the scroll. Then all three ease into equal, open panels and the section settles for good       */
/*  (same settle-once logic as the ladder). Earlier variations (S1 cards, X1-X5, V1-V5): git b03934b.   */
/* ==================================================================== */
const SERVICES = () => [
  { k: 'ws', icon: 'learn', href: AI_LINKS.workshops, t: tx('Workshops', 'Workshops'),
    d: tx('From AI fundamentals and AI literacy to a full day of process automation. On site or online.', 'Van AI-fundamenten en AI-geletterdheid tot een dag vol procesautomatisering. Op locatie of online.'),
    li: [tx('Basic, Advanced or tailored', 'Basis, Advanced of maatwerk'), tx('Including an AI literacy record', 'Inclusief AI-geletterdheidsdossier'), tx('On site or online', 'Op locatie of online')],
    more: tx('To the workshops', 'Naar de workshops') },
  { k: 'scan', icon: 'scan', href: AI_LINKS.scan, t: tx('AI-ify scan & upgrade', 'AI-ify-scan & upgrade'),
    d: tx('Our 8-step method to upgrade processes with AI: we map your work, score where agents make the difference and build the upgrade.', 'Onze 8-stappenmethode om processen te upgraden met AI: we brengen je werk in kaart, scoren waar agents het verschil maken en bouwen de upgrade.'),
    li: [tx('Intake, as-is and opportunity score', 'Intake, as-is en kansenscore'), tx('A business case per use case', 'Een business case per use case'), tx('From scan to a working pilot', 'Van scan naar werkende pilot')],
    more: tx('To the AI-ify scan', 'Naar de AI-ify-scan') },
  { k: 'impl', icon: 'build', href: AI_LINKS.impl, t: tx('Build & improve', 'Bouwen & verbeteren') /* was 'Implementation & optimisation' (Bing 2026-12-07: fits on one row) */,
    d: tx('AI agents, workflow automation, connections to your systems and smarter (and cheaper) use of language models.', 'AI-agents, workflow-automatisering, koppelingen met je systemen en het slimmer (en goedkoper) inzetten van taalmodellen.'),
    li: [tx('Agents & automation', 'Agents & automatisering'), tx('Integrations with your systems', 'Integraties met je systemen'), tx('Management & improvement', 'Beheer & doorontwikkeling'), tx('Fractional AI lead', 'Fractional AI-lead')],
    more: tx('To implementations', 'Naar implementaties') },
];
const SvHead = () => (
  <Head center eyebrow={tx('OUR SERVICES', 'ONZE DIENSTEN')} a={tx('One partner for', 'Eén partner voor')} b={tx('the whole AI journey.', 'de hele AI-reis.')}
    lede={tx('Start where you are: with knowledge, with insight into your processes, or straight away with building.', 'Begin waar je staat: met kennis, met inzicht in je processen, of direct met bouwen.')} />
);
const SvList = ({ li }) => <ul className="sv-li">{li.map((l) => <li key={l}>{l}</li>)}</ul>;
const SV_TONES = ['cream', 'coral', 'night'];
/* the animation strip on top of each panel, driven by --t (0 → 1) */
function SvsVis({ k }) {
  if (k === 'ws') return (
    <div className="svs-vis svs-vis--ws" aria-hidden="true">
      <div className="svs-people">{[0, 1, 2, 3, 4, 5].map((i) => <i key={i} style={{ '--k': i }}><b /></i>)}</div>
      <div className="svs-bar"><b /></div>
      <div className="svs-mods hx-mono">{[tx('basics', 'basis'), tx('prompting', 'prompten'), tx('automation', 'automatisering')].map((m, i) => <span key={m} style={{ '--k': i }}>{m}</span>)}</div>
      <span className="svs-stamp hx-mono">✓ {tx('AI literate', 'AI-geletterd')}</span>
    </div>
  );
  if (k === 'scan') return (
    <div className="svs-vis svs-vis--scan" aria-hidden="true">
      <div className="svs-pills">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <i key={i} style={{ '--k': i }}><b />{i + 1}</i>)}</div>
      <span className="svs-sweep" />
      <div className="svs-pl hx-mono"><b>{tx('scan', 'scan')}</b><b>{tx('upgrade', 'upgrade')}</b></div>
    </div>
  );
  return (
    <div className="svs-vis svs-vis--impl" aria-hidden="true">
      <div className="svs-flow">
        <span className="svs-wire"><b /></span>
        {[tx('input', 'input'), 'agent', 'CRM', tx('done', 'klaar')].map((l, i) => <span key={l} className="svs-node" style={{ '--at': i / 3, left: (i / 3) * 100 + '%' }}><i />{l}</span>)}
      </div>
      <div className="svs-count"><b className="svs-num">120</b><small className="hx-mono">{tx('hours saved / month · illustrative', 'uur bespaard / maand · illustratief')}</small></div>
    </div>
  );
}

function AiServices() {
  const S = SERVICES();
  const ref = useRef(null);
  const [armed, setArmed] = useState(false);
  const [settled, setSettled] = useState(false);
  const [act, setAct] = useState(0);
  /* card order (Bing 2026-12-07, approved): title, animation, subtitle, ticks, button bottom left */
  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      setArmed(true);
      const root = ref.current;
      const cards = [...root.querySelectorAll('.svs-stage > *')];
      const num = root.querySelector('.svs-num');
      /* timeline over the pinned scroll (0 → 1): three panels of .28 each (the last .07 of each eases
         to the next panel), then .84 → .95 all three widen to equal */
      const SEG = .28, IN = .07, cl = (x) => Math.min(1, Math.max(0, x)), sm = (x) => { x = cl(x); return x * x * (3 - 2 * x); };
      const update = (P) => {
        const m = sm((P - .84) / .11);
        const ac = sm((P - (SEG - IN)) / IN) + sm((P - (2 * SEG - IN)) / IN); /* active panel, 0 → 2 */
        cards.forEach((c, i) => {
          const t = cl((P - i * SEG) / (SEG - IN));
          const w = 1 - Math.min(1, Math.abs(i - ac));
          c.style.setProperty('--t', t.toFixed(3));
          c.style.flexGrow = (1 + 2.6 * w * (1 - m)).toFixed(3);
          if (i === 2 && num) num.textContent = Math.round(t * 120);
        });
        const a = m > .9 ? -1 : Math.round(ac); /* -1 = overview: all three open, compact card layout */
        setAct((x) => (x === a ? x : a));
      };
      let done = false, st;
      const settle = () => {
        if (done) return; done = true;
        const bottomBefore = root.getBoundingClientRect().bottom;
        st && st.kill(); update(1);
        flushSync(() => setSettled(true));
        scrollShift(window.scrollY + (root.getBoundingClientRect().bottom - bottomBefore));
        let lastH = root.offsetHeight; const t0 = performance.now();
        const follow = () => {
          const dh = root.offsetHeight - lastH;
          if (dh) { scrollShift(window.scrollY + dh); lastH += dh; }
          if (performance.now() - t0 < 1200) requestAnimationFrame(follow); else ScrollTrigger.refresh();
        };
        requestAnimationFrame(follow);
      };
      update(0);
      st = ScrollTrigger.create({ trigger: root.querySelector('.svs-track'), start: 'top top', end: 'bottom bottom',
        onUpdate: (x) => update(x.progress), onLeave: () => requestAnimationFrame(settle) });
      /* page opened below the section (anchor link, reload further down): settle straight away */
      requestAnimationFrame(() => { if (st && st.progress >= 1) settle(); });
      return () => { setArmed(false); cards.forEach((c) => { c.style.removeProperty('--t'); c.style.flexGrow = ''; }); };
    });
  });
  return (
    <section id="ai-services" className={'hx-sheet hx-light hx-svc hx-svs' + ' svs--order' + (armed ? ' armed' : '') + (settled ? ' is-settled' : '') + (!armed || settled || act === -1 ? ' is-ov' : '')} ref={ref}>
      <div className="svs-track">
        <div className="svs-sticky">
          <div className="container-wide">
            <SvHead />
            <div className="svs-stage x2">
              {S.map((s, i) => (
                <div key={s.k} className={'x2-p hx-spot x2-p--' + SV_TONES[i] + ' svs--' + SV_TONES[i] + (!armed || settled || act === i || act === -1 ? ' on' : '')} onPointerMove={spot}>
                  <span className="x2-n hx-mono">{'0' + (i + 1)}</span>
                  <span className="x2-ico"><Icon k={s.icon} /></span>
                  <span className="x2-vt">{s.t}</span>
                  <div className="x2-body">
                    <span className="svs6-n hx-mono">{'0' + (i + 1)} / 03</span><h3>{s.t}</h3>
                    <div className="svs6-vis svs6-vis--in"><SvsVis k={s.k} /></div>
                    <p>{s.d}</p>
                    <SvList li={s.li} />
                    <a className="x2-btn" href={lp(s.href)}>{s.more} <Arrow /></a>
                  </div>
                </div>
              ))}
            </div>
            <div className="svs-dots" aria-hidden="true">{S.map((s, i) => <i key={s.k} className={act === i || act === -1 ? 'on' : ''} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==================================================================== */
/*  Questions we get: click-to-open FAQ, design F1 'classic' (chosen by Bing 2026-12-07). One question   */
/*  open at a time. The 'Still have a question?' bar with Frank was removed (Bing 2026-12-07); the coral */
/*  call-to-action card above the questions is the call to action.                                      */
/*  F2 split / F3 dark numbered / F4 tiles and the old chat-style FAQ: git history 171e96e.              */
/* ==================================================================== */
function FqItem({ it, i, open, onToggle, num, tag, glow }) {
  return (
    <div className={'fq-item' + (open ? ' open' : '') + (glow ? ' hx-spot' : '')} style={{ '--i': i }} onPointerMove={glow ? spot : undefined}>
      <button type="button" className="fq-q" id={'fq-q-' + i} aria-expanded={open} aria-controls={'fq-a-' + i} onClick={onToggle}>
        {num && <span className="fq-n hx-mono">{'0' + (i + 1)}</span>}
        <span className="fq-qt">{tag && <span className="fq-tag hx-mono">{it.label}</span>}{it.q}</span>
        <span className="fq-ico" aria-hidden="true" />
      </button>
      <div className="fq-a" id={'fq-a-' + i} role="region" aria-labelledby={'fq-q-' + i}><div><p>{it.a}</p></div></div>
    </div>
  );
}
/* ==================================================================== */
/*  Big call-to-action card above 'Questions we get' (Bing 2026-12-07), after the Agentris concept site's */
/*  'Benieuwd waar AI uw organisatie tijd bespaart?'. Design K2 coral, without Frank's photo, white button */
/*  with the card's rounded corners. K1 dark band / K3 30 minutes / K4 big type: git history d41085c.     */
/* ==================================================================== */
const CTA_TXT = () => ({
  h: tx('Curious where AI saves your organisation time?', 'Benieuwd waar AI jouw organisatie tijd bespaart?'),
  p: tx('Plan a no-obligation 30-minute call. We discuss your situation and give you a first estimate straight away.', 'Plan een vrijblijvend gesprek van 30 minuten. We bespreken je situatie en geven direct een eerste inschatting.'),
  b: tx('Plan a call', 'Plan een gesprek'),
});
function AiCta({ onCta }) {
  const c = CTA_TXT();
  const [ref, inV] = useIn(.3);
  return (
    <div className={'ct hx-spot' + (inV ? ' in' : '')} ref={ref} onPointerMove={spot}>
      <div className="ct-copy"><h2>{c.h}</h2><p>{c.p}</p></div>
      <button type="button" className="ct-btn" onClick={onCta}>
        {/* phone icon left of the label (Bing 2026-12-07) */}
        <svg className="ct-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
        </svg>
        {c.b} <Arrow />
      </button>
    </div>
  );
}

function AiFaq({ onCta, items: list, id = 'ai-faq', a, b }) {
  const items = list || AI_FAQ(); /* the AI-ify scan page passes its own questions (2026-12-07) */
  const [open, setOpen] = useState(-1); /* all closed until someone clicks a question (Bing 2026-12-07) */
  const [ref, inV] = useIn(.15);
  const toggle = (i) => () => setOpen((o) => (o === i ? -1 : i));
  return (
    <section id={id} className={'hx-sheet hx-light fq fq--card' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <div className="ct-wrap"><AiCta onCta={onCta} /></div>
        <div className="fq1">
          {/* Bing 2026-12-07: label 'FAQ', heading 'Questions we get.' (was 'Before you book the call.') */}
          <Head center eyebrow="FAQ" a={a || tx('Questions', 'Vragen die')} b={b || tx('we get.', 'we krijgen.')} />
          <div className="fq-list fq-card">{items.map((it, i) => <FqItem key={it.q} it={it} i={i} open={open === i} onToggle={toggle(i)} glow />)}</div>
        </div>
      </div>
    </section>
  );
}

function SiteAIHome({ onCta, onMode }) {
  const ref = useRef(null);
  /* every section heading: words rise out of a mask (shared with the Salesforce home) */
  useHeadingReveal(ref, '.hx-split');
  return (
    <div className="hx-root" ref={ref}>
      {/* Bing 2026-11-25: 'How we AI-ify' first (orange hero → light section), the AI gap second */}
      {/* 'How we AI-ify': progress path with the live scene in the active card (B1, chosen by Bing 2026-11-30) */}
      <AiServices />
      {/* Bing 2026-12-01: the AI gap between 'Our services' and the Agentris ladder */}
      <AiGap />
      <AiWhy />
      <LadderPath />
      {/* Steps 1-4 (Learn, the AI-ify method, Build, Run & improve) moved to the AI-ify scan page (Bing 2026-12-01) */}
      {/* 'Let's talk' (TalkChatAsk) removed from the home page (Bing 2026-12-07); the FAQ ends with a call prompt */}
      <AiFaq onCta={onCta} />
      <CkStyles />
      <V3Styles />
      <TkStyles />
    </div>
  );
}

/* ==================================================================== */
/*  AI-ify scan page (/ai-ify-scan, Bing 2026-12-01): page hero + steps 1-4, moved here from the AI home. */
/*  Linked from Services → 'AI-ify scan' and from the home hero button 'Do the AI scan'.               */
/* ==================================================================== */
function AiScanHero({ onCta }) {
  const ref = useRef(null);
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.hx-scan-eyebrow', { y: 14, opacity: 0, duration: .6 }, .1)
      .from('.hx-hero-lede', { y: 22, opacity: 0, duration: .8 }, '-=.6')
      .from('.hx-hero-ctas .hx-btn', { y: 16, opacity: 0, duration: .7, stagger: .08 }, '-=.55')
      .from('.hx-checks li', { y: 14, opacity: 0, duration: .6, stagger: .09 }, '-=.5')
      .from('.hx-agent', { scale: 0, opacity: 0, duration: .7, stagger: .06, ease: 'back.out(2)' }, .5);
  });
  const toMethod = (e) => { e.preventDefault(); const el = document.getElementById('ai-method'); if (!el) return; window.lenis ? window.lenis.scrollTo(el, { offset: -20 }) : el.scrollIntoView({ behavior: 'smooth' }); };
  return (
    <section className="hx-hero hx-hero--page" data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      {AGENT_SPOTS.slice(0, 5).map(([x, y, sc], i) => (
        <span key={i} className={'hx-agent' + (i % 3 === 0 ? ' is-busy' : '')} aria-hidden="true"
          style={{ left: x + '%', top: y + '%', '--s': sc, '--d': (-i * 1.3) + 's' }}><AgentGlyph /><i /></span>
      ))}
      <div className="container-wide hx-hero-inner">
        <div className="hx-hero-copy">
          <span className="hx-eyebrow hx-scan-eyebrow"><i />{tx('AI-IFY SCAN', 'AI-IFY-SCAN')}</span>
          <h1 className="hx-h1">
            <span className="hx-mask"><span className="hx-line">{tx('Know exactly where', 'Weet precies waar')}</span></span>
            <span className="hx-mask"><span className="hx-line">{tx('AI saves you time.', 'AI je tijd bespaart.')}</span></span>
          </h1>
          <p className="hx-hero-lede">{tx('AI-ify is our method to upgrade your processes with AI, step by step. We map how the work runs today, score where an agent makes the difference, and build what pays off.',
            'AI-ify is onze methode om je processen stap voor stap te upgraden met AI. We brengen in kaart hoe het werk nu loopt, scoren waar een agent het verschil maakt en bouwen wat loont.')}</p>
          <div className="hx-hero-ctas">
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{tx('Plan a call', 'Plan een gesprek')} <Arrow /></button>
            <a className="hx-btn hx-btn--ghost" href="#ai-method" onClick={toMethod}>{tx('See the method', 'Bekijk de methode')}</a>
          </div>
        </div>
        <div className="hx-hero-side"><HeroChecks /></div>
      </div>
      <HxStyles />
    </section>
  );
}
function SiteAIifyScan({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  /* 'See Salesforce solutions' in step 4: back to the home page, Salesforce view */
  const toHome = () => { window.location.href = lp('/') + '?mode=salesforce'; };
  return (
    <>
      <AiScanHero onCta={onCta} />
      <div className="hx-root hx-root--scan" ref={ref}>
        <AiWorkshops onCta={onCta} />
        <AiMethod onCta={onCta} />
        <AiBuild />
        <AiRun onCta={onCta} onMode={toHome} />
        <TalkChatAsk onCta={onCta} ai />
        <CkStyles />
        <V3Styles />
        <TkStyles />
      </div>
    </>
  );
}

/* the styles ship with the hero (always rendered in the AI view) */
function HxStyles() { return <style dangerouslySetInnerHTML={{ __html: HX_CSS + LOOK_CSS + LADDER_CSS + SVC_CSS + WHY_CSS + FAQ_CSS }} />; }
const FAQ_CSS = `
/* ===== FAQ: click-to-open, F1 classic (Bing 2026-12-07) ===== */
.fq .hx-h2 { font-size: clamp(34px, 4vw, 60px); }
.fq-list { display: grid; }
.fq-item { position: relative; border-bottom: 1px solid rgba(42,23,8,.12); }
.fq-q { width: 100%; display: flex; align-items: center; gap: 18px; padding: 24px 4px; background: none; border: 0; text-align: left; cursor: pointer; font: inherit; color: inherit; }
.fq-q:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; border-radius: 10px; }
.fq-qt { flex: 1; display: grid; gap: 6px; font-size: clamp(17px, 1.45vw, 20px); font-weight: 500; letter-spacing: -.015em; line-height: 1.3; transition: color .25s ease; }
.fq-q:hover .fq-qt, .fq-item.open .fq-qt { color: var(--intigris-coral); }
.fq-ico { position: relative; flex: none; width: 36px; height: 36px; border-radius: 50%; background: rgba(255,95,54,.1); transition: transform .45s cubic-bezier(.22,.61,.36,1), background .3s ease; }
.fq-ico::before, .fq-ico::after { content: ''; position: absolute; left: 50%; top: 50%; width: 14px; height: 2px; margin: -1px 0 0 -7px; border-radius: 2px; background: var(--intigris-coral); transition: background .3s ease; }
.fq-ico::after { transform: rotate(90deg); }
.fq-item.open .fq-ico { transform: rotate(45deg); background: var(--intigris-coral); }
.fq-item.open .fq-ico::before, .fq-item.open .fq-ico::after { background: #fff; }
.fq-a { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .45s cubic-bezier(.22,.61,.36,1); }
.fq-item.open .fq-a { grid-template-rows: 1fr; }
.fq-a > div { overflow: hidden; }
.fq-a p { margin: 0; padding: 0 60px 26px 4px; max-width: 760px; font-size: 16px; line-height: 1.65; color: var(--hx-muted); opacity: 0; transform: translateY(-6px); transition: opacity .3s ease, transform .4s ease; }
.fq-item.open .fq-a p { opacity: 1; transform: none; transition-delay: .12s; }
.fq-tag { font-size: 10.5px; font-weight: 400; letter-spacing: .12em; text-transform: uppercase; color: var(--intigris-coral); }

/* list */
.fq1 { max-width: 880px; margin: 0 auto; }
.fq1 .fq-list { border-top: 1px solid rgba(42,23,8,.12); }
/* entrance */
.fq .fq-item { opacity: 0; transform: translateY(14px); transition: opacity .55s ease, transform .6s cubic-bezier(.22,.61,.36,1); transition-delay: calc(var(--i) * 70ms); }
.fq.in .fq-item { opacity: 1; transform: none; }
@media (max-width: 900px) {
  .fq-a p { padding-right: 20px; }
}
@media (prefers-reduced-motion: reduce) { .fq .fq-item { opacity: 1; transform: none; } .fq-a, .fq-a p, .fq-ico { transition: none; } }

/* ===== FAQ as one card, Q2 bold (Bing 2026-12-07; Q1 soft / Q3 dark card: git 5a5a115): orange on hover, coral when open ===== */
.fq--card .fq1 .fq-list { border-top: 0; }
.fq-card { padding: 10px; border-radius: 30px; background: #fff; box-shadow: 0 30px 70px -40px rgba(42,23,8,.45), 0 0 0 1px rgba(42,23,8,.07); }
.fq-card .fq-item { border-bottom: 0; border-radius: 20px; transition: background .35s ease, opacity .55s ease, transform .6s cubic-bezier(.22,.61,.36,1); }
.fq-card .fq-item + .fq-item::after { content: ''; position: absolute; left: 22px; right: 22px; top: 0; height: 1px; background: rgba(42,23,8,.08); transition: opacity .3s ease; }
.fq-card .fq-item:hover::after, .fq-card .fq-item:hover + .fq-item::after, .fq-card .fq-item.open::after, .fq-card .fq-item.open + .fq-item::after { opacity: 0; }
.fq-card .fq-q { padding: 22px 22px; }
.fq-card .fq-a p { padding: 0 72px 24px 22px; }
.fq-card .fq-item.hx-spot::before { background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.16), transparent 65%); }
/* open question fills with coral (Q2 bold) */
.fq--card .fq-card .fq-item:hover { background: rgba(255,95,54,.07); }
.fq--card .fq-card .fq-item.open { background: linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 55%, #e04a20 100%); box-shadow: 0 20px 40px -24px rgba(200,65,26,.7); }
.fq--card .fq-card .fq-item.open .fq-qt { color: #fff; }
.fq--card .fq-card .fq-item.open .fq-a p { color: rgba(255,255,255,.92); }
.fq--card .fq-card .fq-item.open .fq-ico { background: #fff; }
.fq--card .fq-card .fq-item.open .fq-ico::before, .fq--card .fq-card .fq-item.open .fq-ico::after { background: var(--intigris-coral); }
.fq--card .fq-card .fq-item.open.hx-spot::before { background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 65%); }
@media (max-width: 900px) { .fq-card .fq-a p { padding-right: 22px; } }

/* ===== Big call-to-action card above the FAQ: K2 coral, white button (Bing 2026-12-07) ===== */
.ct-wrap { margin-bottom: clamp(72px, 9vw, 120px); }
.ct { position: relative; overflow: hidden; border-radius: 32px; padding: clamp(32px, 4.5vw, 64px); display: flex; align-items: center; gap: clamp(24px, 4vw, 56px);
  background: linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%); color: #fcf7eb; box-shadow: 0 40px 90px -40px rgba(200,65,26,.7);
  opacity: 0; transform: translateY(24px); transition: opacity .7s ease, transform .8s cubic-bezier(.22,.61,.36,1); }
.ct.in { opacity: 1; transform: none; }
.ct.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.ct h2 { margin: 0; font-size: clamp(30px, 3.4vw, 50px); font-weight: 500; letter-spacing: -.04em; line-height: 1.04; color: #fcf7eb; text-wrap: balance; }
.ct p { margin: 14px 0 0; font-size: 17px; line-height: 1.55; max-width: 36em; color: rgba(252,247,235,.9); }
.ct-copy { flex: 1; min-width: 0; }
/* white button with the card's rounded corners (not a pill) */
.ct-btn { flex: none; display: inline-flex; align-items: center; gap: 10px; padding: 17px 26px; border: 0; border-radius: 16px; cursor: pointer; font: inherit; font-weight: 500; font-size: 16px;
  background: #fff; color: var(--hx-ink); box-shadow: 0 14px 30px -14px rgba(64,35,1,.6); transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease; }
.ct-btn:hover { transform: translateY(-2px); box-shadow: 0 20px 36px -14px rgba(64,35,1,.7); } .ct-btn:hover .hx-arrow { transform: translateX(5px); }
/* phone icon left of 'Plan a call': coral, gives a small ring-wiggle on hover */
.ct-ico { flex: none; width: 19px; height: 19px; color: var(--intigris-coral); margin-right: 2px; transform-origin: 50% 50%; }
.ct-btn:hover .ct-ico { animation: ctRing .7s ease; }
@keyframes ctRing { 0%, 100% { transform: rotate(0); } 15% { transform: rotate(-14deg); } 30% { transform: rotate(12deg); } 45% { transform: rotate(-10deg); } 60% { transform: rotate(8deg); } 75% { transform: rotate(-4deg); } }
@media (prefers-reduced-motion: reduce) { .ct-btn:hover .ct-ico { animation: none; } }
@media (max-width: 900px) { .ct { flex-direction: column; align-items: flex-start; } }
@media (prefers-reduced-motion: reduce) { .ct { opacity: 1; transform: none; } }

/* Our services · card order (default since 2026-12-07): title + subtitle, then the animation strip, then the ticks */
.svs--order .svs6-vis--in { position: static; min-width: 0; opacity: 1; transform: none; margin: 4px 0 2px; pointer-events: none; }
.svs--order .x2-p.on .svs6-vis--in { transition-delay: 0s; }
.svs--order .x2-body { gap: 14px; }
/* Bing 2026-12-07: content starts at the top (right under the number / icon), the strip spans the full card width,
   the ticks follow, the button stays at the bottom left */
.svs--order .x2-p .x2-body { top: 84px; bottom: 32px; max-width: none; }
.svs--order .x2-body p { max-width: 38em; }
.svs--order .x2-p .x2-btn { margin-top: auto; }
.svs--order .x2-body h3 { font-size: clamp(28px, 2.8vw, 44px); }
/* bigger titles while scrolling, when the open card has room (Bing 2026-12-07); the settled overview keeps its smaller size so titles stay on one row */
@media (min-width: 900px) { .hx-svs.svs--order:not(.is-ov) .x2-p.on .x2-body h3 { font-size: clamp(40px, 4.2vw, 64px); } }
.hx-svs.svs--order.is-ov .x2-body { gap: 12px; }
.hx-svs.svs--order.is-ov .svs6-vis--in { margin: 6px 0 4px; }
/* more room between title → animation → subtitle → ticks (Bing 2026-12-07: it felt squashed) */
.svs--order .x2-p .svs6-vis--in { margin: 14px 0 10px; }
.svs--order .x2-p .x2-body .sv-li { margin-top: 10px; }
.hx-svs.svs--order.is-ov .x2-p .svs6-vis--in { margin: 12px 0 8px; }
.hx-svs.svs--order.is-ov .x2-p .x2-body .sv-li { margin-top: 8px; }
/* one card height for the scroll and the overview (Bing 2026-12-07: less space above the button, no resize at the end);
   570px = the tallest content (Implementation while scrolling) + 28px above the button */
.svs--order .svs-stage.x2, .hx-svs.svs--order.is-ov .svs-stage.x2 { height: 570px; }
/* overview text a bit bigger, closer to the open card while scrolling, so the cards fill up and the gap above the link shrinks */
.hx-svs.svs--order.is-ov .x2-body h3 { font-size: clamp(28px, 2.5vw, 36px); }
.hx-svs.svs--order.is-ov .x2-body p { font-size: 16px; }
.hx-svs.svs--order.is-ov .x2-p .sv-li { font-size: 14.5px; gap: 9px; }
/* ===== Agentris ladder: coral with white cards (C5, Bing 2026-12-07; C1 dark / C3 sand / C4 brown: git 083340a) ===== */
/* its own sheet: slides over 'Why Intigris' with a rounded top */
.wy + .hx-ladder { margin-top: calc(-1 * clamp(28px, 4vw, 56px)); border-radius: clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px) 0 0; box-shadow: 0 -30px 60px -30px rgba(14,8,4,.35); }
.hx-pp--coral { background: linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 45%, var(--intigris-coral-700, #d9481f) 85%, #b23a14 100%); color: #fcf7eb; }
.hx-pp--coral .hx-eyebrow { color: var(--intigris-dark-brown, #402301); }
.hx-pp--coral .hx-h2 { color: #fcf7eb; } .hx-pp--coral .hx-h2 em { color: var(--intigris-dark-brown, #402301); } .hx-pp--coral .hx-lede { color: rgba(252,247,235,.9); }
.hx-pp--coral .hx-pp-line { background: rgba(255,255,255,.22); } .hx-pp--coral .hx-pp-line i { background: #fcf7eb; box-shadow: 0 0 18px rgba(255,255,255,.6); }
.hx-pp--coral .hx-pp-head { border-color: #fcf7eb; background: var(--intigris-coral); }
/* timeline icons: solid, glossy tiles so the line behind them doesn't show through (Bing 2026-12-07) */
.hx-pp--coral .hx-pp-node:not(.on) { background: linear-gradient(180deg, rgba(255,255,255,.32) 0%, rgba(255,255,255,.08) 55%, rgba(255,255,255,0) 100%), #ff6a40; color: #fcf7eb; border-color: rgba(255,255,255,.45);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.7), inset 0 -2px 4px rgba(120,30,0,.18), 0 10px 22px -12px rgba(110,30,0,.55); }
.hx-pp--coral .hx-pp-node.on { background: linear-gradient(180deg, #ffffff 0%, #fcf7eb 55%, #f1e4cc 100%); color: var(--intigris-coral); border-color: rgba(255,255,255,.9);
  box-shadow: inset 0 1px 0 #fff, inset 0 -2px 4px rgba(64,35,1,.1), 0 10px 22px -12px rgba(64,35,1,.5); }
.hx-pp--coral .hx-pp-node.cur { box-shadow: inset 0 1px 0 #fff, inset 0 -2px 4px rgba(64,35,1,.1), 0 0 0 10px rgba(255,255,255,.2), 0 18px 40px -12px rgba(64,35,1,.6); }
.hx-pp--coral .hx-pp-card { background: rgba(255,255,255,.14); border-color: rgba(255,255,255,.26); color: #fcf7eb; }
.hx-pp--coral .hx-pp-card p { color: rgba(252,247,235,.85); } .hx-pp--coral .hx-pp-card li::before, .hx-pp--coral .hx-stage-n { color: #fcf7eb; }
.hx-pp--coral .hx-pp-scene { background: rgba(255,255,255,.12); } .hx-pp--coral .hx-pp-scene-idle { color: rgba(252,247,235,.6); }
.hx-pp--coral.armed .hx-pp-card.cur, .hx-pp--coral.is-settled .hx-pp-card { box-shadow: 0 40px 80px -30px rgba(64,35,1,.7); }
.hx-pp--coral.armed .hx-pp-card.cur .hx-stage-n, .hx-pp--coral.is-settled .hx-stage-n, .hx-pp--coral.armed .hx-pp-card.cur li::before, .hx-pp--coral.is-settled .hx-pp-card li::before { color: var(--hx-coral); }
.hx-pp--coral.armed .hx-pp-card.cur, .hx-pp--coral.is-settled .hx-pp-card { background: #fff; color: var(--hx-ink); border-color: transparent; box-shadow: 0 40px 80px -30px rgba(64,35,1,.55); }
.hx-pp--coral.armed .hx-pp-card.cur p, .hx-pp--coral.is-settled .hx-pp-card p { color: var(--hx-muted); }
/* ===== Agentris ladder cards: glossy tick bullets + a button per card (Bing 2026-12-07) ===== */
.hx-pp-card li, .hx-mstep li { padding-left: 28px; line-height: 20px; }
.hx-pp-card li::before, .hx-mstep li::before { content: ''; top: 0; width: 18px; height: 18px; border-radius: 50%; background: var(--intigris-coral);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.32), inset 0 1.5px 0 rgba(255,255,255,.55), 0 2px 6px -1px rgba(255,95,54,.45); }
.hx-pp-card li::after, .hx-mstep li::after { content: ''; position: absolute; left: 0; top: 0; width: 18px; height: 18px; background: no-repeat center / 10px 10px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23fff' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.hx-pp-card ul { gap: 8px; } .hx-mstep ul { gap: 10px; }
/* a plain text link like under the Our services cards: the underline draws in on hover, the arrow nudges (Bing 2026-12-07) */
.hx-pp-btn { align-self: flex-start; margin-top: 6px; display: inline-flex; align-items: center; gap: 10px; padding-bottom: 3px; color: var(--hx-coral) !important; font-weight: 500; font-size: 15px; text-decoration: none;
  background: linear-gradient(currentColor, currentColor) no-repeat 0 100% / 0 1.5px; transition: background-size .4s cubic-bezier(.22,.61,.36,1); }
.hx-pp-btn:hover { background-size: 100% 1.5px; }
.hx-pp-btn:hover .hx-arrow { transform: translateX(5px); }
/* final overview: buttons line up along the bottom of the four cards */
.hx-pp.is-settled .hx-pp-more { flex: 1; } .hx-pp.is-settled .hx-pp-more > div { height: 100%; }
.hx-pp.is-settled .hx-pp-btn { margin-top: auto; }
/* the links only appear once the four cards stand still as the overview, not while scrolling through them (Bing 2026-12-07) */
.hx-pp.armed:not(.is-settled) .hx-pp-btn { display: none; }
.hx-pp.armed.is-settled .hx-pp-btn { animation: hxLinkIn .6s cubic-bezier(.22,.61,.36,1) both; animation-delay: calc(.35s + (3 - var(--i, 0)) * 120ms); }
@keyframes hxLinkIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.hx-mstep .hx-pp-btn { margin-top: 6px; }
/* phones: white cards with dark text on the coral (the section's light text colour must not leak in) */
.hx-pp--coral .hx-mstep { color: var(--hx-ink); border-color: transparent; box-shadow: 0 24px 50px -30px rgba(64,35,1,.5); }`;
const WHY_CSS = `
/* ===== Why Intigris (W1, Bing 2026-12-07) ===== */
.wy .hx-h2 { font-size: clamp(34px, 4vw, 60px); }
.wy .hx-lede { font-size: 17px; }
.wy h3 { margin: 0; color: inherit; font-weight: 500; letter-spacing: -.03em; line-height: 1.1; }
.wy-tick { position: relative; flex: none; width: 20px; height: 20px; border-radius: 50%; background: var(--intigris-coral); box-shadow: inset 0 0 0 1px rgba(255,255,255,.32), inset 0 1.5px 0 rgba(255,255,255,.55), 0 2px 6px -1px rgba(255,95,54,.45); }
.wy-tick::after { content: ''; position: absolute; inset: 0; background: no-repeat center / 11px 11px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23fff' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
/* example card */
.wy-ex { position: relative; display: flex; flex-direction: column; gap: 16px; padding: clamp(26px, 3vw, 38px); border-radius: 28px; }
.wy-ex--night { background: radial-gradient(90% 70% at 90% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night); color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.wy-tag { align-self: flex-start; padding: 5px 11px; border-radius: 999px; font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; background: rgba(255,95,54,.18); color: #ff8a6a; }
.wy-ex h3 { font-size: clamp(24px, 2.3vw, 34px); }
.wy-ex p { margin: 0; font-size: 15px; line-height: 1.55; opacity: .8; }
.wy-flow { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; }
.wy-flow span { position: relative; display: grid; gap: 8px; font: 400 10.5px var(--hx-mono); letter-spacing: .06em; text-transform: uppercase; opacity: .45; animation: wyFlow 6s ease infinite; animation-delay: calc(var(--i) * .9s); }
.wy-flow span i { height: 4px; border-radius: 4px; background: currentColor; }
@keyframes wyFlow { 0%, 6% { opacity: .45; } 12%, 70% { opacity: 1; color: #ff8a6a; } 80%, 100% { opacity: .45; } }
.wy-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: 4px; }
.wy-stats div { padding: 14px 16px; border-radius: 16px; background: rgba(252,247,235,.07); border: 1px solid rgba(252,247,235,.1); display: grid; gap: 2px; }
.wy-stats b { font-size: 22px; font-weight: 500; letter-spacing: -.03em; color: #ff8a6a; }
.wy-stats span { font-size: 12.5px; opacity: .7; }
.wy-fine { font-size: 11.5px; opacity: .5; }
/* W1 · split + example */
.wy1 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, .95fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.wy-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; }
.wy-list li { display: flex; gap: 14px; align-items: flex-start; font-size: 16.5px; line-height: 1.5; color: var(--hx-muted); opacity: 0; transform: translateY(16px); transition: opacity .6s ease, transform .7s cubic-bezier(.22,.61,.36,1); transition-delay: calc(var(--i) * 110ms + .15s); }
.wy-list li .wy-tick { margin-top: 2px; }
.wy-list b { color: var(--hx-ink); font-weight: 500; }
.wy.in .wy-list li { opacity: 1; transform: none; }
/* ===== office photos (Bing 2026-12-09), shared with the implementations page ===== */
.hx-photo { position: relative; margin: 0; overflow: hidden; border-radius: 28px; background: #2a1708; isolation: isolate; box-shadow: 0 40px 80px -50px rgba(42,23,8,.55); }
.hx-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; transform: scale(1.14); will-change: transform; }
.hx-photo-cap { position: absolute; left: 16px; bottom: 16px; z-index: 2; display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px; border-radius: 999px; font-size: 10.5px; letter-spacing: .12em; text-transform: uppercase; color: #fcf7eb; background: rgba(20,12,6,.42); -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px); border: 1px solid rgba(252,247,235,.2); }
.hx-photo-cap i { width: 6px; height: 6px; border-radius: 50%; background: var(--intigris-coral); }
.hx-reveal .hx-photo { clip-path: inset(7% 7% 7% 7% round 28px); transition: clip-path 1.2s cubic-bezier(.22,.61,.36,1); }
.hx-reveal.in .hx-photo { clip-path: inset(0 round 28px); }
.hx-reveal.in .hx-photo:nth-child(2) { transition-delay: .12s; } .hx-reveal.in .hx-photo:nth-child(3) { transition-delay: .24s; }
/* 1 · photo with the example floating over it */
.wyA-r { position: relative; padding-top: 56px; }
.wyA-ph { aspect-ratio: 4 / 5; margin-left: 14%; }
.wyA-ph .hx-photo-cap { left: auto; right: 16px; }
/* the card sits over the windows at the top, so the team at the table stays in view */
.wyA-r .wy-ex { position: absolute; left: 0; top: 0; width: min(72%, 420px); box-shadow: 0 40px 80px -30px rgba(14,8,4,.7); }
/* 2 · portrait left */
.wyB { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.wyB-ph { aspect-ratio: 4 / 5; }
.wyB-r { display: grid; gap: 28px; }
.wyB-r .hx-head { margin-bottom: 0; }
.wyB-r .wy-ex { gap: 12px; }
/* 3 · heading + points side by side, a wide band */
.wyC-top { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 80px); align-items: end; }
.wyC-top .hx-head { margin-bottom: 0; }
.wyC-band { position: relative; margin-top: clamp(40px, 5vw, 72px); }
.wyC-ph { aspect-ratio: 21 / 9; }
.wyC-band .wy-ex { position: absolute; right: clamp(20px, 3vw, 40px); top: 50%; transform: translateY(-50%); width: min(40%, 420px); background: radial-gradient(90% 70% at 90% 0%, rgba(255,95,54,.3), transparent 60%), rgba(20,12,6,.72); -webkit-backdrop-filter: blur(16px); backdrop-filter: blur(16px); border: 1px solid rgba(252,247,235,.14); }
/* 6 · card on the left, caption on the right */
.wyC-band--l .wy-ex { right: auto; left: clamp(20px, 3vw, 40px); }
.wyC-band--l .hx-photo-cap { left: auto; right: 16px; }
/* 4 · mosaic */
.wyD-grid { display: grid; grid-template-columns: 1.05fr 1fr; grid-template-rows: 1fr 1fr; gap: 14px; height: clamp(440px, 44vw, 600px); }
.wyD-a { grid-row: 1 / 3; }
/* 9 · two portraits on top, one wide landscape across the bottom */
/* (Bing 2026-12-09: the top two square, not portrait; cropped a little from the top) */
.wyD-grid.wyD-grid--9 { grid-template-columns: 1fr 1fr; grid-template-rows: auto auto; height: auto; }
.wyD-grid--9 > .hx-photo { aspect-ratio: 1 / 1; }
.wyD-grid--9 > .hx-photo.wyD-wide { grid-column: 1 / -1; aspect-ratio: 16 / 9; }
/* still photos in this section: no parallax, so no oversizing */
.wy .hx-photo img { transform: none; will-change: auto; }
/* 10 · less space above, both photos in one card with a separator line (Bing 2026-12-09) */
.wy.wy--tight { padding-top: clamp(64px, 6.5vw, 96px); }
.wyD-grid.wyD-card { gap: 0; padding: 10px; border-radius: 32px; background: #fff; border: 1px solid rgba(42,23,8,.08); box-shadow: 0 40px 80px -50px rgba(42,23,8,.5); }
.wyD-card > .hx-photo { box-shadow: none; }
.hx-reveal .wyD-card > .hx-photo, .hx-reveal.in .wyD-card > .hx-photo { clip-path: none; }
.wyD-card > .hx-photo:first-child { border-radius: 22px 22px 0 0; }
.wyD-card > .hx-photo:last-child { border-radius: 0 0 22px 22px; border-top: 3px solid #fff; }
.hx-reveal .wyD-card { opacity: 0; transform: translateY(24px); transition: opacity .9s ease, transform 1s cubic-bezier(.22,.61,.36,1); }
.hx-reveal.in .wyD-card { opacity: 1; transform: none; }
/* 10-14 · shared: two landscapes, each full width, the block fades in once (no clip reveal per photo) */
.wyD-two > .hx-photo { grid-column: 1 / -1; aspect-ratio: 16 / 9; }
.hx-reveal .wyD-two > .hx-photo, .hx-reveal.in .wyD-two > .hx-photo { clip-path: none; }
.hx-reveal .wyD-two { opacity: 0; transform: translateY(24px); transition: opacity .9s ease, transform 1s cubic-bezier(.22,.61,.36,1); }
.hx-reveal.in .wyD-two { opacity: 1; transform: none; }
/* 11 · seamless: one rounded block, a thin cream line between */
.wyD-grid.wyD-c11 { gap: 0; border-radius: 28px; overflow: hidden; box-shadow: 0 40px 80px -50px rgba(42,23,8,.55); }
.wyD-c11 > .hx-photo { border-radius: 0; box-shadow: none; }
.wyD-c11 > .hx-photo + .hx-photo { border-top: 3px solid var(--hx-paper); }
/* 12 · dark frame, the caption as the separator */
.wyD-grid.wyD-c12 { gap: 0; padding: 8px; border-radius: 30px; background: #1a120d; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.wyD-c12 > .hx-photo { border-radius: 22px; box-shadow: none; }
.wyD-bar { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; padding: 12px 12px; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; color: rgba(252,247,235,.78); white-space: nowrap; }
.wyD-bar i { flex: none; width: 6px; height: 6px; border-radius: 50%; background: var(--intigris-coral); box-shadow: 0 0 10px rgba(255,95,54,.8); }
.wyD-bar::after { content: ''; flex: 1; height: 1px; background: rgba(252,247,235,.2); }
/* 13 · overlapping: two photos offset left and right */
.wyD-grid.wyD-c13 { gap: 0; }
.wyD-two.wyD-c13 > .hx-photo { width: 80%; aspect-ratio: 4 / 3; }
.wyD-c13 > .hx-photo:first-child { justify-self: start; }
.wyD-c13 > .hx-photo:last-child { justify-self: end; margin-top: -14%; border: 8px solid var(--hx-paper); border-radius: 34px; box-shadow: 0 40px 80px -40px rgba(42,23,8,.6); }
/* 14 · side by side: one card split down the middle */
.wyD-grid.wyD-c14 { grid-template-columns: 1fr 1fr; gap: 0; border-radius: 28px; overflow: hidden; box-shadow: 0 40px 80px -50px rgba(42,23,8,.55); }
.wyD-two.wyD-c14 > .hx-photo { grid-column: auto; aspect-ratio: 2 / 3; border-radius: 0; box-shadow: none; }
.wyD-c14 > .hx-photo + .hx-photo { border-left: 3px solid var(--hx-paper); }
.wyD-ex { margin-top: clamp(32px, 4vw, 56px); }
.wyD-ex .wy-ex { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); column-gap: clamp(24px, 4vw, 64px); row-gap: 14px; align-items: center; }
.wyD-ex .wy-tag, .wyD-ex h3, .wyD-ex .wy-flow { grid-column: 1; }
.wyD-ex .wy-tag { justify-self: start; }
.wyD-ex .wy-stats { grid-column: 2; grid-row: 1 / 4; margin: 0; }
.wyD-ex .wy-fine { grid-column: 1 / -1; }
@media (max-width: 960px) {
  .wy1 { grid-template-columns: minmax(0, 1fr); }
  .wy-stats div { padding: 12px 10px; } .wy-stats span { font-size: 11.5px; overflow-wrap: anywhere; hyphens: auto; }
  .wy-flow { grid-template-columns: 1fr 1fr; }
  .wyA-ph { margin-left: 0; }
  .wyA-r { padding-top: 0; }
  .wyA-r .wy-ex { position: relative; width: auto; margin: -64px 14px 0; }
  .wyB, .wyC-top { grid-template-columns: minmax(0, 1fr); }
  .wyB-ph { aspect-ratio: 4 / 3; }
  .wyC-ph { aspect-ratio: 4 / 3; }
  .wyC-band .wy-ex { position: relative; right: auto; top: auto; transform: none; width: auto; margin: -64px 14px 0; background: radial-gradient(90% 70% at 90% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night); }
  .wyC-band--l .wy-ex { left: auto; }
  .wyD-grid { height: 440px; }
  .wyD-ex .wy-ex { grid-template-columns: 1fr; }
  .wyD-ex .wy-stats { grid-column: 1; grid-row: auto; }
}
@media (prefers-reduced-motion: reduce) { .wy-list li { opacity: 1 !important; transform: none !important; } .wy-flow span { animation: none; } }
`;
const SVC_CSS = `
/* ===== Our services · scroll story V6 (Bing 2026-12-01) ===== */
.hx-root > .hx-svc:first-child { padding-top: clamp(96px, 11vw, 150px); }
/* heading + intro the same size as the Agentris ladder heading (.hx-pp) */
.hx-svc .hx-h2 { font-size: clamp(34px, 4vw, 60px); }
.hx-svc .hx-lede { font-size: 17px; }
.hx-svc a { color: inherit; text-decoration: none; }
.hx-svs .hx-head { margin-bottom: clamp(22px, 3.4vh, 44px); }
/* pin */
.hx-svs.armed:not(.is-settled) { padding-top: clamp(40px, 6vw, 80px); }
.hx-svs.armed:not(.is-settled) .svs-track { height: 430vh; }
.hx-svs.armed:not(.is-settled) .svs-sticky { position: sticky; top: 0; height: 100vh; overflow: clip; display: flex; flex-direction: column; justify-content: center; padding-top: 70px; }
.hx-svs .svs-sticky > .container-wide { width: 100%; } /* the pinned flex column would otherwise shrink the content to fit */
/* panels (expanding, white / coral / dark) */
.svs-stage { position: relative; }
.svs-stage > * { --t: 1; }
.x2 { display: flex; gap: 12px; height: clamp(460px, 62vh, 580px); }
.svs-stage.x2 { height: 630px; transition: height .6s cubic-bezier(.22,.61,.36,1); } /* room for the strip above the text while scrolling */
/* overview (end of the scroll, settled, phones): compact cards like Bing's screenshot 2026-12-01 21.17 -
   strip on top, "01 / 03", medium title, text, bullets, plain link at the bottom; no number / icon tile / dark button */
.svs6-n { display: none; font-size: 11.5px; letter-spacing: .14em; opacity: .7; }
.hx-svs.is-ov .svs-stage.x2 { height: 560px; }
.hx-svs.is-ov .x2-p { display: flex; flex-direction: column; padding: 26px; }
.hx-svs.is-ov .x2-n, .hx-svs.is-ov .x2-ico, .hx-svs.is-ov .x2-vt { display: none; }
.hx-svs.is-ov .svs6-vis { position: static; min-width: 0; margin-bottom: 22px; opacity: 1; transform: none; animation: svsOv .6s cubic-bezier(.22,.61,.36,1) both; }
.hx-svs.is-ov .x2-body { position: static; min-width: 0; max-width: none; flex: 1; gap: 12px; opacity: 1; transform: none; pointer-events: auto; animation: svsOv .6s .08s cubic-bezier(.22,.61,.36,1) both; }
.hx-svs.is-ov .svs6-n { display: block; }
.hx-svs.is-ov .x2-body h3 { font-size: clamp(22px, 1.9vw, 28px); letter-spacing: -.03em; line-height: 1.08; }
.hx-svs.is-ov .x2-body p { font-size: 15px; line-height: 1.5; opacity: .82; }
.hx-svs.is-ov .x2-p .x2-btn { margin-top: auto; }
@keyframes svsOv { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.x2-p { position: relative; flex: 1 1 0; min-width: 0; overflow: hidden; border-radius: 30px; padding: 28px; border: 1px solid rgba(42,23,8,.08); transition: box-shadow .4s ease; }
.x2-p.on { box-shadow: 0 40px 80px -40px rgba(42,23,8,.5); }
.hx-svs.is-settled .svs-stage > * { flex-grow: 1 !important; }
.x2-p--cream, .svs--cream { background: #fff; color: var(--hx-ink); }
.x2-p--coral, .svs--coral { background: linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%); color: #fcf7eb; }
.x2-p--night, .svs--night { background: radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night); color: #fcf7eb; }
.x2-n { position: absolute; top: 28px; left: 28px; font-size: 12px; letter-spacing: .14em; opacity: .7; }
.x2-ico { position: absolute; top: 22px; right: 22px; display: grid; place-items: center; width: 52px; height: 52px; border-radius: 16px; background: rgba(255,95,54,.14); color: var(--intigris-coral); transition: transform .6s cubic-bezier(.22,.61,.36,1); }
.x2-p--coral .x2-ico { background: rgba(252,247,235,.2); color: #fcf7eb; } .x2-p--night .x2-ico { background: rgba(255,95,54,.2); }
.x2-ico svg { width: 26px; height: 26px; }
/* icon stays straight on the open panel (Bing 2026-12-01: no twist) */
.x2-vt { position: absolute; left: 24px; bottom: 28px; writing-mode: vertical-rl; transform: rotate(180deg); font-size: clamp(22px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; white-space: nowrap; max-height: calc(100% - 120px); overflow: hidden; text-overflow: ellipsis; transition: opacity .35s ease; }
.x2-p.on .x2-vt { opacity: 0; }
.x2-body { position: absolute; left: 32px; right: 32px; bottom: 32px; min-width: 340px; display: flex; flex-direction: column; gap: 16px; max-width: 520px; opacity: 0; transform: translateY(18px); transition: opacity .3s ease, transform .5s cubic-bezier(.22,.61,.36,1); pointer-events: none; }
.x2-p.on .x2-body { opacity: 1; transform: none; transition-delay: .32s; pointer-events: auto; }
.x2-body h3 { margin: 0; font-size: clamp(30px, 3.2vw, 50px); font-weight: 500; letter-spacing: -.035em; line-height: 1.02; color: inherit; }
.x2-body p { margin: 0; font-size: 16px; line-height: 1.55; opacity: .85; }
.sv-li { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; font-size: 14px; }
/* bullets: a small glossy round icon with a tick (Bing 2026-12-07), instead of the arrow */
.sv-li li { position: relative; padding-left: 28px; line-height: 20px; }
.sv-li li::before { content: ''; position: absolute; left: 0; top: 1px; width: 18px; height: 18px; border-radius: 50%;
  /* one solid colour, glassy: light rim + thin shine on the top edge, no gradient (Bing 2026-12-07) */
  background: var(--intigris-coral);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,.32), inset 0 1.5px 0 rgba(255,255,255,.55), 0 2px 6px -1px rgba(255,95,54,.45); }
.sv-li li::after { content: ''; position: absolute; left: 0; top: 1px; width: 18px; height: 18px; background: no-repeat center / 10px 10px url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23fff' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
/* on the coral card: cream dot with a coral tick */
.x2-p--coral .sv-li li::before { background: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1.5px 0 #fff, 0 2px 6px -1px rgba(80,20,0,.3); }
/* hover: a soft glow follows the mouse (same effect as the AI gap cards); light glow on the coral panel */
.x2-p--night.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.22), transparent 60%); }
.x2-p--coral.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.24), transparent 60%); }
.x2-p--coral .sv-li li::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23ff5f36' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
/* card buttons (Bing 2026-12-07): 16px corners like the Plan a call / footer mail buttons, same look while scrolling and settled */
.x2-btn { align-self: flex-start; display: inline-flex; gap: 10px; align-items: center; padding: 14px 22px; border-radius: 16px; background: var(--hx-ink); color: #fcf7eb !important; font-weight: 500; font-size: 15px; line-height: 1; box-shadow: 0 1px 0 rgba(255,255,255,.12) inset; transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease, background-color .3s ease, color .3s ease; }
.x2-p--coral .x2-btn { background: #fcf7eb; color: var(--hx-ink) !important; }
.x2-p--night .x2-btn { background: var(--intigris-coral); color: #fff !important; } /* brown card: coral button, inverts on hover (Bing 2026-12-07) */
.x2-btn .hx-arrow { transition: transform .3s cubic-bezier(.22,.61,.36,1); }
/* hover: lift + soft shadow, arrow nudges right, fill shifts per card colour */
.x2-btn:hover { transform: translateY(-2px); }
.x2-btn:hover .hx-arrow { transform: translateX(5px); }
.x2-p--cream .x2-btn:hover { background: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(255,95,54,.7); }
.x2-p--coral .x2-btn:hover { background: #fff; color: var(--intigris-coral) !important; box-shadow: 0 14px 28px -12px rgba(80,20,0,.55); }
.x2-p--night .x2-btn:hover { background: #fff; color: var(--intigris-coral) !important; box-shadow: 0 14px 28px -12px rgba(255,95,54,.6); }
/* progress dots while pinned */
.svs-dots { display: flex; justify-content: center; gap: 8px; margin-top: 26px; }
.svs-dots i { width: 8px; height: 8px; border-radius: 99px; background: rgba(42,23,8,.18); transition: width .4s ease, background .4s ease; }
.svs-dots i.on { width: 26px; background: var(--hx-coral); }
.hx-svs.is-settled .svs-dots, .hx-svs:not(.armed) .svs-dots { display: none; }
/* animation strip in the top area of the open panel, scrubbed by --t */
.svs6-vis { position: absolute; left: 28px; right: 28px; top: 84px; min-width: 340px; opacity: 0; transform: translateY(10px); transition: opacity .3s ease, transform .5s cubic-bezier(.22,.61,.36,1); pointer-events: none; }
.x2-p.on .svs6-vis { opacity: 1; transform: none; transition-delay: .32s; }
.svs-vis { position: relative; height: 104px; border-radius: 18px; overflow: hidden; background: rgba(42,23,8,.045); box-shadow: inset 0 0 0 1px rgba(42,23,8,.07); }
.svs--coral .svs-vis { background: rgba(255,255,255,.14); box-shadow: inset 0 0 0 1px rgba(255,255,255,.22); }
.svs--night .svs-vis { background: rgba(252,247,235,.05); box-shadow: inset 0 0 0 1px rgba(252,247,235,.1); }
.svs-people { position: absolute; left: 18px; right: 18px; top: 14px; display: flex; justify-content: space-between; }
.svs-people i { --on: clamp(0, (var(--t) * 7 - var(--k) - .4) * 2, 1); position: relative; width: 30px; height: 30px; border-radius: 50%; background: currentColor; opacity: calc(.18 + var(--on) * .82); transform: translateY(calc((1 - var(--on)) * 6px)) scale(calc(.85 + var(--on) * .15)); }
.svs--cream .svs-people i { background: var(--intigris-coral); }
.svs-people i b { position: absolute; left: 50%; top: 22%; width: 34%; height: 34%; margin-left: -17%; border-radius: 50%; background: rgba(255,255,255,.75); }
.svs-bar { position: absolute; left: 18px; right: 18px; top: 58px; height: 6px; border-radius: 9px; background: rgba(42,23,8,.1); overflow: hidden; }
.svs--coral .svs-bar, .svs--night .svs-bar { background: rgba(255,255,255,.18); }
.svs-bar b { display: block; height: 100%; width: calc(var(--t) * 100%); background: var(--intigris-coral); border-radius: inherit; }
.svs--coral .svs-bar b { background: #fcf7eb; }
.svs-mods { position: absolute; left: 18px; right: 18px; top: 72px; display: flex; justify-content: space-between; font-size: 10.5px; letter-spacing: .08em; text-transform: uppercase; }
.svs-mods span { opacity: calc(.3 + clamp(0, (var(--t) * 3 - var(--k)) * 1.6, 1) * .7); }
.svs-stamp { position: absolute; right: 14px; top: 12px; padding: 5px 10px; border-radius: 999px; font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; background: #3fae62; color: #fff; opacity: clamp(0, (var(--t) - .86) * 9, 1); transform: rotate(-6deg) scale(calc(.6 + clamp(0, (var(--t) - .86) * 9, 1) * .4)); }
.svs-pills { position: absolute; left: 16px; right: 16px; top: 16px; display: grid; grid-template-columns: repeat(8, 1fr); gap: 6px; }
.svs-pills i { --on: clamp(0, (var(--t) * 8.6 - var(--k) - .3) * 1.5, 1); isolation: isolate; color: color-mix(in srgb, #fff calc(var(--on) * 100%), var(--hx-ink)); position: relative; display: grid; place-items: center; height: 40px; border-radius: 10px; font: 500 12px var(--hx-mono); font-style: normal; overflow: hidden; box-shadow: inset 0 0 0 1px currentColor; opacity: calc(.35 + var(--on) * .65); }
.svs-pills i b { position: absolute; inset: 0; background: var(--intigris-coral); transform-origin: left; transform: scaleX(var(--on)); z-index: -1; }
.svs--coral .svs-pills i b { background: #fcf7eb; }
.svs--coral .svs-pills i { color: color-mix(in srgb, var(--intigris-coral) calc(var(--on) * 100%), #fcf7eb); }
.svs--night .svs-pills i { color: color-mix(in srgb, #2a1300 calc(var(--on) * 100%), #fcf7eb); }
.svs-sweep { position: absolute; top: 14px; bottom: 30px; left: calc(16px + var(--t) * (100% - 32px)); width: 2px; background: currentColor; box-shadow: 0 0 14px 2px rgba(255,255,255,.6); opacity: calc(1 - clamp(0, (var(--t) - .95) * 20, 1)); }
.svs-pl { position: absolute; left: 16px; right: 16px; bottom: 10px; display: grid; grid-template-columns: 1fr 1fr; gap: 6px; font-size: 10px; letter-spacing: .12em; text-transform: uppercase; opacity: .7; }
.svs-pl b { font-weight: 400; border-top: 1px solid currentColor; padding-top: 4px; }
.svs-flow { position: absolute; left: 30px; right: 30px; top: 22px; height: 30px; }
.svs-wire { position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; background: rgba(252,247,235,.16); }
.svs--cream .svs-wire { background: rgba(42,23,8,.12); }
.svs-wire b { display: block; height: 100%; width: calc(var(--t) * 100%); background: var(--intigris-coral); box-shadow: 0 0 10px rgba(255,95,54,.8); }
.svs-node { --on: clamp(0, (var(--t) - var(--at)) * 12 + 1, 1); position: absolute; top: 50%; margin-top: 10px; transform: translate(-50%, -50%); display: grid; justify-items: center; gap: 6px; font: 400 10px var(--hx-mono); letter-spacing: .06em; text-transform: uppercase; }
.svs-node i { order: -1; width: 16px; height: 16px; border-radius: 50%; background: var(--hx-night); box-shadow: 0 0 0 2px rgba(252,247,235,.3); transform: scale(calc(.8 + var(--on) * .3)); }
.svs--night .svs-node i { background: color-mix(in srgb, var(--intigris-coral) calc(var(--on) * 100%), #2a1a10); box-shadow: 0 0 0 2px rgba(255,95,54,calc(var(--on) * .4)), 0 0 calc(var(--on) * 14px) rgba(255,95,54,.7); }
.svs-count { position: absolute; left: 18px; bottom: 6px; display: flex; align-items: baseline; gap: 8px; }
.svs-num { font-size: 22px; font-weight: 500; letter-spacing: -.03em; color: var(--intigris-coral); font-variant-numeric: tabular-nums; }
.svs-count small { font-size: 9.5px; letter-spacing: .08em; text-transform: uppercase; opacity: .6; }
/* phones / tablets: no pin, the three panels stacked and open */
@media (max-width: 899px) {
  .x2, .svs-stage.x2 { flex-direction: column; height: auto; }
  .x2-p { min-height: 630px; }
  .x2-vt { display: none; }
  .x2-body, .svs6-vis { min-width: 0; }
  .x2-body h3 { font-size: clamp(28px, 8vw, 40px); }
  .hx-svs.is-ov .svs-stage.x2 { height: auto; } .hx-svs.is-ov .x2-p { min-height: 0; flex: none; }
}
`;

export { SiteAIHome, AiHero, AI_FAQ, SiteAIifyScan };
/* shared building blocks for the AI-ify scan page (components/scan/AIifyScanPage.jsx, 2026-12-07) */
export { Head, useGsap, useIn, spot, Arrow, Icon, reduced, scrollToId, NeuralCanvas, AGENT_SPOTS, AgentGlyph, HxStyles, AiFaq, SvList, SvsVis, AI_LINKS, STEPS };
/* the implementations page reuses the live mini UIs (Bing 2026-12-08) */
export { MiniAgent, MiniFlow, MiniCrm, MiniHub, MiniDoc, MiniRouter, MiniWorkplace };
export { Photo, OFFICE_CAP, usePhotoParallax, usePreviewVariant };

const LADDER_CSS = `

/* ===== The AI gap cards (G3) + chaos → order animations (7 s loop: chaos 0–36 %, change 36–48 %, order 48–88 %) ===== */
.gv-wrap { margin-top: clamp(56px, 7vw, 96px); }
.gv-wrap h3 { color: #fcf7eb; font-weight: 500; letter-spacing: -.025em; }
.gv-wrap p { color: rgba(252,247,235,.66); font-size: 15.5px; line-height: 1.6; margin: 0; }
.gv-wrap [style*="--i"] { opacity: 0; transform: translateY(40px); transition: opacity .7s ease, transform .9s cubic-bezier(.22,.61,.36,1); transition-delay: calc(var(--i, 0) * 120ms); }
.gv-wrap.in [style*="--i"] { opacity: 1; transform: none; }
.gv-head { margin-bottom: 26px; display: grid; gap: 10px; }
.gv-head .hx-mono { color: var(--hx-coral); }
.gv-head h3 { margin: 0; font-size: clamp(26px, 2.6vw, 38px); line-height: 1.1; }
.gv3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.gv3-card { border-radius: 26px; overflow: hidden; background: var(--hx-card); border: 1px solid var(--hx-line); }
.gv3-text { padding: 24px 26px 28px; } .gv3-text h3 { margin: 14px 0 8px; font-size: 24px; }
.gv-vis { position: relative; height: 200px; overflow: hidden; border-bottom: 1px solid var(--hx-line); background: radial-gradient(80% 120% at 70% 0%, rgba(255,95,54,.18), transparent 60%), #140c06; }
.gv-vis * { --T: 7s; }
.gv-ord { position: absolute; opacity: 0; font-family: var(--hx-mono); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; color: #7fd49b; animation: gvOrd var(--T) ease infinite; }
.gv-ord--bottom { left: 50%; bottom: 10px; transform: translateX(-50%); white-space: nowrap; }
@keyframes gvOrd { 0%, 44% { opacity: 0; } 52%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
.gv-vis .c { animation: gvC var(--T) ease infinite; } .gv-vis .o { opacity: 0; animation: gvO var(--T) ease infinite; }
@keyframes gvC { 0%, 38% { opacity: 1; } 46%, 88% { opacity: 0; } 96%, 100% { opacity: 1; } }
@keyframes gvO { 0%, 38% { opacity: 0; } 46%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
@keyframes gvLink { 0%, 40% { transform: scaleX(0); } 52%, 88% { transform: scaleX(1); } 96%, 100% { transform: scaleX(0); } }
.gv-pulse { position: absolute; width: 9px; height: 9px; margin: -4px 0 0 -4px; border-radius: 50%; background: #7fd49b; box-shadow: 0 0 10px #7fd49b; opacity: 0; animation: gvPulse var(--T) linear infinite; }
@keyframes gvPulse { 0%, 54% { left: 10%; opacity: 0; } 57% { opacity: 1; } 84% { left: 90%; opacity: 1; } 88%, 100% { left: 90%; opacity: 0; } }

/* 1 · no structure: loose chips → the lines of an AI policy */
.gv-doc { position: absolute; left: 24%; top: 7%; width: 52%; height: 86%; border-radius: 10px; background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.2); opacity: 0; animation: gvOrd var(--T) ease infinite; }
.gv-doc-title { position: absolute; left: 9%; top: 6%; font: 500 10.5px var(--hx-mono); letter-spacing: .08em; text-transform: uppercase; color: var(--hx-coral); }
.gv-chip { position: absolute; left: var(--x); top: var(--y); display: inline-grid; padding: 5px 10px; border-radius: 9px; font-family: var(--hx-mono); font-size: 11.5px; color: rgba(252,247,235,.75); background: rgba(252,247,235,.07); border: 1px solid rgba(252,247,235,.16); white-space: nowrap; animation: gvNS var(--T) cubic-bezier(.22,.61,.36,1) infinite; }
.gv-chip b { grid-area: 1 / 1; font-weight: 400; } .gv-chip em { font-style: normal; color: #7fd49b; }
@keyframes gvNS {
  0% { left: var(--x); top: var(--y); transform: rotate(var(--r)) translate(0, 0); }
  12% { transform: rotate(calc(var(--r) * -1)) translate(5px, -4px); }
  24% { transform: rotate(var(--r)) translate(-4px, 4px); }
  36% { left: var(--x); top: var(--y); transform: rotate(var(--r)); }
  50%, 88% { left: 28%; top: var(--gy); transform: none; padding: 1px 4px; font-size: 11px; background: transparent; border-color: transparent; color: #fcf7eb; }
  100% { left: var(--x); top: var(--y); transform: rotate(var(--r)); } }

/* 2 · a legal duty: loose papers → AI literacy record block (rounder corners, Bing 2026-11-30) + §4 stamp + 'measures in place' */
.gv-folder { position: absolute; left: 32%; top: 10%; width: 36%; height: 60%; border-radius: 18px; background: linear-gradient(180deg, rgba(255,95,54,.28), rgba(255,95,54,.12)); border: 1px solid rgba(255,95,54,.55); opacity: 0; animation: gvOrd var(--T) ease infinite; display: grid; place-items: center; }
.gv-folder span { font-family: var(--hx-mono); font-size: 10px; letter-spacing: .05em; text-transform: uppercase; color: #fcf7eb; text-align: center; padding: 0 10px; }
.gv-sheet { position: absolute; left: var(--x); top: var(--y); width: 44px; height: 56px; padding: 8px 7px; display: grid; gap: 5px; align-content: start; border-radius: 4px; background: rgba(252,247,235,.1); border: 1px solid rgba(252,247,235,.25); animation: gvB1 var(--T) cubic-bezier(.22,.61,.36,1) infinite; }
.gv-sheet i { height: 3px; border-radius: 3px; background: rgba(252,247,235,.4); } .gv-sheet i:nth-child(2) { width: 70%; }
.gv-sheet em { position: absolute; right: -7px; top: -7px; width: 18px; height: 18px; border-radius: 50%; display: grid; place-items: center; font-style: normal; font-size: 11px; font-weight: 500; background: #ff7a55; color: #2a1300; }
@keyframes gvB1 {
  0% { left: var(--x); top: var(--y); transform: rotate(var(--r)); opacity: 1; }
  14% { transform: rotate(calc(var(--r) * -1)) translate(3px, -3px); }
  28% { transform: rotate(var(--r)) translate(-3px, 3px); }
  36% { left: var(--x); top: var(--y); transform: rotate(var(--r)); opacity: 1; }
  50%, 92% { left: 45%; top: 26%; transform: scale(.4); opacity: 0; }
  100% { left: var(--x); top: var(--y); transform: rotate(var(--r)); opacity: 1; } }
.gv-stamp { position: absolute; left: 58%; top: 40%; width: 58px; height: 58px; border-radius: 50%; display: grid; place-items: center; align-content: center; border: 2px solid #7fd49b; color: #7fd49b; background: rgba(20,12,6,.7); font-weight: 500; font-size: 14px; line-height: 1.1; text-align: center; opacity: 0; animation: gvStamp var(--T) ease infinite; }
.gv-stamp small { font-family: var(--hx-mono); font-size: 7.5px; letter-spacing: .06em; text-transform: uppercase; }
@keyframes gvStamp { 0%, 54% { opacity: 0; transform: scale(1.8) rotate(-20deg); } 60% { opacity: 1; transform: scale(.92) rotate(-8deg); } 64%, 88% { opacity: 1; transform: scale(1) rotate(-8deg); } 96%, 100% { opacity: 0; } }
.gv-measures { left: 50%; bottom: 12px; transform: translateX(-50%); white-space: nowrap; padding: 6px 12px; border-radius: 999px; background: rgba(63,174,98,.16); animation-name: gvMeasures; }
@keyframes gvMeasures { 0%, 60% { opacity: 0; } 66%, 88% { opacity: 1; } 96%, 100% { opacity: 0; } }
/* 3 · tools, not processes: app switching → one flow, with an AI badge on every app */
.gv-app-spark { position: absolute; right: -9px; top: -9px; width: 22px; height: 22px; border-radius: 7px; display: grid; place-items: center; background: var(--hx-coral); color: #2a1300; box-shadow: 0 0 14px rgba(255,95,54,.6); opacity: 0; transform: scale(.3); animation: gvAppSpark var(--T) cubic-bezier(.34,1.56,.64,1) infinite; animation-delay: var(--sd); }
.gv-app-spark svg { width: 13px; height: 13px; }
@keyframes gvAppSpark { 0%, 50% { opacity: 0; transform: scale(.3); } 56%, 88% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; } }
.gv-app { position: absolute; left: var(--x); top: var(--y); width: 36%; height: 44%; padding: 8px 9px; display: grid; gap: 6px; align-content: start; border-radius: 9px; background: #23170d; border: 1px solid rgba(252,247,235,.2); box-shadow: 0 10px 24px -12px rgba(0,0,0,.8); z-index: var(--z); animation: gvApp var(--T) cubic-bezier(.22,.61,.36,1) infinite, gvFlick 1.2s steps(1) infinite; animation-delay: 0s, var(--d); }
.gv-app small { font: 400 9.5px var(--hx-mono); letter-spacing: .06em; text-transform: uppercase; color: rgba(252,247,235,.6); }
.gv-app i { height: 4px; border-radius: 4px; background: rgba(252,247,235,.3); } .gv-app i + i { width: 60%; }
@keyframes gvApp {
  0% { left: var(--x); top: var(--y); width: 36%; height: 44%; transform: rotate(var(--r)); }
  18% { transform: rotate(calc(var(--r) * -1)) translate(4px, -3px); }
  36% { left: var(--x); top: var(--y); width: 36%; height: 44%; transform: rotate(var(--r)); }
  50%, 88% { left: var(--gx); top: 28%; width: 20%; height: 40%; transform: none; border-color: rgba(255,95,54,.55); }
  100% { left: var(--x); top: var(--y); width: 36%; height: 44%; transform: rotate(var(--r)); } }
@keyframes gvFlick { 0% { filter: brightness(1.35); } 50% { filter: brightness(.8); } }
.gv-t3-line { position: absolute; left: 14%; right: 14%; top: 48%; height: 2px; z-index: 0; }
.gv-t3-line i { position: absolute; inset: 0; background: var(--hx-coral); box-shadow: 0 0 8px rgba(255,95,54,.6); transform-origin: left; animation: gvLink var(--T) ease infinite; }
.gv-pulse--t3 { top: 48%; z-index: 9; }
.gv-t3-cursor { position: absolute; z-index: 9; width: 14px; height: 18px; animation: gvT3cur var(--T) steps(1) infinite; }
.gv-t3-cursor svg { width: 100%; height: 100%; } .gv-t3-cursor path { fill: #fcf7eb; stroke: #140c06; stroke-width: 1; }
@keyframes gvT3cur { 0% { left: 30%; top: 30%; opacity: 1; } 8% { left: 62%; top: 24%; } 16% { left: 44%; top: 56%; } 24% { left: 70%; top: 50%; } 32% { left: 36%; top: 40%; } 40%, 100% { opacity: 0; } }

@media (max-width: 899px) { .gv3 { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { .gv-wrap *, .gv-wrap *::after { animation: none !important; transition: none !important; } .gv-wrap [style*="--i"] { opacity: 1 !important; transform: none !important; } }

/* ===== shared: dark step card (scene + text) ===== */
.hx-step-card { border-radius: 28px; background: var(--hx-night); color: #fcf7eb; overflow: hidden; box-shadow: 0 40px 90px -40px rgba(14,8,4,.65); }
.hx-step-card-visual { position: relative; height: clamp(150px, 20vh, 200px); background: radial-gradient(80% 120% at 70% 0%, rgba(255,95,54,.25), transparent 60%), #140c06; border-bottom: 1px solid var(--hx-line); display: grid; place-items: center; }
.hx-step-card-ico { width: 64px; height: 64px; border-radius: 18px; display: grid; place-items: center; color: var(--hx-coral); background: rgba(255,95,54,.12); } .hx-step-card-ico svg { width: 32px; height: 32px; }
.hx-step-card-text { padding: 24px 28px 26px; }
.hx-step-card h3 { margin: 8px 0 8px; font-size: clamp(36px, 3.6vw, 54px); font-weight: 500; letter-spacing: -.045em; line-height: 1; color: #fcf7eb; }
.hx-step-card p { margin: 0 0 14px; font-size: 16px; line-height: 1.55; color: rgba(252,247,235,.78); }
.hx-step-card ul { list-style: none; margin: 0 0 18px; padding: 0; display: grid; gap: 7px; }
.hx-step-card li { position: relative; padding-left: 22px; font-size: 14.5px; } .hx-step-card li::before { content: '→'; position: absolute; left: 0; color: var(--hx-coral); }

/* ===== B · progress path ===== */
.hx-pp-track { height: 310vh; position: relative; }
.hx-pp-inner { width: 100%; }
.hx-pp .hx-head { margin-bottom: clamp(20px, 3vh, 36px); } .hx-pp .hx-h2 { font-size: clamp(34px, 4vw, 60px); } .hx-pp .hx-lede { font-size: 17px; }
.hx-pp-rail { position: relative; height: 64px; margin: 0 0 clamp(20px, 3vh, 34px); } /* Bing 2026-11-30: a little less than before */
.hx-pp-line { position: absolute; left: 12.5%; right: 12.5%; top: 50%; height: 6px; margin-top: -3px; border-radius: 6px; background: rgba(42,23,8,.1); overflow: hidden; }
.hx-pp-line i { position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, #ffb199, var(--hx-coral)); transform-origin: left; transform: scaleX(var(--p, 0)); box-shadow: 0 0 18px rgba(255,95,54,.6); }
.hx-pp-head { position: absolute; top: 50%; left: calc(12.5% + var(--p, 0) * 75%); width: 18px; height: 18px; margin: -9px 0 0 -9px; border-radius: 50%; background: #fff; border: 4px solid var(--hx-coral); box-shadow: 0 0 0 8px rgba(255,95,54,.18), 0 0 24px rgba(255,95,54,.8); z-index: 2; }
.hx-pp-node { position: absolute; top: 50%; width: 56px; height: 56px; margin: -28px 0 0 -28px; border-radius: 18px; display: grid; place-items: center; background: #fff; color: rgba(42,23,8,.35); border: 1px solid rgba(42,23,8,.1); z-index: 1; transition: background .3s, color .3s, transform .3s, box-shadow .3s; }
.hx-pp-node svg { width: 26px; height: 26px; }
.hx-pp-node.on { background: var(--hx-coral); color: #2a1300; border-color: transparent; animation: hxPop .6s cubic-bezier(.34,1.56,.64,1); }
.hx-pp-node.cur { box-shadow: 0 0 0 10px rgba(255,95,54,.18), 0 18px 40px -12px rgba(255,95,54,.8); transform: scale(1.12); }
@keyframes hxPop { 0% { transform: scale(.6); } 60% { transform: scale(1.25); } 100% { transform: scale(1); } }
.hx-pp-cards { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; align-items: stretch; } /* equal heights */
.hx-pp-card { display: flex; flex-direction: column; } .hx-pp-card .hx-textlink { margin-top: auto; align-self: flex-start; }
.hx-pp-card { padding: 22px 22px 22px; border-radius: 24px; background: #fff; border: 1px solid rgba(42,23,8,.08); transition: opacity .6s ease, transform .7s cubic-bezier(.22,.61,.36,1), background .5s ease, color .5s ease, box-shadow .5s ease; }
.hx-pp-card h3 { margin: 6px 0 8px; font-size: clamp(34px, 2.9vw, 42px); font-weight: 500; letter-spacing: -.04em; line-height: 1.02; /* bigger (Bing 2026-12-07; was 30px) */ color: inherit; }
.hx-pp-card p { margin: 0 0 12px; font-size: 14.5px; line-height: 1.5; color: var(--hx-muted); }
.hx-pp-card ul { list-style: none; margin: 0 0 14px; padding: 0; display: grid; gap: 6px; } .hx-pp-card li { position: relative; padding-left: 20px; font-size: 13.5px; } .hx-pp-card li::before { content: '→'; position: absolute; left: 0; color: var(--hx-coral); }
.hx-pp.armed .hx-pp-card { opacity: .35; transform: translateY(12px); }
.hx-pp.armed .hx-pp-card.on { opacity: 1; transform: none; }
.hx-pp.armed .hx-pp-card.cur { background: var(--hx-night); color: #fcf7eb; transform: none; box-shadow: 0 40px 80px -30px rgba(14,8,4,.6), 0 0 0 1px rgba(255,95,54,.4); }
.hx-pp-card.cur p { color: rgba(252,247,235,.78); }


/* ===== B1 · live scene inside the active card ===== */
.hx-pp-scene { position: relative; height: 150px; margin: -8px -8px 16px; border-radius: 18px; overflow: hidden; background: #f4eee2; transition: background .5s ease; }
.hx-pp-card.cur .hx-pp-scene { background: radial-gradient(80% 120% at 70% 0%, rgba(255,95,54,.28), transparent 60%), #1a1008; }
.hx-pp-scene > .hx-scene { animation: hxSceneIn .6s ease both; }
@keyframes hxSceneIn { from { opacity: 0; } }
.hx-pp-scene-idle { position: absolute; inset: 0; display: grid; place-items: center; color: rgba(42,23,8,.22); animation: hxSceneIn .5s ease both; }
.hx-pp-scene-idle svg { width: 40px; height: 40px; }
@keyframes hxSceneOpen { from { height: 0; opacity: 0; margin-bottom: 0; } }
.hx-pp-scene .hx-radar { width: 118px; height: 118px; } .hx-pp-scene .hx-scan-legend { right: 10px; bottom: 8px; font-size: 9.5px; }
.hx-pp-scene .hx-scene--build svg { width: 92%; } .hx-pp-scene .hx-build-labels { font-size: 9px; bottom: 6px; }
.hx-pp-scene .hx-run-kpis { left: 12px; top: 12px; font-size: 9.5px; } .hx-pp-scene .hx-run-kpis span { padding: 4px 7px; }

/* phones and reduced motion: the stacked list */
@media (max-width: 899px) {
  .hx-pp-track { height: auto; }
  .hx-pp .hx-ladder-sticky { display: none; }
  .hx-pp { padding: clamp(80px, 12vw, 120px) 0; }
}
@media (min-width: 900px) { .hx-pp .hx-ladder-mobile { display: none; } }
@media (prefers-reduced-motion: reduce) {
  .hx-pp-track { height: auto; } .hx-pp .hx-ladder-sticky { display: none; }
  .hx-pp .hx-ladder-mobile { display: grid; gap: 12px; } .hx-pp { padding: 100px 0; }
  .hx-pp-scene { animation: none !important; }
}




/* ===== details only on the selected card: drop-down ===== */
.hx-pp-more > div { display: flex; flex-direction: column; }
/* settled (after scrolling past Run): no pin, all four cards unfold one after another */
.hx-pp.is-settled .hx-pp-track { height: auto; }
.hx-pp.is-settled .hx-ladder-sticky { position: relative; top: auto; height: auto; min-height: 100vh; padding-top: clamp(40px, 6vh, 80px); padding-bottom: clamp(130px, 17vh, 190px); } /* Bing 2026-11-30: more space above the next section (~100px visible) */
.hx-pp.is-settled .hx-pp-more { grid-template-rows: 1fr; opacity: 1; transition-delay: calc((3 - var(--i, 0)) * 120ms); /* right to left: Run → Learn (Bing 2026-11-30) */ }
.hx-pp.is-settled .hx-pp-card { opacity: 1; transform: none; }
.hx-pp.is-settled .hx-pp-cards { align-items: stretch; } /* equal heights in the overview */
/* Bing 2026-11-30: in the overview all four cards turn dark (one after another) with their live scenes */
.hx-pp.is-settled .hx-pp-card { background: var(--hx-night); color: #fcf7eb; border-color: transparent; box-shadow: 0 40px 80px -30px rgba(14,8,4,.6), 0 0 0 1px rgba(255,95,54,.25); transition-delay: calc((3 - var(--i, 0)) * 120ms); /* right to left: Run → Learn (Bing 2026-11-30) */ }
.hx-pp.is-settled .hx-pp-card p { color: rgba(252,247,235,.78); }
.hx-pp.is-settled .hx-pp-scene { background: radial-gradient(80% 120% at 70% 0%, rgba(255,95,54,.28), transparent 60%), #1a1008; transition-delay: calc((3 - var(--i, 0)) * 120ms); /* right to left: Run → Learn (Bing 2026-11-30) */ }
/* text folds open under the title; block anchored at the top so nothing re-centres */
.hx-pp--drop .hx-ladder-sticky { align-items: flex-start; padding-top: clamp(64px, 9vh, 110px); }
.hx-pp--drop .hx-pp-cards { align-items: start; }
.hx-pp--drop .hx-pp-more { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .6s cubic-bezier(.22,.61,.36,1), opacity .45s ease; }
.hx-pp--drop .hx-pp-more > div { overflow: hidden; min-height: 0; }
.hx-pp--drop .hx-pp-card.cur .hx-pp-more { grid-template-rows: 1fr; opacity: 1; }
.hx-pp--drop .hx-pp-card h3 { margin-bottom: 4px; }
@media (prefers-reduced-motion: reduce) { .hx-pp--drop .hx-pp-more { transition: none !important; } }

/* ===== placeholders (inactive cards) ===== */
.hx-pp-scene-idle { color: var(--hx-ink); }
/* still frame */
.ph1 { position: absolute; inset: 0; display: grid; place-items: center; }
.ph1 svg { width: 86%; height: 78%; }
.ph1--learn { align-content: center; justify-items: start; gap: 9px; padding: 0 16px; }
.ph1-prompt { display: flex; flex-wrap: wrap; gap: 4px; align-items: center; padding: 7px 9px; border-radius: 10px; background: #fff; border: 1px solid rgba(42,23,8,.1); font-size: 11.5px; color: rgba(42,23,8,.7); }
.ph1-prompt em { font-style: normal; margin-right: 2px; }
.ph1-prompt i { font-style: normal; font-size: 9.5px; padding: 1px 6px; border-radius: 999px; background: rgba(255,95,54,.18); color: #c2421c; }
.ph1-lines { display: grid; gap: 5px; width: 80%; } .ph1-lines b { height: 5px; border-radius: 5px; background: rgba(42,23,8,.14); } .ph1-lines b:nth-child(2) { width: 82%; } .ph1-lines b:nth-child(3) { width: 64%; }
.ph1-radar { position: relative; width: 104px; height: 104px; border-radius: 50%; border: 1px solid rgba(42,23,8,.16); background: repeating-radial-gradient(circle, transparent 0 17px, rgba(42,23,8,.09) 17px 18px), conic-gradient(from 20deg, rgba(255,95,54,.16), transparent 22%); }
.ph1-radar b { position: absolute; width: 8px; height: 8px; margin: -4px; border-radius: 50%; background: rgba(42,23,8,.3); } .ph1-radar b.c { background: var(--hx-coral); }
.ph1 .w { fill: none; stroke: rgba(42,23,8,.16); stroke-width: 2; } .ph1 .w.hot { stroke: rgba(255,95,54,.55); stroke-dasharray: 60 400; }
.ph1 .n { fill: #fff; stroke: rgba(42,23,8,.3); stroke-width: 2; } .ph1 .n.end { stroke: #4c693a; }
.ph1 .l { fill: none; stroke: var(--hx-coral); stroke-width: 2.5; vector-effect: non-scaling-stroke; } .ph1 .a { fill: rgba(255,95,54,.1); }

/* ===== Learn scene: better prompt (6 s loop; the card scene is ~280 × 150) ===== */
/* 2 · better prompt */
.hx-l2 { width: 88%; display: grid; gap: 10px; }
.hx-l2-prompt { display: flex; flex-wrap: wrap; align-items: center; gap: 5px; padding: 8px 10px; border-radius: 12px; background: rgba(252,247,235,.08); border: 1px solid rgba(252,247,235,.18); font-size: 12.5px; color: #fcf7eb; }
.hx-l2-prompt .hx-mono { font-size: 9px; color: rgba(252,247,235,.5); margin-right: 2px; }
.hx-l2-prompt em { font-style: normal; }
.hx-l2-prompt i { font-style: normal; font-size: 10.5px; padding: 2px 7px; border-radius: 999px; background: var(--hx-coral); color: #2a1300; opacity: 0; transform: translateY(-8px) scale(.7); animation: hxL2Chip 6s cubic-bezier(.34,1.56,.64,1) infinite; }
.hx-l2-prompt i.c2 { animation-delay: .25s; } .hx-l2-prompt i.c3 { animation-delay: .5s; }
@keyframes hxL2Chip { 0%, 38% { opacity: 0; transform: translateY(-8px) scale(.7); } 46%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
.hx-l2-out { position: relative; display: grid; grid-template-columns: 1fr auto; gap: 10px; align-items: center; }
.hx-l2-lines { display: grid; gap: 5px; }
.hx-l2-lines b { display: block; height: 6px; border-radius: 6px; background: rgba(252,247,235,.45); transform-origin: left; }
.hx-l2-lines b:nth-child(1) { animation: hxL2a 6s infinite; } .hx-l2-lines b:nth-child(2) { animation: hxL2b 6s infinite; } .hx-l2-lines b:nth-child(3) { animation: hxL2c 6s infinite; }
@keyframes hxL2a { 0%, 6% { transform: scaleX(0); } 14%, 40% { transform: scaleX(.35); background: rgba(255,120,90,.5); } 58%, 92% { transform: scaleX(1); background: rgba(252,247,235,.75); } 100% { transform: scaleX(0); } }
@keyframes hxL2b { 0%, 50% { transform: scaleX(0); } 64%, 92% { transform: scaleX(.85); background: rgba(252,247,235,.6); } 100% { transform: scaleX(0); } }
@keyframes hxL2c { 0%, 56% { transform: scaleX(0); } 70%, 92% { transform: scaleX(.7); background: rgba(252,247,235,.5); } 100% { transform: scaleX(0); } }
.hx-l2-score { grid-column: 2; grid-row: 1; padding: 4px 9px; border-radius: 999px; font-size: 11px; font-weight: 500; opacity: 0; }
.hx-l2-score.bad { background: rgba(255,95,54,.2); color: #ff8a6a; animation: hxL2bad 6s infinite; }
.hx-l2-score.good { background: rgba(127,212,155,.18); color: #7fd49b; animation: hxL2good 6s infinite; }
@keyframes hxL2bad { 0%, 12% { opacity: 0; } 18%, 40% { opacity: 1; } 46%, 100% { opacity: 0; } }
@keyframes hxL2good { 0%, 66% { opacity: 0; transform: scale(.7); } 74%, 92% { opacity: 1; transform: none; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .hx-l2 * { animation: none !important; } .hx-l2-score.bad, .hx-l2-prompt i { opacity: 1 !important; transform: none !important; } .hx-l2-lines b { transform: scaleX(1) !important; } }

.hx-pp-scene .hx-scene--learn { padding: 0; align-items: center; }
`;

const LOOK_CSS = `
/* ===== Look C "coral + paper" (chosen by Bing 2026-11-25) ===== */
.hx-hero[data-look="c"] { min-height: min(92vh, 860px); padding: clamp(120px, 15vh, 170px) 0 clamp(60px, 8vh, 100px); background: linear-gradient(90deg, #ff9166 0%, var(--intigris-coral) 44%, var(--intigris-coral-700) 80%, #9e300d 100%); }
/* Bing 2026-11-25: hero ends like the Salesforce hero: a little darker toward the bottom (same overlay
   as Hero.jsx 'Deepen toward bottom-right') and rounded bottom corners on the light page; the first
   section ('How we AI-ify', light) starts cleanly below it: no sheet falling over the hero. */
.hx-hero[data-look="c"] { border-radius: 0 0 clamp(24px, 4vw, 56px) clamp(24px, 4vw, 56px); }
.hx-hero[data-look="c"]::after { content: ''; position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background: linear-gradient(180deg, rgba(64,35,1,0) 40%, rgba(64,35,1,.28) 100%); }
.hx-root > .hx-sheet:first-child { margin-top: 0; border-radius: 0; box-shadow: none; background: var(--intigris-off-white); }
.hx-hero[data-look="c"] .hx-h1 { color: var(--intigris-off-white); }
.hx-hero[data-look="c"] .hx-scramble-live { background: none; -webkit-background-clip: border-box; background-clip: border-box; color: var(--intigris-dark-brown); }
.hx-hero[data-look="c"] .hx-eyebrow { color: var(--intigris-dark-brown); }
.hx-hero[data-look="c"] .hx-eyebrow > i { background: var(--intigris-dark-brown); box-shadow: none; }
.hx-hero[data-look="c"] .hx-hero-lede { color: rgba(252,247,235,.94); }
.hx-hero[data-look="c"] .hx-btn--glow { background: var(--intigris-off-white); color: var(--intigris-dark-brown); box-shadow: 0 14px 34px -14px rgba(64,35,1,.5); }
.hx-hero[data-look="c"] .hx-btn--glow:hover { background: #fff; box-shadow: 0 18px 40px -14px rgba(64,35,1,.6); }
.hx-hero[data-look="c"] .hx-btn--ghost { background: rgba(252,247,235,.12); border-color: rgba(252,247,235,.5); }
.hx-hero[data-look="c"] .hx-grid-bg { background-image: linear-gradient(rgba(252,247,235,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(252,247,235,.08) 1px, transparent 1px); }

/* Same anchor as the Salesforce hero (Bing 2026-11-25: the selector must sit at the same height on both):
   headline starts at --hero-y0 from the top, same size as .display-stack, selector right below it. */
.hx-hero[data-look="c"] { align-items: flex-start; }
.hx-hero[data-look="c"] .hx-hero-inner { align-items: start; }
.hx-hero[data-look="c"] .hx-hero-copy { gap: 0; }
.hx-hero[data-look="c"] .hx-h1 { font-size: clamp(44px, 7.4vw, 116px); line-height: .98; letter-spacing: -0.028em; }
.hx-hero[data-look="c"] .hx-mask { margin-bottom: -.08em; width: max-content; }
.hx-hero[data-look="c"] .hx-hero-lede { margin-top: 28px; }
/* hero CTAs + checks, layout V8 (Bing 2026-12-01): switcher above the title, buttons under the lede,
   checks stacked under the console; switcher height/spacing match the Salesforce hero in Hero.jsx */
.hx-hero[data-look="c"] { padding-top: clamp(130px, 19vh, 210px); }
.hx-hero[data-look="c"] .hx-mode { margin-top: 0; margin-bottom: clamp(38px, 6.5vh, 72px); }
.hx-hero[data-look="c"] .hx-hero-side { align-self: start; margin-top: clamp(28px, 5vh, 52px); }
.hx-hero[data-look="c"] .hx-hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.hx-hero[data-look="c"] .hx-btn--ghost { color: var(--intigris-off-white); }
.hx-hero[data-look="c"] .hx-btn--ghost:hover { background: rgba(252,247,235,.22); }
.hx-checks { list-style: none; margin: 8px 0 0; padding: 0; display: flex; flex-direction: column; gap: 12px; position: relative; z-index: 2; color: var(--intigris-off-white); }
.hx-checks li { display: inline-flex; align-items: center; gap: 9px; font-size: 15px; font-weight: 500; }
.hx-checks-ico { display: inline-grid; place-items: center; flex: none; width: 32px; height: 32px; padding: 7px; border-radius: 10px; background: rgba(252,247,235,.16); border: 1px solid rgba(252,247,235,.3); color: var(--intigris-off-white); }
.hx-checks-ico svg { width: 100%; height: 100%; }

.hx-hero[data-look="c"] .hx-hero-inner { grid-template-columns: minmax(0, 1fr) min(340px, 28vw); }

/* paper console + stats */
.hx-hero[data-look="c"] .hx-console { background: var(--intigris-off-white); border-color: rgba(64,35,1,.08); box-shadow: 0 40px 80px -30px rgba(64,35,1,.55); backdrop-filter: none; }
.hx-hero[data-look="c"] .hx-console::after { background: conic-gradient(from var(--hx-angle, 0deg), transparent 0 70%, rgba(255,95,54,.9) 82%, transparent 92%); }
.hx-hero[data-look="c"] .hx-console-top, .hx-hero[data-look="c"] .hx-console-foot { border-color: rgba(64,35,1,.08); color: rgba(64,35,1,.55); }
.hx-hero[data-look="c"] .hx-dots i { background: rgba(64,35,1,.15); }
.hx-hero[data-look="c"] .hx-live { color: #3f8a55; } .hx-hero[data-look="c"] .hx-live i { background: #3f8a55; box-shadow: none; }
.hx-hero[data-look="c"] .hx-cl b { color: var(--intigris-dark-brown); }
.hx-hero[data-look="c"] .hx-cl small { color: rgba(64,35,1,.6); }
.hx-hero[data-look="c"] .hx-cl-ico { background: rgba(64,35,1,.06); color: rgba(64,35,1,.5); }
.hx-hero[data-look="c"] .hx-cl--done .hx-cl-ico { background: rgba(76,105,58,.14); color: #4c693a; }
.hx-hero[data-look="c"] .hx-cl-bar { background: rgba(64,35,1,.08); }
.hx-hero[data-look="c"] .hx-hero-stats > div { background: var(--intigris-off-white); border-color: transparent; box-shadow: 0 20px 40px -24px rgba(64,35,1,.5); backdrop-filter: none; }
.hx-hero[data-look="c"] .hx-hero-stats b { color: var(--intigris-dark-brown); }
.hx-hero[data-look="c"] .hx-hero-stats span { color: rgba(64,35,1,.65); }

/* floating agents (no labels): small glossy discs with a bot glyph, softly bobbing */
.hx-agent { position: absolute; z-index: 1; width: calc(60px * var(--s, 1)); height: calc(60px * var(--s, 1)); margin: calc(-30px * var(--s, 1)); border-radius: 50%; display: grid; place-items: center; color: var(--intigris-dark-brown);
  background: radial-gradient(120% 120% at 30% 20%, #ffffff, rgba(252,247,235,.92) 48%, rgba(241,228,204,.85) 100%);
  border: 1px solid rgba(255,255,255,.85); box-shadow: inset 0 1px 0 #fff, inset 0 -3px 6px rgba(64,35,1,.08), 0 14px 30px -12px rgba(64,35,1,.6);
  animation: hxBob 7s ease-in-out infinite; animation-delay: var(--d, 0s); pointer-events: none; }
.hx-agent svg { width: 52%; height: 52%; }
.hx-agent > i { position: absolute; right: 6%; top: 6%; width: 11px; height: 11px; border-radius: 50%; background: #3fae62; border: 2px solid #fff; }
.hx-agent.is-busy > i { background: var(--intigris-coral); animation: hxPulse 1.2s ease-in-out infinite; }
@keyframes hxBob { 0%,100% { transform: translateY(0) rotate(-3deg); } 50% { transform: translateY(-12px) rotate(3deg); } }

/* glossy selector (same values as .mode-toggle in Hero.jsx) */
.hx-hero[data-look="c"] .hx-mode { padding: 5px; background: linear-gradient(180deg, rgba(252,247,235,.32), rgba(252,247,235,.12)); border: 1px solid rgba(252,247,235,.5);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.6), inset 0 -1px 0 rgba(64,35,1,.08), 0 14px 34px -14px rgba(64,35,1,.5); -webkit-backdrop-filter: blur(16px) saturate(1.4); backdrop-filter: blur(16px) saturate(1.4); }
.hx-hero[data-look="c"] .hx-mode button { color: var(--intigris-off-white); font-size: 15px; padding: 13px clamp(18px, 3vw, 32px); text-shadow: 0 1px 2px rgba(64,35,1,.18); transition: color 300ms var(--ease-out); }
.hx-hero[data-look="c"] .hx-mode button.on { color: var(--intigris-dark-brown); text-shadow: none; }
.hx-hero[data-look="c"] .hx-mode[data-mode="salesforce"] button.on { color: #fff; }
.hx-hero[data-look="c"] .hx-mode-thumb { overflow: hidden; background: linear-gradient(180deg, #ffffff 0%, #fcf7eb 55%, #f1e4cc 100%); box-shadow: inset 0 1px 0 #fff, inset 0 -2px 4px rgba(64,35,1,.08), 0 6px 18px -6px rgba(64,35,1,.5);
  transition: transform 420ms cubic-bezier(.22,.61,.36,1), background 420ms var(--ease-out), box-shadow 420ms var(--ease-out); }
.hx-hero[data-look="c"] .hx-mode-thumb::after { content: ''; position: absolute; left: 8%; right: 8%; top: 2px; height: 45%; border-radius: 999px; background: linear-gradient(180deg, rgba(255,255,255,.85), rgba(255,255,255,0)); }
.hx-hero[data-look="c"] .hx-mode[data-mode="salesforce"] .hx-mode-thumb { transform: translateX(100%); background: linear-gradient(180deg, #4cc3f0 0%, #00A1E0 55%, #0088c0 100%); box-shadow: inset 0 1px 0 rgba(255,255,255,.55), 0 6px 18px -6px rgba(0,120,180,.65); }
/* AI-ify scan page hero: same coral look, shorter, no selector */
.hx-hero--page[data-look="c"] { min-height: min(80vh, 760px); padding-bottom: clamp(90px, 12vh, 140px); }
.hx-hero--page[data-look="c"] .hx-h1 { font-size: clamp(44px, 6.4vw, 104px); }
.hx-hero--page[data-look="c"] .hx-scan-eyebrow { margin-bottom: 26px; }
.hx-hero--page[data-look="c"] .hx-hero-side { align-self: end; margin-top: 0; }
@media (max-width: 760px) { .hx-hero--page .hx-line { white-space: normal; } .hx-hero--page[data-look="c"] .hx-mask { width: auto; } }
/* arriving (switched from Salesforce): hidden until the GSAP intro takes over, so there is no one-frame flash */
.hx-hero.is-arriving .hx-h1 .hx-line { transform: translateY(110%); }
.hx-hero.is-arriving .hx-hero-lede, .hx-hero.is-arriving .hx-hero-ctas .hx-btn, .hx-hero.is-arriving .hx-console, .hx-hero.is-arriving .hx-checks li, .hx-hero.is-arriving .hx-agent { opacity: 0; }
.hx-hero.hx-intro .hx-btn, .hx-hero.hx-intro .hx-console, .hx-hero.hx-intro .hx-checks li { transition: none !important; }
.hx-hero.hx-intro .hx-console { will-change: transform, opacity; }
@media (prefers-reduced-motion: reduce) { .hx-hero.is-arriving .hx-h1 .hx-line { transform: none; } .hx-hero.is-arriving .hx-hero-lede, .hx-hero.is-arriving .hx-hero-ctas .hx-btn, .hx-hero.is-arriving .hx-console, .hx-hero.is-arriving .hx-checks li, .hx-hero.is-arriving .hx-agent { opacity: 1; } }
/* leaving (selector clicked): headline slides up out of its mask, console + intro + agents fade (apps/index.jsx) */
.hx-hero.is-leaving .hx-line { transform: translateY(-110%) !important; transition: transform 300ms cubic-bezier(.55,.06,.68,.19); }
.hx-hero.is-leaving .hx-line + .hx-line, .hx-hero.is-leaving .hx-mask + .hx-mask .hx-line { transition-delay: 40ms; }
.hx-hero.is-leaving .hx-console, .hx-hero.is-leaving .hx-hero-lede { opacity: 0 !important; transform: translateY(14px) scale(.98) !important; transition: opacity 260ms ease-in, transform 260ms ease-in; }
.hx-hero.is-leaving .hx-agent { opacity: 0; transform: scale(.4); transition: opacity 240ms ease-in, transform 240ms ease-in; animation: none; }
.hx-hero.is-leaving .hx-canvas { opacity: 0; transition: opacity 300ms ease-in; }
@keyframes hxThumbIn { from { transform: translateX(100%); background: #00A1E0; } to { transform: translateX(0); } }
@media (max-width: 899px) { .hx-agent { display: none; } }
@media (prefers-reduced-motion: reduce) { .hx-agent, .hx-hero[data-look="c"] .hx-mode-thumb.arrive { animation: none !important; } }
/* phones/tablets (fix 2026-12-01): LOOK_CSS comes after HX_CSS, so its desktop grid beat the one-column rule there */
@media (max-width: 1100px) {
  .hx-hero[data-look="c"] .hx-hero-inner { grid-template-columns: 1fr; }
  .hx-hero[data-look="c"] .hx-hero-side { margin-top: 8px; width: 100%; max-width: 560px; }
}
@media (max-width: 560px) {
  .hx-hero[data-look="c"] .hx-hero-ctas .hx-btn { flex: 1 1 100%; justify-content: center; }
}
`;

const HX_CSS = `
.hx-hero, .hx-root {
  --hx-night: #0e0804; --hx-card: rgba(252,247,235,.045); --hx-line: rgba(252,247,235,.12);
  --hx-coral: #ff5f36; --hx-blue: #9ab8e2; --hx-paper: #fbf8f2; --hx-paper-2: #f3ede0; --hx-ink: #2a1708; --hx-muted: rgba(42,23,8,.66);
  --hx-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
}
.hx-mono { font-family: var(--hx-mono); font-size: 11.5px; letter-spacing: .06em; text-transform: uppercase; }
.hx-arrow { display: inline-block; transition: transform .3s var(--ease-out); }
.hx-btn:hover .hx-arrow, .hx-textlink:hover .hx-arrow, .hx-entry:hover .hx-arrow { transform: translateX(4px); }

/* buttons */
.hx-btn { position: relative; display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 24px; border-radius: 999px; border: 0; font: inherit; font-size: 15.5px; font-weight: 500; cursor: pointer; text-decoration: none; transition: transform .3s var(--ease-out), box-shadow .3s var(--ease-out), background .3s, color .3s, border-color .3s; }
.hx-btn:focus-visible { outline: none; box-shadow: var(--focus-ring); }
.hx-btn--glow { background: var(--hx-coral); color: #2a1300; box-shadow: 0 14px 40px -12px rgba(255,95,54,.7); }
.hx-btn--glow:hover { transform: translateY(-2px); box-shadow: 0 0 0 6px rgba(255,95,54,.16), 0 20px 50px -12px rgba(255,95,54,.85); }
.hx-btn--ghost { background: rgba(252,247,235,.06); color: #fcf7eb; border: 1px solid rgba(252,247,235,.22); backdrop-filter: blur(10px); }
.hx-btn--ghost:hover { background: rgba(252,247,235,.14); }
.hx-btn--line { background: transparent; color: var(--hx-ink); border: 1.5px solid rgba(42,23,8,.22); }
.hx-btn--line:hover { border-color: var(--hx-ink); background: var(--hx-ink); color: #fcf7eb; }
.hx-btn--dark { background: var(--hx-ink); color: #fcf7eb; }
.hx-btn--dark:hover { transform: translateY(-2px); }
.hx-textlink { background: none; border: 0; padding: 0 0 3px; font: inherit; font-weight: 500; color: inherit; cursor: pointer; border-bottom: 1.5px solid var(--hx-coral); display: inline-flex; gap: 8px; }

/* eyebrow + headings */
.hx-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-family: var(--hx-mono); font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--hx-coral); }
.hx-eyebrow > i { width: 8px; height: 8px; border-radius: 2px; background: var(--hx-coral); box-shadow: 0 0 12px var(--hx-coral); }
.hx-eyebrow--live > i { border-radius: 99px; animation: hxPulse 1.8s ease-in-out infinite; }
@keyframes hxPulse { 0%,100% { opacity: 1; } 50% { opacity: .35; } }
.hx-head { display: flex; flex-direction: column; gap: 18px; margin-bottom: clamp(32px, 4.5vw, 56px); max-width: 900px; }
.hx-head--c { align-items: center; text-align: center; margin-left: auto; margin-right: auto; }
.hx-h2 { margin: 0; font-size: clamp(38px, 5.4vw, 80px); font-weight: 500; letter-spacing: -.045em; line-height: 1; text-wrap: balance; }
/* solid coral (a background-clip gradient disappears once SplitText wraps the words) */
.hx-h2 em { font-style: normal; color: var(--hx-coral); }
.hx-lede { margin: 0; max-width: 620px; font-size: 18.5px; line-height: 1.55; }

/* sheets: each section slides over the previous one with rounded corners */
.hx-sheet { position: relative; border-radius: clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px) 0 0; margin-top: calc(-1 * clamp(28px, 4vw, 56px)); padding: clamp(96px, 11vw, 160px) 0 clamp(96px, 11vw, 150px); overflow-x: clip; }
.hx-dark { background: var(--hx-night); color: #fcf7eb; }
.hx-dark .hx-lede { color: rgba(252,247,235,.72); }
.hx-dark .hx-h2 { color: #fcf7eb; }
.hx-light { background: var(--hx-paper); color: var(--hx-ink); box-shadow: 0 -30px 60px -30px rgba(14,8,4,.35); }
.hx-light--2 { background: var(--hx-paper-2); }
.hx-light .hx-lede { color: var(--hx-muted); }
.hx-light .hx-h2 { color: var(--hx-ink); }

/* spotlight cards */
.hx-spot { position: relative; isolation: isolate; }
.hx-spot::before { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1; opacity: 0; transition: opacity .3s; background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.14), transparent 60%); }
.hx-spot:hover::before { opacity: 1; }

/* ===================== HERO ===================== */
.hx-hero { position: relative; z-index: 0; min-height: max(100vh, 760px); background: radial-gradient(120% 90% at 80% 0%, #2a1608 0%, var(--hx-night) 55%); color: #fcf7eb; overflow: hidden; display: flex; align-items: center; padding: 140px 0 140px; }
.hx-canvas { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 0; }
.hx-grid-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; background-image: linear-gradient(rgba(252,247,235,.05) 1px, transparent 1px), linear-gradient(90deg, rgba(252,247,235,.05) 1px, transparent 1px); background-size: 64px 64px; -webkit-mask-image: radial-gradient(ellipse at 60% 40%, #000 0%, transparent 70%); mask-image: radial-gradient(ellipse at 60% 40%, #000 0%, transparent 70%); }
.hx-aurora { position: absolute; inset: -20%; z-index: 0; filter: blur(80px); opacity: .7; pointer-events: none; }
.hx-aurora i { position: absolute; border-radius: 50%; }
.hx-aurora i:nth-child(1) { width: 46vw; height: 46vw; left: 48%; top: 6%; background: radial-gradient(circle, rgba(255,95,54,.5), transparent 65%); animation: hxDrift 18s ease-in-out infinite; }
.hx-aurora i:nth-child(2) { width: 38vw; height: 38vw; left: 62%; top: 40%; background: radial-gradient(circle, rgba(154,184,226,.3), transparent 65%); animation: hxDrift 22s ease-in-out infinite reverse; }
.hx-aurora i:nth-child(3) { width: 30vw; height: 30vw; left: 10%; top: 55%; background: radial-gradient(circle, rgba(108,42,5,.6), transparent 65%); animation: hxDrift 26s ease-in-out infinite; }
@keyframes hxDrift { 0%,100% { transform: translate(0,0) scale(1); } 50% { transform: translate(-6%, 5%) scale(1.12); } }
.hx-hero-inner { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, .9fr); gap: clamp(32px, 5vw, 80px); align-items: center; width: 100%; }
.hx-hero-copy { display: flex; flex-direction: column; gap: 26px; align-items: flex-start; }
.hx-h1 { color: #fcf7eb; margin: 0; font-size: clamp(50px, 6.3vw, 112px); font-weight: 500; letter-spacing: -.055em; line-height: .94; }
.hx-mask { display: block; overflow: hidden; padding-bottom: .08em; }
.hx-line { display: block; white-space: nowrap; }
.hx-scramble { position: relative; display: inline-block; }
.hx-scramble-ghost { visibility: hidden; display: inline-grid; padding-right: .06em; }
.hx-scramble-ghost > span { grid-area: 1 / 1; white-space: nowrap; }
.hx-scramble-live { position: absolute; left: 0; top: 0; white-space: nowrap; background: linear-gradient(100deg, var(--hx-coral), #ffb199 60%, #f4d6c8); -webkit-background-clip: text; background-clip: text; color: transparent; }
.hx-scramble-live b { font-weight: inherit; }
.hx-hero-lede { margin: 0; max-width: 34em; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.55; color: rgba(252,247,235,.78); }
.hx-mode { position: relative; display: inline-grid; grid-template-columns: 1fr 1fr; padding: 5px; border-radius: 999px; background: rgba(252,247,235,.07); border: 1px solid rgba(252,247,235,.18); backdrop-filter: blur(14px); }
.hx-mode button { position: relative; z-index: 1; background: none; border: 0; font: inherit; font-size: 14.5px; font-weight: 500; padding: 12px 22px; border-radius: 999px; color: rgba(252,247,235,.75); cursor: pointer; transition: color .3s; white-space: nowrap; }
.hx-mode button.on { color: #2a1300; }
.hx-mode button:focus-visible { outline: none; box-shadow: var(--focus-ring); }
.hx-mode-thumb { position: absolute; z-index: 0; top: 5px; bottom: 5px; left: 5px; width: calc(50% - 5px); border-radius: 999px; background: var(--hx-coral); box-shadow: 0 0 24px rgba(255,95,54,.6); transition: transform .45s var(--ease-out); }
.hx-mode[data-mode="salesforce"] .hx-mode-thumb { transform: translateX(100%); }
.hx-hero-ctas { display: flex; flex-wrap: wrap; gap: 12px; }
.hx-hero-side { display: flex; flex-direction: column; gap: 16px; perspective: 1200px; }
.hx-chip { position: absolute; z-index: 1; font-family: var(--hx-mono); font-size: 12px; letter-spacing: .04em; padding: 8px 12px; border-radius: 10px; color: rgba(252,247,235,.8); background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.14); backdrop-filter: blur(8px); animation: hxFloat 9s ease-in-out infinite; pointer-events: none; }
.hx-chip--0 { left: 3%; top: 16%; } .hx-chip--1 { left: 40%; top: 13%; animation-delay: -2s; } .hx-chip--2 { left: 46%; bottom: 12%; animation-delay: -4s; } .hx-chip--3 { right: 3%; top: 15%; animation-delay: -1s; }
.hx-chip--4 { left: 2%; bottom: 14%; animation-delay: -5s; } .hx-chip--5 { right: 2%; bottom: 8%; animation-delay: -3s; } .hx-chip--6 { left: 28%; bottom: 6%; animation-delay: -6s; } .hx-chip--7 { right: 30%; top: 9%; animation-delay: -7s; }
@keyframes hxFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-14px); } }
.hx-scrollcue { position: absolute; z-index: 2; left: 50%; bottom: 76px; width: 24px; height: 38px; margin-left: -12px; border-radius: 99px; border: 1.5px solid rgba(252,247,235,.35); }
.hx-scrollcue i { position: absolute; left: 50%; top: 7px; width: 3px; height: 8px; margin-left: -1.5px; border-radius: 3px; background: var(--hx-coral); animation: hxCue 1.8s ease-in-out infinite; }
@keyframes hxCue { 0% { transform: translateY(0); opacity: 1; } 70% { transform: translateY(14px); opacity: 0; } 100% { opacity: 0; } }

/* agent console */
.hx-console { position: relative; border-radius: 22px; background: linear-gradient(180deg, rgba(36,22,12,.85), rgba(18,11,6,.9)); border: 1px solid rgba(252,247,235,.14); box-shadow: 0 40px 100px -30px rgba(0,0,0,.8), inset 0 1px 0 rgba(252,247,235,.08); backdrop-filter: blur(18px); }
.hx-console::after { content: ''; position: absolute; inset: -1px; border-radius: inherit; padding: 1px; background: conic-gradient(from var(--hx-angle, 0deg), transparent 0 70%, rgba(255,95,54,.9) 82%, transparent 92%); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: hxSpin 6s linear infinite; pointer-events: none; }
@property --hx-angle { syntax: '<angle>'; initial-value: 0deg; inherits: false; }
@keyframes hxSpin { to { --hx-angle: 360deg; } }
.hx-console-top { display: flex; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 1px solid rgba(252,247,235,.08); color: rgba(252,247,235,.65); }
.hx-dots { display: inline-flex; gap: 6px; } .hx-dots i { width: 9px; height: 9px; border-radius: 99px; background: rgba(252,247,235,.18); }
.hx-live { margin-left: auto; display: inline-flex; align-items: center; gap: 6px; font-family: var(--hx-mono); font-size: 11px; text-transform: uppercase; color: #7fd49b; }
.hx-live i { width: 7px; height: 7px; border-radius: 99px; background: #7fd49b; box-shadow: 0 0 10px #7fd49b; animation: hxPulse 1.4s infinite; }
.hx-console-body { padding: 18px; display: grid; gap: 12px; min-height: 250px; align-content: start; }
.hx-cl { display: grid; grid-template-columns: 26px 1fr; gap: 12px; align-items: start; transition: opacity .4s; }
.hx-cl--todo { opacity: .32; }
.hx-cl-ico { width: 26px; height: 26px; border-radius: 8px; display: grid; place-items: center; font-size: 13px; background: rgba(252,247,235,.07); color: rgba(252,247,235,.7); }
.hx-cl--done .hx-cl-ico { background: rgba(127,212,155,.16); color: #7fd49b; }
.hx-cl--hold.hx-cl--busy .hx-cl-ico { background: rgba(255,95,54,.18); }
.hx-cl b { display: block; font-weight: 500; font-size: 15px; color: #fcf7eb; }
.hx-cl small { display: block; margin-top: 2px; font-family: var(--hx-mono); font-size: 11.5px; color: rgba(252,247,235,.55); animation: hxIn .4s var(--ease-out); }
.hx-spin { width: 12px; height: 12px; border-radius: 99px; border: 2px solid rgba(255,95,54,.3); border-top-color: var(--hx-coral); animation: hxRot .8s linear infinite; }
@keyframes hxRot { to { transform: rotate(360deg); } }
@keyframes hxIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: none; } }
.hx-cl-bar { display: block; margin-top: 8px; height: 4px; border-radius: 4px; background: rgba(252,247,235,.08); overflow: hidden; }
.hx-cl-bar i { display: block; height: 100%; width: 0; background: linear-gradient(90deg, var(--hx-coral), #ffb199); animation: hxBar 1.3s ease-out forwards; }
.hx-cl-bar i.full { width: 100%; animation: none; }
@keyframes hxBar { to { width: 100%; } }
.hx-console-foot { display: flex; justify-content: space-between; padding: 12px 18px; border-top: 1px solid rgba(252,247,235,.08); color: rgba(252,247,235,.4); font-size: 10.5px; }
.hx-hero-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.hx-hero-stats > div { padding: 14px 16px; border-radius: 16px; background: rgba(252,247,235,.05); border: 1px solid rgba(252,247,235,.1); backdrop-filter: blur(10px); }
.hx-hero-stats b { display: block; font-size: 28px; font-weight: 500; letter-spacing: -.03em; }
.hx-hero-stats b small { color: var(--hx-coral); font-size: 18px; margin-left: 2px; }
.hx-hero-stats span { font-size: 12.5px; color: rgba(252,247,235,.6); line-height: 1.3; }

/* ===================== 1 · GAP ===================== */
.hx-gap-text { margin: 28px 0 0; max-width: 22ch; font-size: clamp(36px, 5.2vw, 78px); font-weight: 500; letter-spacing: -.04em; line-height: 1.05; }
.hx-gap-text .w { color: #fcf7eb; }
.hx-gap-text .w.hot { color: var(--hx-coral); }
.hx-gap-cards { margin-top: clamp(56px, 7vw, 96px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.hx-gap-card { padding: 30px 28px; border-radius: 26px; background: var(--hx-card); border: 1px solid var(--hx-line); }
.hx-num { color: var(--hx-coral); }
.hx-gap-card h3, .hx-why-item h3 { margin: 18px 0 10px; font-size: 24px; font-weight: 500; letter-spacing: -.025em; color: #fcf7eb; }
.hx-gap-card p, .hx-why-item p { margin: 0; font-size: 15.5px; line-height: 1.6; color: rgba(252,247,235,.66); }

/* ===================== 2 · LADDER ===================== */
.hx-ladder { padding: 0; }
.hx-ladder-track { height: 300vh; position: relative; }
.hx-ladder-sticky { position: sticky; top: 0; height: 100vh; display: flex; align-items: center; }
.hx-ladder-grid { display: grid; grid-template-columns: minmax(0, .95fr) minmax(0, 1.05fr); gap: clamp(32px, 5vw, 80px); align-items: center; width: 100%; }
.hx-ladder .hx-head { margin-bottom: 24px; }
.hx-ladder .hx-h2 { font-size: clamp(36px, 4.2vw, 64px); }
.hx-ladder .hx-lede { font-size: 17px; }
.hx-entry { display: grid; grid-template-columns: auto 1fr auto; gap: 16px; align-items: center; padding: 14px 18px; border-radius: 18px; border: 1.5px dashed rgba(42,23,8,.25); color: var(--hx-ink); text-decoration: none; background: rgba(255,255,255,.55); transition: border-color .3s, background .3s; }
.hx-entry:hover { border-color: var(--hx-coral); background: #fff; }
.hx-entry-n { width: 40px; height: 40px; border-radius: 12px; display: grid; place-items: center; background: var(--hx-ink); color: var(--hx-coral); }
.hx-entry b { display: block; font-weight: 500; font-size: 15px; }
.hx-entry small { display: block; font-size: 13.5px; color: var(--hx-muted); margin-top: 2px; line-height: 1.4; }
.hx-rail { position: relative; margin-top: 24px; display: grid; gap: 2px; padding-left: 28px; }
.hx-rail-line { position: absolute; left: 7px; top: 14px; bottom: 14px; width: 2px; background: rgba(42,23,8,.12); border-radius: 2px; }
.hx-rail-line i { position: absolute; inset: 0; background: linear-gradient(var(--hx-coral), #ffb199); transform-origin: top; transform: scaleY(var(--p, 0)); border-radius: 2px; }
.hx-rail-item { position: relative; display: grid; grid-template-columns: 34px 110px 1fr; align-items: baseline; gap: 10px; text-align: left; padding: 10px 14px; border-radius: 14px; border: 0; background: none; font: inherit; color: rgba(42,23,8,.45); cursor: pointer; transition: background .3s, color .3s; }
.hx-rail-item b { font-size: 22px; font-weight: 500; letter-spacing: -.02em; }
.hx-rail-item small { font-size: 14px; }
.hx-rail-item.on { color: var(--hx-ink); background: #fff; box-shadow: 0 16px 40px -28px rgba(42,23,8,.5); }
.hx-rail-item.past { color: rgba(42,23,8,.7); }
.hx-rail-item.on .hx-mono { color: var(--hx-coral); }
.hx-rail-dot { position: absolute; left: -27px; top: 50%; width: 14px; height: 14px; margin-top: -7px; border-radius: 99px; background: var(--hx-paper); border: 2px solid rgba(42,23,8,.2); transition: all .3s; }
.hx-rail-item.on .hx-rail-dot, .hx-rail-item.past .hx-rail-dot { background: var(--hx-coral); border-color: var(--hx-coral); box-shadow: 0 0 0 5px rgba(255,95,54,.18); }
.hx-stage { border-radius: 32px; background: var(--hx-night); color: #fcf7eb; overflow: hidden; box-shadow: 0 50px 100px -40px rgba(14,8,4,.6); animation: hxStage .6s var(--ease-out); }
@keyframes hxStage { from { opacity: 0; transform: translateY(18px) scale(.985); } to { opacity: 1; transform: none; } }
.hx-stage-visual { position: relative; height: clamp(170px, 24vh, 230px); background: radial-gradient(80% 120% at 70% 0%, rgba(255,95,54,.25), transparent 60%), #140c06; border-bottom: 1px solid var(--hx-line); }
.hx-stage-text { padding: 26px 32px 30px; }
.hx-stage-n { color: var(--hx-coral); }
.hx-stage h3 { color: #fcf7eb; margin: 10px 0 10px; font-size: clamp(42px, 4.6vw, 68px); font-weight: 500; letter-spacing: -.045em; line-height: 1; }
.hx-stage p { margin: 0 0 16px; font-size: 17px; line-height: 1.55; color: rgba(252,247,235,.78); }
.hx-stage ul, .hx-mstep ul { list-style: none; margin: 0 0 20px; padding: 0; display: grid; gap: 8px; }
.hx-stage li, .hx-mstep li { position: relative; padding-left: 24px; font-size: 15px; }
.hx-stage li::before, .hx-mstep li::before { content: '→'; position: absolute; left: 0; color: var(--hx-coral); }
.hx-ladder-mobile { display: none; }
/* scenes */
.hx-scene { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.hx-scene--learn { flex-direction: column; align-items: flex-start; gap: 8px; padding: 24px 36px; justify-content: center; }
.hx-chk { display: inline-flex; align-items: center; gap: 10px; font-size: 14.5px; opacity: 0; animation: hxChk .5s var(--ease-out) forwards; animation-delay: var(--d); }
.hx-chk i { width: 22px; height: 22px; border-radius: 7px; display: grid; place-items: center; font-style: normal; font-size: 12px; background: rgba(127,212,155,.18); color: #7fd49b; }
@keyframes hxChk { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: none; } }
.hx-radar { position: relative; width: 170px; height: 170px; border-radius: 50%; border: 1px solid rgba(252,247,235,.14); background: repeating-radial-gradient(circle, transparent 0 28px, rgba(252,247,235,.07) 28px 29px); overflow: hidden; }
.hx-sweep { position: absolute; inset: 0; border-radius: 50%; background: conic-gradient(from 0deg, rgba(255,95,54,.55), transparent 22%); animation: hxRot 3.2s linear infinite; }
.hx-radar b { position: absolute; width: 9px; height: 9px; margin: -4.5px; border-radius: 99px; background: var(--hx-blue); animation: hxBlip 3.2s ease-in-out infinite; animation-delay: var(--d); }
.hx-radar b:nth-of-type(1), .hx-radar b:nth-of-type(3), .hx-radar b:nth-of-type(5) { background: var(--hx-coral); box-shadow: 0 0 14px var(--hx-coral); }
@keyframes hxBlip { 0%,100% { opacity: .35; transform: scale(.8); } 50% { opacity: 1; transform: scale(1.3); } }
.hx-scan-legend { position: absolute; right: 22px; bottom: 18px; display: grid; gap: 6px; color: rgba(252,247,235,.6); }
.hx-scan-legend b { display: inline-block; width: 8px; height: 8px; border-radius: 9px; margin-right: 6px; background: var(--hx-blue); } .hx-scan-legend b.c { background: var(--hx-coral); }
.hx-scene--build svg { width: 78%; height: auto; overflow: visible; }
.hx-wire { fill: none; stroke: rgba(252,247,235,.16); stroke-width: 2; }
.hx-wire--hot { stroke: var(--hx-coral); stroke-width: 2.5; stroke-dasharray: 26 400; animation: hxFlowDash 2.4s linear infinite; filter: drop-shadow(0 0 6px var(--hx-coral)); }
@keyframes hxFlowDash { from { stroke-dashoffset: 426; } to { stroke-dashoffset: 0; } }
.hx-node { fill: #1e140c; stroke: rgba(252,247,235,.4); stroke-width: 2; } .hx-node--end { stroke: #7fd49b; }
.hx-build-labels { position: absolute; left: 9%; right: 9%; bottom: 12px; display: flex; justify-content: space-between; color: rgba(252,247,235,.5); }
.hx-scene--run svg { position: absolute; left: 0; right: 0; bottom: 0; width: 100%; height: 70%; }
.hx-spark { fill: none; stroke: var(--hx-coral); stroke-width: 2.5; stroke-dasharray: 500; stroke-dashoffset: 500; animation: hxDraw 2.2s var(--ease-out) forwards; vector-effect: non-scaling-stroke; }
.hx-spark-fill { fill: rgba(255,95,54,.12); opacity: 0; animation: hxFade 1s 1s forwards; }
@keyframes hxDraw { to { stroke-dashoffset: 0; } } @keyframes hxFade { to { opacity: 1; } }
.hx-run-kpis { position: absolute; left: 24px; top: 22px; display: flex; gap: 10px; }
.hx-run-kpis span { padding: 6px 10px; border-radius: 8px; background: rgba(252,247,235,.07); color: rgba(252,247,235,.75); }
.hx-run-kpis b { color: #7fd49b; font-weight: 400; }

/* ===================== 3 · WORKSHOPS ===================== */
.hx-ws-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; perspective: 1400px; }
.hx-ws-card, .hx-plan { position: relative; display: flex; flex-direction: column; padding: 32px 28px 28px; border-radius: 28px; background: #fff; border: 1px solid rgba(42,23,8,.08); box-shadow: 0 30px 60px -45px rgba(42,23,8,.45); transition: transform .4s var(--ease-out), box-shadow .4s; }
.hx-ws-card:hover, .hx-plan:hover { transform: translateY(-6px); box-shadow: 0 40px 70px -40px rgba(42,23,8,.5); }
.hx-ws-card.is-featured, .hx-plan.is-featured { background: var(--hx-night); color: #fcf7eb; border-color: transparent; }
.hx-ws-card.is-featured::after, .hx-plan.is-featured::after { content: ''; position: absolute; inset: -1.5px; border-radius: inherit; padding: 1.5px; background: conic-gradient(from var(--hx-angle, 0deg), var(--hx-coral), var(--hx-blue), #ffb199, var(--hx-coral)); -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask-composite: exclude; animation: hxSpin 5s linear infinite; pointer-events: none; }
.hx-badge { position: absolute; top: -13px; left: 26px; z-index: 2; padding: 6px 12px; border-radius: 999px; background: var(--hx-coral); color: #2a1300; font-family: var(--hx-mono); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; box-shadow: 0 8px 24px -6px rgba(255,95,54,.7); }
.hx-tag { color: var(--hx-coral); }
.hx-ws-card h3, .hx-plan h3 { color: inherit; margin: 12px 0 6px; font-size: 25px; font-weight: 500; letter-spacing: -.025em; line-height: 1.12; }
.hx-meta { font-size: 14px; color: var(--hx-muted); padding-bottom: 18px; margin-bottom: 18px; border-bottom: 1px solid rgba(42,23,8,.1); }
.is-featured .hx-meta { color: rgba(252,247,235,.6); border-color: rgba(252,247,235,.12); }
.hx-ws-card ul, .hx-plan ul { list-style: none; margin: 0 0 26px; padding: 0; display: grid; gap: 10px; }
.hx-ws-card li, .hx-plan li { position: relative; padding-left: 24px; font-size: 15px; line-height: 1.45; }
.hx-ws-card li::before, .hx-plan li::before { content: ''; position: absolute; left: 2px; top: 6px; width: 10px; height: 10px; border-radius: 3px; background: linear-gradient(135deg, var(--hx-coral), #ffb199); }
.hx-ws-card .hx-btn { margin-top: auto; align-self: flex-start; }
.hx-record { margin-top: 22px; display: grid; grid-template-columns: auto 1fr; gap: 28px; align-items: center; padding: 22px 26px; border-radius: 24px; background: rgba(154,184,226,.18); border: 1px solid rgba(154,184,226,.45); }
.hx-record-doc { width: 220px; padding: 16px 18px; border-radius: 14px; background: #fff; display: grid; gap: 8px; box-shadow: 0 20px 40px -30px rgba(42,23,8,.5); }
.hx-record-doc > span { color: var(--hx-muted); font-size: 10.5px; margin-bottom: 4px; text-transform: none; }
.hx-record-doc .hx-chk { font-size: 13.5px; color: var(--hx-ink); } .hx-record-doc .hx-chk i { background: rgba(76,105,58,.15); color: #4c693a; }
.hx-record b { font-weight: 500; font-size: 18px; } .hx-record p { margin: 6px 0 0; color: var(--hx-muted); font-size: 15px; line-height: 1.55; }

/* ===================== 4 · METHOD ===================== */
.hx-method { padding-top: 0; }
.hx-mth-track { position: relative; }
.hx-mth-sticky { position: sticky; top: 0; height: 100vh; overflow: hidden; display: flex; flex-direction: column; justify-content: center; }
.hx-mth-rail { display: flex; gap: 18px; align-items: stretch; width: max-content; padding-left: max(24px, calc((100vw - 1280px) / 2 + 24px)); will-change: transform; }
.hx-mth-intro { flex: 0 0 min(560px, 80vw); display: flex; flex-direction: column; justify-content: center; padding-right: 40px; }
.hx-mth-intro .hx-head { margin-bottom: 18px; }
.hx-mth-intro .hx-h2 { font-size: clamp(40px, 4.8vw, 72px); }
.hx-hint { color: rgba(252,247,235,.45); animation: hxNudge 1.6s ease-in-out infinite; }
@keyframes hxNudge { 50% { transform: translateX(8px); } }
.hx-mcard { flex: 0 0 340px; height: min(460px, 62vh); position: relative; display: flex; flex-direction: column; justify-content: flex-end; padding: 30px 28px; border-radius: 28px; background: linear-gradient(180deg, rgba(252,247,235,.06), rgba(252,247,235,.02)); border: 1px solid var(--hx-line); overflow: hidden; isolation: isolate; }
.hx-mcard::before { content: ''; position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity .3s; background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.18), transparent 60%); }
.hx-mcard:hover::before { opacity: 1; }
.hx-mcard-n { position: absolute; top: 14px; right: 22px; font-size: 140px; font-weight: 500; letter-spacing: -.06em; line-height: 1; color: transparent; -webkit-text-stroke: 1.5px rgba(252,247,235,.16); }
.hx-mcard.is-up .hx-mcard-n { -webkit-text-stroke-color: rgba(154,184,226,.3); }
.hx-mcard.is-up .hx-tag { color: var(--hx-blue); }
.hx-mcard h3 { margin: 10px 0 10px; font-size: 32px; font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; }
.hx-mcard p { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(252,247,235,.7); }
.hx-gatecard { flex: 0 0 240px; height: min(460px, 62vh); border-radius: 28px; display: flex; flex-direction: column; justify-content: center; gap: 12px; padding: 28px; background: var(--hx-coral); color: #2a1300; box-shadow: 0 0 80px -10px rgba(255,95,54,.6); }
.hx-gatecard b { font-size: 40px; font-weight: 500; letter-spacing: -.04em; line-height: 1; }
.hx-gatecard p { margin: 0; font-size: 15.5px; line-height: 1.5; }
.hx-mth-end { flex: 0 0 6vw; }
.hx-mth-progress { margin-top: 34px; display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 14px; color: rgba(252,247,235,.45); width: 100%; }
.hx-mth-progress div { height: 2px; background: rgba(252,247,235,.12); border-radius: 2px; overflow: hidden; }
.hx-mth-progress i { display: block; height: 100%; background: linear-gradient(90deg, var(--hx-coral), var(--hx-blue)); transform-origin: left; transform: scaleX(var(--mp, 0)); }
/* demo */
.hx-demo { margin-top: clamp(64px, 8vw, 120px); padding: clamp(26px, 3.5vw, 48px); border-radius: 36px; background: linear-gradient(180deg, rgba(252,247,235,.07), rgba(252,247,235,.03)); border: 1px solid var(--hx-line); }
.hx-demo-head { max-width: 760px; }
.hx-demo-head h3 { margin: 12px 0 10px; font-size: clamp(30px, 3.4vw, 48px); font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; }
.hx-demo-head p { margin: 0; color: rgba(252,247,235,.7); font-size: 17px; line-height: 1.55; }
.hx-demo-io { margin-top: 30px; display: grid; grid-template-columns: 1fr auto 1.2fr; gap: 18px; align-items: stretch; }
.hx-io { padding: 20px 22px; border-radius: 22px; background: rgba(0,0,0,.25); border: 1px solid var(--hx-line); }
.hx-io > span { display: block; margin-bottom: 12px; color: rgba(252,247,235,.5); }
.hx-io--in ul { margin: 0; padding-left: 18px; display: grid; gap: 8px; color: rgba(252,247,235,.75); font-family: var(--hx-mono); font-size: 13.5px; }
.hx-io--out { background: #fcf7eb; color: var(--hx-ink); border-color: transparent; }
.hx-io--out > span { color: var(--hx-muted); }
.hx-io--out p { margin: 0 0 8px; font-size: 15.5px; line-height: 1.45; opacity: 0; transform: translateY(6px); transition: opacity .5s var(--ease-out), transform .5s var(--ease-out); }
.hx-io--out p:first-of-type { font-weight: 500; font-size: 18px; }
.hx-io--out p.on { opacity: 1; transform: none; }
.hx-approve { display: inline-flex; align-items: center; gap: 8px; margin-top: 8px; padding: 8px 12px; border-radius: 10px; font-size: 13.5px; background: rgba(76,105,58,.12); color: #4c693a; opacity: 0; transform: scale(.95); transition: opacity .5s var(--ease-out), transform .5s var(--ease-out); }
.hx-approve.on { opacity: 1; transform: none; }
.hx-approve i { font-style: normal; }
.hx-io-agent { position: relative; display: flex; align-items: center; justify-content: center; width: 60px; }
.hx-io-agent span { position: relative; z-index: 1; width: 52px; height: 52px; border-radius: 16px; display: grid; place-items: center; background: var(--hx-coral); color: #2a1300; animation: hxPulseRing 2s infinite; }
.hx-io-agent span svg { width: 26px; height: 26px; }
.hx-io-agent i { position: absolute; left: -18px; right: -18px; top: 50%; height: 2px; background: linear-gradient(90deg, transparent, var(--hx-coral), transparent); }
@keyframes hxPulseRing { 0% { box-shadow: 0 0 0 0 rgba(255,95,54,.6); } 70% { box-shadow: 0 0 0 18px rgba(255,95,54,0); } 100% { box-shadow: 0 0 0 0 rgba(255,95,54,0); } }
.hx-scores { margin-top: 26px; display: grid; grid-template-columns: repeat(4, 1fr); gap: 14px; }
.hx-score { display: grid; grid-template-columns: 1fr auto; gap: 8px; font-size: 14px; color: rgba(252,247,235,.7); }
.hx-score b { font-weight: 500; color: #fcf7eb; }
.hx-score i { grid-column: 1 / -1; height: 5px; border-radius: 9px; background: rgba(252,247,235,.1); position: relative; overflow: hidden; }
.hx-score i::after { content: ''; position: absolute; inset: 0; border-radius: inherit; background: linear-gradient(90deg, var(--hx-coral), #ffb199); transform-origin: left; transform: scaleX(0); transition: transform 1.2s var(--ease-out) .4s; }
.hx-demo.in .hx-score i::after { transform: scaleX(var(--w)); }
.hx-demo-foot { margin-top: 26px; display: flex; flex-wrap: wrap; gap: 16px; align-items: center; justify-content: space-between; }
.hx-demo-foot small { color: rgba(252,247,235,.45); font-style: italic; }

/* ===================== 5 · BUILD (bento) ===================== */
.hx-bento { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.hx-bento-card { display: flex; flex-direction: column; border-radius: 28px; background: #fff; border: 1px solid rgba(42,23,8,.08); overflow: hidden; box-shadow: 0 30px 60px -48px rgba(42,23,8,.5); transition: transform .4s var(--ease-out), box-shadow .4s; }
.hx-bento-card:hover { transform: translateY(-5px); box-shadow: 0 40px 70px -40px rgba(42,23,8,.45); }
.hx-bento-card.span-2 { grid-column: span 2; } .hx-bento-card.span-3 { grid-column: 1 / -1; }
.hx-bento-visual { position: relative; height: 180px; margin: 10px 10px 0; border-radius: 20px; background: linear-gradient(180deg, #f6f1e7, #efe8da); overflow: hidden; }
.hx-bento-text { display: grid; grid-template-columns: auto 1fr; gap: 16px; padding: 22px 24px 26px; }
.hx-ico { width: 42px; height: 42px; border-radius: 12px; display: grid; place-items: center; background: rgba(255,95,54,.12); color: var(--hx-coral); }
.hx-ico svg { width: 22px; height: 22px; }
.hx-bento-text h3 { color: var(--hx-ink); margin: 0 0 6px; font-size: 20px; font-weight: 500; letter-spacing: -.02em; }
.hx-bento-text p { margin: 0; font-size: 14.5px; line-height: 1.55; color: var(--hx-muted); }
.hx-mini { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; }
.hx-mini--agent { flex-direction: column; align-items: stretch; gap: 8px; padding: 18px 26px; justify-content: center; }
.hx-msg { display: flex; align-items: center; gap: 8px; max-width: 80%; align-self: flex-start; padding: 9px 12px; border-radius: 12px; font-size: 13.5px; background: #fff; box-shadow: 0 8px 18px -12px rgba(42,23,8,.4); opacity: 0; animation: hxMsg 6s infinite; animation-delay: var(--d); }
.hx-msg svg { width: 15px; height: 15px; color: var(--hx-coral); flex: none; }
.hx-msg--ai { align-self: flex-end; background: var(--hx-night); color: #fcf7eb; }
.hx-msg--ask { align-self: center; }
.hx-msg-btns { display: inline-flex; gap: 4px; margin-left: 6px; } .hx-msg-btns b { width: 22px; height: 22px; border-radius: 6px; display: grid; place-items: center; font-size: 11px; background: rgba(76,105,58,.15); color: #4c693a; } .hx-msg-btns b + b { background: rgba(42,23,8,.08); color: var(--hx-ink); }
@keyframes hxMsg { 0% { opacity: 0; transform: translateY(8px); } 8%, 80% { opacity: 1; transform: none; } 92%, 100% { opacity: 0; } }
.hx-mini--flow svg { position: absolute; left: 10%; width: 80%; height: 90px; top: 50%; margin-top: -45px; }
.hx-mini--flow .hx-wire { stroke: rgba(42,23,8,.15); }
.hx-mini--flow .hx-wire--hot { stroke-dasharray: 30 300; animation-duration: 1.8s; }
.hx-flow-nodes { position: relative; display: flex; justify-content: space-between; width: 86%; }
.hx-flow-nodes span { padding: 8px 10px; border-radius: 10px; background: #fff; font-size: 10.5px; box-shadow: 0 8px 16px -10px rgba(42,23,8,.4); }
.hx-flow-nodes span.ai { background: var(--hx-coral); color: #2a1300; box-shadow: 0 0 20px rgba(255,95,54,.5); }
.hx-mini--crm { flex-direction: column; gap: 8px; padding: 0 22px; align-items: stretch; }
.hx-crm-row { display: flex; justify-content: space-between; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 10px; background: #fff; font-size: 13px; }
.hx-crm-row span { color: var(--hx-muted); }
.hx-crm-row b { font-weight: 500; display: inline-flex; align-items: center; gap: 6px; }
.hx-crm-row svg { width: 14px; height: 14px; color: var(--hx-coral); }
.hx-shimmer { padding: 3px 8px; border-radius: 6px; background: linear-gradient(100deg, rgba(255,95,54,.1) 30%, rgba(255,95,54,.35) 50%, rgba(255,95,54,.1) 70%); background-size: 250% 100%; animation: hxShim 2.4s linear infinite; }
@keyframes hxShim { from { background-position: 150% 0; } to { background-position: -100% 0; } }
.hx-hub-core { position: relative; z-index: 1; width: 54px; height: 54px; border-radius: 16px; display: grid; place-items: center; font-weight: 500; background: var(--hx-night); color: var(--hx-coral); box-shadow: 0 0 0 8px rgba(255,95,54,.1), 0 0 30px rgba(255,95,54,.35); }
.hx-orbit { position: absolute; width: 140px; height: 140px; left: 50%; top: 50%; margin: -70px; border-radius: 50%; border: 1px dashed rgba(42,23,8,.18); animation: hxRot 18s linear infinite; }
.hx-orbit span { position: absolute; left: 50%; top: 50%; transform: rotate(var(--a)) translate(70px) rotate(calc(-1 * var(--a))); }
.hx-orbit em { display: block; transform: translate(-50%, -50%); font-style: normal; font-size: 11px; padding: 5px 8px; border-radius: 8px; background: #fff; box-shadow: 0 6px 14px -8px rgba(42,23,8,.5); }
.hx-orbit em { animation: hxRotBack 18s linear infinite; }
@keyframes hxRotBack { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(-360deg); } }
.hx-mini--doc { gap: 22px; }
.hx-invoice { position: relative; width: 96px; height: 124px; padding: 14px 12px; border-radius: 8px; background: #fff; display: grid; gap: 7px; align-content: start; box-shadow: 0 12px 24px -14px rgba(42,23,8,.5); overflow: hidden; }
.hx-invoice span { height: 6px; border-radius: 3px; background: rgba(42,23,8,.12); } .hx-invoice span.s { width: 60%; }
.hx-scanline { position: absolute; left: 0; right: 0; height: 22px; background: linear-gradient(180deg, transparent, rgba(255,95,54,.35)); border-bottom: 2px solid var(--hx-coral); animation: hxScan 2.4s ease-in-out infinite; }
@keyframes hxScan { 0% { top: -22px; } 100% { top: 124px; } }
.hx-fields { display: grid; gap: 8px; }
.hx-fields span { padding: 6px 10px; border-radius: 8px; background: #fff; color: #4c693a; font-size: 10.5px; opacity: 0; animation: hxField 4.8s infinite; animation-delay: var(--d); }
@keyframes hxField { 0%, 10% { opacity: 0; transform: translateX(-6px); } 20%, 85% { opacity: 1; transform: none; } 100% { opacity: 0; } }
.hx-mini--router { flex-direction: column; gap: 14px; padding: 0 26px; align-items: stretch; }
.hx-lanes { display: grid; gap: 10px; }
.hx-lane { position: relative; height: 40px; border-radius: 12px; background: #fff; overflow: hidden; display: flex; align-items: center; padding: 0 12px; }
.hx-lane span { position: relative; z-index: 1; color: var(--hx-muted); font-size: 10.5px; }
.hx-lane i { position: absolute; top: 50%; width: 10px; height: 10px; margin-top: -5px; border-radius: 9px; background: #7fd49b; box-shadow: 0 0 10px #7fd49b; animation: hxLane 2.2s linear infinite; }
.hx-lane i:nth-of-type(2) { animation-delay: -.7s; } .hx-lane i:nth-of-type(3) { animation-delay: -1.4s; }
.hx-lane--big i { background: var(--hx-coral); box-shadow: 0 0 10px var(--hx-coral); animation-duration: 4.4s; }
@keyframes hxLane { from { left: 30%; } to { left: 100%; } }
.hx-router-note { color: var(--hx-muted); font-size: 10.5px; text-align: center; }
.hx-mini--wp { flex-direction: column; gap: 16px; }
.hx-roles { display: inline-flex; padding: 4px; border-radius: 999px; background: #fff; box-shadow: 0 8px 18px -12px rgba(42,23,8,.4); }
.hx-roles span { padding: 7px 16px; border-radius: 999px; font-size: 13px; color: var(--hx-muted); transition: all .35s; }
.hx-roles span.on { background: var(--hx-night); color: #fcf7eb; }
.hx-skills { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.hx-skills em { display: inline-flex; align-items: center; gap: 6px; font-style: normal; font-size: 13px; padding: 7px 12px; border-radius: 10px; background: #fff; animation: hxIn .45s var(--ease-out) both; }
.hx-skills em:nth-child(2) { animation-delay: .1s; } .hx-skills em:nth-child(3) { animation-delay: .2s; }
.hx-skills em svg { width: 14px; height: 14px; color: var(--hx-coral); }
.hx-skills em.pol { background: rgba(76,105,58,.12); color: #4c693a; }
.hx-marquee { margin-top: clamp(48px, 6vw, 80px); display: grid; gap: 12px; }
.hx-marquee-label { text-align: center; color: var(--hx-muted); margin-bottom: 6px; }
.hx-marquee-row { overflow: hidden; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.hx-marquee-row > div { display: flex; gap: 12px; width: max-content; animation: hxMarq 40s linear infinite; }
.hx-marquee-row.rev > div { animation-direction: reverse; animation-duration: 46s; }
.hx-marquee-row em { font-style: normal; font-size: 15px; padding: 12px 20px; border-radius: 14px; background: #fff; border: 1px solid rgba(42,23,8,.08); white-space: nowrap; }
@keyframes hxMarq { to { transform: translateX(-50%); } }
.hx-path { position: relative; margin-top: clamp(56px, 7vw, 96px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 24px; padding-top: 34px; }
.hx-path-line { position: absolute; left: 0; right: 0; top: 0; height: 2px; background: rgba(42,23,8,.1); }
.hx-path-line i { position: absolute; inset: 0; background: linear-gradient(90deg, var(--hx-coral), var(--hx-blue)); transform-origin: left; }
.hx-path-step .hx-mono { color: var(--hx-coral); }
.hx-path-step b { display: block; margin: 8px 0 6px; font-size: 26px; font-weight: 500; letter-spacing: -.03em; }
.hx-path-step p { margin: 0; color: var(--hx-muted); font-size: 15px; line-height: 1.55; }

/* ===================== 6 · RUN ===================== */
.hx-plans { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
.hx-plan ul { margin-bottom: 0; }
.hx-frac { position: relative; isolation: isolate; margin-top: 18px; display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(28px, 4vw, 56px); border-radius: 36px; background: radial-gradient(90% 140% at 100% 0%, rgba(255,95,54,.28), transparent 55%), var(--hx-night); color: #fcf7eb; overflow: hidden; }
.hx-frac::before { content: ''; position: absolute; inset: 0; z-index: -1; background: radial-gradient(500px circle at var(--mx, 70%) var(--my, 30%), rgba(154,184,226,.14), transparent 60%); }
.hx-frac h3 { color: #fcf7eb; margin: 16px 0 14px; font-size: clamp(30px, 3.4vw, 50px); font-weight: 500; letter-spacing: -.04em; line-height: 1.02; }
.hx-frac h3 em { font-style: normal; color: var(--hx-coral); }
.hx-frac p { margin: 0 0 24px; font-size: 16.5px; line-height: 1.6; color: rgba(252,247,235,.75); max-width: 34em; }
.hx-week { display: grid; gap: 12px; }
.hx-week-days { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.hx-week-days div { height: 150px; border-radius: 16px; padding: 12px; background: rgba(252,247,235,.05); border: 1px solid var(--hx-line); display: flex; flex-direction: column; justify-content: space-between; color: rgba(252,247,235,.5); }
.hx-week-days div.on { background: linear-gradient(180deg, rgba(255,95,54,.35), rgba(255,95,54,.12)); border-color: rgba(255,95,54,.7); color: #fcf7eb; box-shadow: 0 0 40px -6px rgba(255,95,54,.55); animation: hxGlow 2.6s ease-in-out infinite; }
.hx-week-days em { font-style: normal; font-size: 13px; font-weight: 500; }
@keyframes hxGlow { 50% { box-shadow: 0 0 60px -4px rgba(255,95,54,.8); } }
.hx-week-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.hx-week-stats div { padding: 12px 14px; border-radius: 14px; background: rgba(252,247,235,.05); border: 1px solid var(--hx-line); }
.hx-week-stats b { display: block; font-size: 22px; font-weight: 500; color: var(--hx-coral); }
.hx-week-stats span { font-size: 12.5px; color: rgba(252,247,235,.6); }
.hx-bridge { margin-top: 18px; display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 20px 40px; align-items: center; padding: 26px 30px; border-radius: 28px; background: rgba(255,255,255,.7); border: 1px solid rgba(42,23,8,.1); }
.hx-bridge b { display: block; margin: 8px 0 6px; font-size: clamp(22px, 2.2vw, 30px); font-weight: 500; letter-spacing: -.025em; }
.hx-bridge b em { font-style: normal; color: var(--hx-coral); }
.hx-bridge p { margin: 0; color: var(--hx-muted); font-size: 15.5px; }
.hx-bridge-actions { display: flex; flex-wrap: wrap; gap: 10px; }

/* ===================== 7 · WHY ===================== */
.hx-why-grid { position: relative; isolation: isolate; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; border-radius: 28px; overflow: hidden; background: rgba(252,247,235,.1); }
.hx-why-grid::after { content: ''; position: absolute; inset: 0; z-index: 1; pointer-events: none; background: radial-gradient(360px circle at var(--mx, -500px) var(--my, -500px), rgba(255,95,54,.16), transparent 60%); }
.hx-why-item { position: relative; z-index: 0; padding: 34px 30px; background: var(--hx-night); }
.hx-why-item h3 { margin-top: 26px; }

/* FAQ sheet: keep the chat component's own look on paper */
.hx-faqwrap { padding: 0; overflow: hidden; }
.hx-faqwrap .ck-section--soft { background: var(--hx-paper); }

/* ===================== responsive ===================== */
@media (max-width: 1100px) {
  .hx-hero-inner { grid-template-columns: 1fr; }
  .hx-hero-side { max-width: 560px; }
  .hx-chip--1, .hx-chip--2, .hx-chip--6, .hx-chip--7 { display: none; }
}
@media (max-width: 899px) {
  .hx-chip { display: none; }
  .hx-ladder { padding: clamp(80px, 12vw, 120px) 0; }
  .hx-ladder-track { height: auto; }
  .hx-ladder-sticky { position: static; height: auto; }
  .hx-ladder-grid { grid-template-columns: 1fr; }
  .hx-rail, .hx-stage { display: none; }
  .hx-ladder-mobile { display: grid; gap: 12px; margin-top: 24px; }
  .hx-mstep { padding: 24px; border-radius: 24px; background: #fff; border: 1px solid rgba(42,23,8,.08); }
  .hx-mstep .hx-mono { color: var(--hx-coral); } .hx-mstep h3 { margin: 6px 0 8px; font-size: 38px; font-weight: 500; letter-spacing: -.03em; } .hx-mstep p { margin: 0 0 12px; color: var(--hx-muted); }
  .hx-method { padding-top: clamp(80px, 12vw, 120px); }
  .hx-mth-sticky { position: static; height: auto; overflow: visible; }
  .hx-mth-rail { flex-direction: column; width: auto; padding: 0 20px; transform: none !important; }
  .hx-mth-intro, .hx-mcard, .hx-gatecard { flex: none; height: auto; padding-right: 0; }
  .hx-mcard { min-height: 220px; padding: 26px 24px; } .hx-mcard-n { font-size: 96px; } .hx-gatecard { padding: 28px; }
  .hx-hint, .hx-mth-progress, .hx-mth-end { display: none; }
  .hx-gap-cards, .hx-ws-grid, .hx-plans, .hx-bento, .hx-why-grid, .hx-path, .hx-frac, .hx-scores { grid-template-columns: 1fr; }
  .hx-bento-card.span-2, .hx-bento-card.span-3 { grid-column: auto; }
  .hx-demo-io { grid-template-columns: 1fr; } .hx-io-agent { width: auto; height: 60px; } .hx-io-agent i { left: 50%; right: auto; top: -10px; bottom: -10px; width: 2px; height: auto; background: linear-gradient(180deg, transparent, var(--hx-coral), transparent); }
  .hx-record, .hx-bridge { grid-template-columns: 1fr; } .hx-record-doc { width: auto; }
  .hx-ws-grid { gap: 26px; }
}
@media (max-width: 560px) {
  .hx-h1 { font-size: clamp(44px, 13vw, 64px); }
  .hx-mode button { padding: 11px 14px; font-size: 13.5px; }
  .hx-hero-stats b { font-size: 22px; }
  .hx-chip { display: none; }
  .hx-week-days div { height: 100px; padding: 8px; }
  .hx-scrollcue { display: none; }
}
@media (prefers-reduced-motion: reduce) {
  .hx-hero *, .hx-root * { animation-duration: .001s !important; animation-iteration-count: 1 !important; transition: none !important; }
  .hx-chk, .hx-msg, .hx-fields span { opacity: 1 !important; }
  .hx-ladder-track { height: auto; } .hx-ladder-sticky { position: static; height: auto; padding: 100px 0; }
  .hx-mth-sticky { position: static; height: auto; overflow: visible; }
  .hx-mth-rail { flex-wrap: wrap; width: auto; } .hx-mcard, .hx-gatecard { flex: 1 1 300px; }
}
`;
