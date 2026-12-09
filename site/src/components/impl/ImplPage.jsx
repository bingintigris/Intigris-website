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
function ImplHero({ onCta }) {
  const ref = useRef(null);
  useHeroGlow(ref);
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
  const mq = usePreviewVariant('mq', 4);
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
      {mq ? <ToolBanner v={mq} /> : (
      <div className="hx-marquee">
        <span className="hx-mono hx-marquee-label">{tx('We work with what you already use', 'We werken met wat je al gebruikt')}</span>
        <div className="hx-marquee-row" aria-hidden="true">
          <div>{[...TOOLS(), ...TOOLS()].map((t, i) => <em key={i}>{t}</em>)}</div>
        </div>
      </div>)}
    </section>
  );
}

/* TEMP preview switch: ?<key>=1..n picks a variation (0 = the current design) */
function usePreviewVariant(key, max) {
  const [v, setV] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(window.location.search).get(key); if (n >= 1 && n <= max) setV(n); }, []);
  return v;
}
/* 'We work with what you already use' as a sliding banner. TEMP variations ?mq=1..4 (Bing 2026-12-09):
     1 · coral band, big cream words, a dark label tag pinned on the left
     2 · dark band, two rows in opposite directions (filled, then outlined)
     3 · crossed ribbons: coral and dark, tilted, sliding in opposite directions
     4 · editorial: huge ink and coral words on the cream between two thin lines */
function ToolBanner({ v }) {
  const label = tx('We work with what you already use', 'We werken met wat je al gebruikt');
  const T = TOOLS();
  /* two identical halves: the track slides -50% and loops without a seam */
  const Track = ({ items, sep = '✦', cls = '' }) => (
    <div className={'tb-track ' + cls} aria-hidden="true">
      {[0, 1].map((h) => <div key={h}>{items.map((t, i) => <span key={i}><b>{t}</b><i>{sep}</i></span>)}</div>)}
    </div>
  );
  const half = Math.ceil(T.length / 2);
  return (
    <div className={'tb tb' + v} role="note" aria-label={label + ': ' + T.join(', ')}>
      {v === 1 && <div className="tb-band"><span className="tb-tag hx-mono">{label}</span><Track items={T} /></div>}
      {v === 2 && <div className="tb-band"><span className="tb-label hx-mono">{label}</span><Track items={T} /><Track items={[...T.slice(half), ...T.slice(0, half)]} sep="·" cls="rev out" /></div>}
      {v === 3 && <>
        <span className="tb-label hx-mono">{label}</span>
        <div className="tb-x">
          <div className="tb-rib tb-rib--dark"><Track items={[...T].reverse()} sep="·" cls="rev" /></div>
          <div className="tb-rib tb-rib--coral"><Track items={T} /></div>
        </div>
      </>}
      {v === 4 && <>
        <div className="container-wide"><span className="tb-label hx-mono">{label}</span></div>
        <div className="tb-ed"><Track items={T} sep="●" /></div>
      </>}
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


/* build */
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

/* ===== tools banner: TEMP variations ?mq=1..4 (Bing 2026-12-09) ===== */
.tb { margin-top: clamp(80px, 8vw, 120px); }
.tb-track { display: flex; width: max-content; animation: tbSlide 48s linear infinite; }
.tb-track.rev { animation-direction: reverse; animation-duration: 56s; }
.tb-track > div { display: flex; flex: none; }
.tb-track span { display: inline-flex; align-items: center; white-space: nowrap; }
.tb-track i { font-style: normal; }
@keyframes tbSlide { to { transform: translateX(-50%); } }
.tb-label { display: block; font-size: 11px; letter-spacing: .14em; text-transform: uppercase; }
/* 1 · coral band */
.tb1 .tb-band { position: relative; overflow: hidden; padding: clamp(22px, 2.6vw, 34px) 0; background: radial-gradient(60% 120% at 85% 0%, rgba(255,196,160,.45), transparent 60%), linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 45%, #d9481f 100%); }
.tb1 .tb-track b { font-size: clamp(34px, 4.6vw, 64px); font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; }
.tb1 .tb-track i { margin: 0 .7em; font-size: clamp(16px, 1.8vw, 24px); color: var(--intigris-dark-brown, #402301); }
.tb1 .tb-tag { position: absolute; z-index: 2; left: clamp(16px, 4vw, 64px); top: 50%; transform: translateY(-50%); padding: 10px 16px; border-radius: 999px; background: var(--hx-night, #0e0804); color: #fcf7eb; font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; }
/* the words slide in from under a coral fade behind the tag */
.tb1 .tb-band::before { content: ''; position: absolute; z-index: 1; left: 0; top: 0; bottom: 0; width: clamp(200px, 30vw, 460px); background: linear-gradient(90deg, #ff8a5c 0%, #ff8a5c 55%, rgba(255,138,92,0) 100%); pointer-events: none; }
@media (max-width: 700px) { .tb1 .tb-tag { position: relative; left: auto; top: auto; transform: none; display: table; margin: 0 auto 14px; } .tb1 .tb-band::before { display: none; } }
/* 2 · dark band, two rows */
.tb2 .tb-band { overflow: hidden; display: grid; grid-template-columns: minmax(0, 1fr); gap: 6px; padding: clamp(30px, 3.4vw, 48px) 0; background: radial-gradient(50% 120% at 50% 130%, rgba(255,95,54,.28), transparent 65%), var(--hx-night, #0e0804); }
.tb2 .tb-label { text-align: center; color: rgba(252,247,235,.6); margin-bottom: 14px; }
.tb2 .tb-track b { font-size: clamp(32px, 4.2vw, 58px); font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; line-height: 1.15; }
.tb2 .tb-track.out b { color: transparent; -webkit-text-stroke: 1.2px rgba(255,138,106,.85); }
.tb2 .tb-track i { margin: 0 .6em; font-size: clamp(16px, 1.8vw, 24px); color: var(--intigris-coral); }
/* 3 · crossed ribbons */
.tb3 .tb-label { text-align: center; color: var(--hx-muted); margin-bottom: 8px; }
.tb3 .tb-x { position: relative; overflow: hidden; height: clamp(170px, 16vw, 230px); }
.tb3 .tb-rib { position: absolute; left: -5%; right: -5%; top: 50%; padding: 16px 0; overflow: hidden; }
.tb3 .tb-rib--dark { transform: translateY(-50%) rotate(2.4deg); background: var(--hx-night, #0e0804); }
.tb3 .tb-rib--coral { transform: translateY(-50%) rotate(-2.4deg); background: var(--intigris-coral); box-shadow: 0 24px 50px -24px rgba(150,40,0,.6); }
.tb3 .tb-track b { font-size: clamp(22px, 2.6vw, 34px); font-weight: 500; letter-spacing: -.025em; color: #fcf7eb; }
.tb3 .tb-rib--dark .tb-track b { color: rgba(252,247,235,.75); }
.tb3 .tb-track i { margin: 0 .8em; font-size: 14px; color: var(--intigris-dark-brown, #402301); }
.tb3 .tb-rib--dark .tb-track i { color: var(--intigris-coral); }
/* 4 · editorial */
.tb4 .tb-label { color: var(--hx-muted); margin-bottom: 18px; }
.tb4 .tb-ed { overflow: hidden; padding: clamp(14px, 1.6vw, 22px) 0; border-top: 1px solid rgba(42,23,8,.16); border-bottom: 1px solid rgba(42,23,8,.16); }
.tb4 .tb-track { animation-duration: 64s; }
.tb4 .tb-track b { font-size: clamp(48px, 7.4vw, 112px); font-weight: 500; letter-spacing: -.05em; line-height: 1.05; color: var(--hx-ink, #2a1708); }
.tb4 .tb-track span:nth-child(even) b { color: var(--intigris-coral); }
.tb4 .tb-track i { margin: 0 .5em; font-size: clamp(10px, 1vw, 14px); color: var(--intigris-coral); }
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
