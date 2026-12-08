/* ==================================================================== */
/*  /ai-implementations · V2 'Blueprint' (Bing 2026-12-08)               */
/*  Calmer and editorial: a cream hero where a process turns into agent  */
/*  steps (one stays human), 'what we build' as big rows that light up   */
/*  as they pass the middle of the screen, pilot → production → run as a */
/*  horizontal scroll inside a sticky section, plans as one comparison   */
/*  grid, then workplace + fractional lead and the FAQ.                  */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import {
  Head, useGsap, useIn, spot, Arrow, Icon, reduced, scrollToId, HxStyles, AiFaq,
  MiniAgent, MiniFlow, MiniCrm, MiniHub, MiniDoc, MiniRouter,
} from '../home/HomeAI.jsx';
import { HERO, FACTS, BUILD, TOOLS, WORKPLACE, FRAC, PATH, PLANS, PLAN_ROWS, PLANS_HEAD, BRIDGE, IMPL_FAQ, Ico, useStickyProgress, IMPL_BASE_CSS } from './ImplShared.jsx';

const MINI = { agent: MiniAgent, flow: MiniFlow, crm: MiniCrm, hub: MiniHub, doc: MiniDoc, router: MiniRouter };

/* ---------- hero: a process strip, step by step taken over by agents ---------- */
const STRIP = () => [
  [tx('Email comes in', 'Mail komt binnen'), 'ai'], [tx('Read the request', 'Vraag uitlezen'), 'ai'], [tx('Check the CRM', 'CRM checken'), 'ai'],
  [tx('Draft the answer', 'Antwoord opstellen'), 'ai'], [tx('Approve', 'Goedkeuren'), 'human'], [tx('Send & log', 'Versturen & loggen'), 'ai'],
];
function V2Hero({ onCta }) {
  const ref = useRef(null);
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

/* ---------- what we build: editorial rows that light up at the centre line ---------- */
function V2Build() {
  const ref = useRef(null);
  const B = BUILD();
  useGsap(ref, ({ ScrollTrigger }) => {
    ref.current.querySelectorAll('.ip2-rowi').forEach((el) => {
      ScrollTrigger.create({ trigger: el, start: 'top 58%', end: 'bottom 42%', toggleClass: { targets: el, className: 'on' } });
    });
  });
  return (
    <section id="ip-build" className="hx-sheet hx-light ip2-build" ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('WHAT WE BUILD', 'WAT WE BOUWEN')} a={tx('Six things,', 'Zes dingen,')} b={tx('on the systems you have.', 'op de systemen die je hebt.')} />
        <ul className="ip2-rows">
          {B.map((b) => {
            const M = MINI[b.mini];
            return (
              <li key={b.k} className="ip2-rowi">
                <span className="ip2-rowi-ico"><Icon k={b.k} /></span>
                <h3>{b.t}</h3>
                <p>{b.d}</p>
                <div className="ip2-rowi-vis" aria-hidden="true"><M /></div>
              </li>
            );
          })}
        </ul>
        <p className="ip2-tools"><span className="hx-mono">{tx('We work with', 'We werken met')}</span> {TOOLS().join(' · ')}</p>
      </div>
    </section>
  );
}

/* ---------- pilot → production → run: horizontal scroll in a sticky section ---------- */
function PilotVis() {
  return <div className="ip2-vis ip2-vis--pilot" aria-hidden="true">{[1, 2, 3, 4, 5, 6].map((w) => <span key={w} style={{ '--w': w }}><i /><em className="hx-mono">{tx('wk', 'wk')} {w}</em></span>)}<b className="hx-mono">go / no-go</b></div>;
}
function ProdVis() {
  return <div className="ip2-vis ip2-vis--prod" aria-hidden="true">{Array.from({ length: 40 }, (_, i) => <i key={i} style={{ '--k': i }} />)}</div>;
}
function RunVis() {
  const m = tx('J|F|M|A|M|J|J|A|S|O|N|D', 'J|F|M|A|M|J|J|A|S|O|N|D').split('|');
  return <div className="ip2-vis ip2-vis--run" aria-hidden="true">{m.map((x, i) => <span key={i} style={{ '--a': i * 30 + 'deg', '--k': i }}><i className="hx-mono">{x}</i></span>)}<b><Ico k="loop" /></b></div>;
}
function V2Path() {
  const trackRef = useRef(null), secRef = useRef(null), railRef = useRef(null), barRef = useRef(null);
  const [cur, setCur] = useState(0);
  const P = PATH();
  const VIS = [PilotVis, ProdVis, RunVis];
  const { stick } = useStickyProgress(trackRef, secRef, (q) => {
    const rail = railRef.current; if (!rail) return;
    const box = rail.parentElement, cs = getComputedStyle(box);
    const max = Math.max(0, rail.scrollWidth - (box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)));
    const e = q < .08 ? 0 : q > .92 ? 1 : (q - .08) / .84;
    rail.style.transform = `translate3d(${-e * max}px,0,0)`;
    if (barRef.current) barRef.current.style.transform = `scaleX(${q})`;
    setCur(q > .66 ? 2 : q > .33 ? 1 : 0);
  });
  return (
    <div className={'ip-track' + (stick ? ' on' : '')} ref={trackRef} style={{ '--run': '220vh' }}>
      <section id="ip-path" className={'hx-sheet hx-dark ip-stick ip2-path' + (stick ? ' is-h' : '')} ref={secRef}>
        <div className="container-wide ip2-path-head">
          <Head eyebrow={tx('HOW WE GET THERE', 'ZO PAKKEN WE HET AAN')} a={tx('Small first,', 'Eerst klein,')} b={tx('then all the way.', 'dan helemaal.')} />
          <div className="ip2-prog" aria-hidden="true"><div><i ref={barRef} /></div>{P.map((s, i) => <span key={s.k} className={'hx-mono' + (i <= cur ? ' on' : '')}>{s.t}</span>)}</div>
        </div>
        <div className="ip2-viewport"><div className="container-wide">
          <ol className="ip2-rail" ref={railRef}>
            {P.map((s, i) => {
              const V = VIS[i];
              return (
                <li key={s.k} className={'ip2-panel' + (i === cur || !stick ? ' on' : '')}>
                  <div className="ip2-panel-copy">
                    <span className="hx-mono ip2-m">{s.m}</span>
                    <h3>{s.t}</h3>
                    <p>{s.d}</p>
                    {s.link && <a className="ip2-link" href={s.link[0]} onClick={s.link[0][0] === '#' ? (e) => { e.preventDefault(); scrollToId('manage'); } : undefined}>{s.link[1]} <Arrow /></a>}
                  </div>
                  <V />
                </li>
              );
            })}
          </ol>
        </div></div>
      </section>
      <div className="ip-runway" aria-hidden="true" />
    </div>
  );
}

/* ---------- plans: one comparison grid, Improve highlighted ---------- */
function V2Plans({ onCta }) {
  const [ref, inV] = useIn(.2);
  const H = PLANS_HEAD();
  const P = PLANS();
  const R = PLAN_ROWS();
  return (
    <section id="manage" className={'hx-sheet hx-light hx-light--2 ip2-plans' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head eyebrow={H.eyebrow} a={H.a} b={H.b} lede={H.lede} />
        <div className="ip2-cmp" role="table" aria-label={tx('Run & improve plans compared', 'Plannen voor beheer vergeleken')}>
          <div className="ip2-cmp-row ip2-cmp-head" role="row">
            <span role="columnheader" className="hx-mono">{tx('Included', 'Inbegrepen')}</span>
            {P.map((p) => (
              <span key={p.k} role="columnheader" className={'ip2-cmp-plan' + (p.badge ? ' hot' : '')}>
                {p.badge && <em className="hx-mono">{p.badge}</em>}
                <b>{p.tag}</b><small>{p.t}</small>
              </span>
            ))}
          </div>
          {R.map(([t, from], r) => (
            <div key={t} className="ip2-cmp-row" role="row" style={{ '--r': r }}>
              <span role="rowheader">{t}</span>
              {P.map((p, c) => (
                <span key={p.k} role="cell" className={'ip2-cmp-cell' + (p.badge ? ' hot' : '')}>
                  {c >= from ? <i className="yes"><Ico k="check" /><span className="sr-only">{tx('included', 'inbegrepen')}</span></i> : <i className="no" aria-label={tx('not included', 'niet inbegrepen')} />}
                </span>
              ))}
            </div>
          ))}
          <div className="ip2-cmp-row ip2-cmp-foot" role="row">
            <span role="cell" className="hx-mono">{tx('Cancel any month', 'Maandelijks opzegbaar')}</span>
            {P.map((p) => <span key={p.k} role="cell" className={'ip2-cmp-cell' + (p.badge ? ' hot' : '')}><button type="button" className={'hx-btn ' + (p.badge ? 'hx-btn--glow' : 'hx-btn--line')} onClick={onCta}>{p.tag} <Arrow /></button></span>)}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- workplace: the three tools as big type, plus the fractional AI lead ---------- */
function V2Lead({ onCta }) {
  const ref = useRef(null);
  const W = WORKPLACE(), F = FRAC(), B = BRIDGE();
  useGsap(ref, ({ gsap }) => {
    gsap.from('.ip2-tool', { yPercent: 100, duration: 1, stagger: .1, ease: 'power4.out', scrollTrigger: { trigger: '.ip2-toolwords', start: 'top 80%' } });
    gsap.from('.ip2-day', { y: 30, opacity: 0, duration: .7, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.ip2-week', start: 'top 85%' } });
  });
  return (
    <section id="ip-workplace" className="hx-sheet hx-light ip2-lead" ref={ref}>
      <div className="container-wide">
        <div className="ip2-wp">
          <div className="ip2-toolwords" aria-hidden="true">{W.tools.map((t) => <span key={t} className="hx-mask"><span className="ip2-tool">{t}</span></span>)}</div>
          <div>
            <Head eyebrow={W.eyebrow} a={W.a} b={W.b} lede={W.lede} />
            <ul className="ip2-checks">{W.li.map((l) => <li key={l}><span><Ico k="check" /></span>{l}</li>)}</ul>
          </div>
        </div>
        <div id="fractional-ai-lead" className="ip2-frac hx-spot" onPointerMove={spot}>
          <div className="ip2-frac-copy">
            <span className="hx-mono ip2-m">{F.tag}</span>
            <h3>{F.a} <em>{F.b}</em></h3>
            <p>{F.p}</p>
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{F.b2} <Arrow /></button>
          </div>
          <div className="ip2-week" aria-hidden="true">
            {F.days.map((d, i) => <div key={d} className={'ip2-day' + (i === 2 ? ' on' : '')}><span className="hx-mono">{d}</span>{i === 2 && <em>{tx('AI lead', 'AI-lead')}</em>}</div>)}
            <div className="ip2-week-stats">{F.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
          </div>
        </div>
        <div className="hx-bridge">
          <div><span className="hx-mono hx-tag">{B.tag}</span><b>{B.a} <em>{B.b}</em></b><p>{B.p}</p></div>
          <div className="hx-bridge-actions"><a className="hx-btn hx-btn--dark" href={B.href}>{B.btn} <Arrow /></a></div>
        </div>
      </div>
    </section>
  );
}

export function ImplV2({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <V2Hero onCta={onCta} />
      <div className="hx-root hx-root--ip2" ref={ref}>
        <V2Build />
        <V2Path />
        <V2Plans onCta={onCta} />
        <V2Lead onCta={onCta} />
        <AiFaq onCta={onCta} id="ip-faq" items={IMPL_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: IMPL_BASE_CSS + V2_CSS }} />
      </div>
    </>
  );
}

const V2_CSS = `
/* hero: dark, editorial (the overlay header is light, so the hero must be dark or coral) */
.ip2-hero { --hx-night: #0e0804; --hx-coral: #ff5f36; --hx-paper: #fbf8f2; --hx-paper-2: #f3ede0; --hx-ink: #2a1708; --hx-muted: rgba(42,23,8,.66); --hx-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace); }
.ip2-hero { position: relative; z-index: 3; background: var(--hx-night); color: #fcf7eb; padding: clamp(150px, 15vw, 210px) 0 clamp(80px, 8vw, 120px); border-radius: 0 0 clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px); overflow: hidden; }
.ip2-hero::before { content: ''; position: absolute; inset: 0; background: radial-gradient(60% 70% at 92% 8%, rgba(255,95,54,.28), transparent 60%), radial-gradient(50% 60% at 0% 100%, rgba(255,95,54,.12), transparent 60%); pointer-events: none; }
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
.hx-root--ip2::before { content: ''; display: block; height: 56px; margin-top: -56px; background: var(--hx-night); }

/* build: editorial rows */
.ip2-build .hx-head { max-width: none; } .ip2-build .hx-h2 em { display: block; }
.ip2-rows { list-style: none; margin: clamp(36px, 4vw, 56px) 0 0; padding: 0; border-top: 1px solid rgba(42,23,8,.14); }
.ip2-rowi { position: relative; display: grid; grid-template-columns: 56px minmax(0, 1.1fr) minmax(0, 1fr) 260px; gap: clamp(16px, 2.4vw, 40px); align-items: center; padding: clamp(22px, 2.4vw, 34px) 0; border-bottom: 1px solid rgba(42,23,8,.14); }
.ip2-rowi-ico { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 14px; background: rgba(42,23,8,.05); color: var(--hx-muted); transition: background .6s ease, color .6s ease; }
.ip2-rowi-ico svg { width: 22px; height: 22px; }
.ip2-rowi h3 { margin: 0; font-size: clamp(26px, 3vw, 46px); font-weight: 500; letter-spacing: -.03em; line-height: 1.05; color: rgba(42,23,8,.32); transition: color .7s cubic-bezier(.16,1,.3,1); }
.ip2-rowi p { margin: 0; font-size: 16px; line-height: 1.55; color: var(--hx-muted); max-width: 52ch; opacity: .55; transition: opacity .7s ease; }
.ip2-rowi-vis { position: relative; height: 170px; border-radius: 18px; background: linear-gradient(180deg, #f6f1e7, #efe8da); color: var(--hx-ink); box-shadow: inset 0 0 0 1px rgba(42,23,8,.06); overflow: hidden; opacity: 0; transform: translateX(16px) scale(.96); filter: blur(6px); transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1), filter .7s ease; }
.ip2-rowi.on h3 { color: var(--hx-ink); }
.ip2-rowi.on p { opacity: 1; }
.ip2-rowi.on .ip2-rowi-ico { background: var(--intigris-coral); color: #fff; }
.ip2-rowi.on .ip2-rowi-vis { opacity: 1; transform: none; filter: none; }
.ip2-tools { margin: 28px 0 0; font-size: 15px; line-height: 1.7; color: var(--hx-muted); }
.ip2-tools .hx-mono { margin-right: 10px; font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--intigris-coral); }
@media (max-width: 1100px) { .ip2-rowi { grid-template-columns: 48px minmax(0, 1fr) minmax(0, 1fr); } .ip2-rowi-vis { display: none; } }
@media (max-width: 700px) { .ip2-rowi { grid-template-columns: 44px minmax(0, 1fr); } .ip2-rowi p { grid-column: 2; } .ip2-rowi h3 { color: var(--hx-ink); } .ip2-rowi p { opacity: 1; } }

/* path: horizontal scroll inside a sticky section */
.ip-track:has(.ip2-path) { background: var(--hx-night); }
.ip2-path { border-radius: 0; padding-bottom: clamp(60px, 6vw, 90px); }
.ip2-path.is-h { height: 100vh; display: flex; flex-direction: column; justify-content: center; padding-top: 0; padding-bottom: 0; }
.ip2-path.is-h > .container-wide, .ip2-path.is-h > .ip2-viewport { width: 100%; }
.ip2-path-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px 40px; }
.ip2-path-head .hx-head { margin-bottom: 0; }
.ip2-prog { display: grid; grid-template-columns: repeat(3, auto); gap: 10px 22px; min-width: min(420px, 100%); }
.ip2-prog > div { grid-column: 1 / -1; height: 3px; border-radius: 3px; background: rgba(252,247,235,.14); overflow: hidden; }
.ip2-prog > div i { display: block; height: 100%; background: var(--intigris-coral); transform-origin: left; transform: scaleX(0); }
.ip2-prog span { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.45); transition: color .5s ease; }
.ip2-prog span.on { color: #fcf7eb; }
.ip2-viewport { margin-top: clamp(32px, 4vw, 56px); overflow: hidden; }
.ip2-rail { list-style: none; margin: 0; padding: 0 0 0 0; display: flex; gap: 20px; will-change: transform; }
.ip2-panel { flex: 0 0 min(760px, 72vw); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 28px; align-items: center; padding: clamp(26px, 3vw, 40px); border-radius: 28px; background: rgba(252,247,235,.05); border: 1px solid rgba(252,247,235,.1); opacity: .45; transition: opacity .7s cubic-bezier(.16,1,.3,1), border-color .7s ease, background .7s ease; }
.ip2-panel.on { opacity: 1; border-color: rgba(255,95,54,.45); background: rgba(252,247,235,.08); }
.ip2-panel h3 { margin: 8px 0 10px; font-size: clamp(32px, 3.4vw, 54px); font-weight: 500; letter-spacing: -.03em; color: #fcf7eb; }
.ip2-panel p { margin: 0; color: rgba(252,247,235,.74); font-size: 17px; line-height: 1.55; }
.ip2-m { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--hx-coral); }
.ip2-link { display: inline-flex; gap: 8px; margin-top: 16px; color: #fcf7eb; font-weight: 500; text-decoration: underline; text-decoration-color: rgba(255,95,54,.7); text-underline-offset: 5px; }
.ip2-vis { position: relative; min-height: 200px; border-radius: 20px; background: rgba(0,0,0,.25); padding: 20px; }
.ip2-vis--pilot { display: grid; grid-template-columns: repeat(6, 1fr); gap: 8px; align-content: center; }
.ip2-vis--pilot span { display: grid; gap: 8px; }
.ip2-vis--pilot span i { height: 90px; border-radius: 10px; background: rgba(252,247,235,.1); position: relative; overflow: hidden; }
.ip2-vis--pilot span i::after { content: ''; position: absolute; inset: 0; background: linear-gradient(var(--intigris-coral), #ffb08f); transform: scaleY(0); transform-origin: bottom; transition: transform .8s cubic-bezier(.16,1,.3,1) calc(var(--w) * 120ms); }
.ip2-panel.on .ip2-vis--pilot span i::after { transform: scaleY(1); }
.ip2-vis--pilot em { font-style: normal; font-size: 10.5px; color: rgba(252,247,235,.6); text-align: center; }
.ip2-vis--pilot b { grid-column: 1 / -1; justify-self: end; margin-top: 6px; padding: 6px 12px; border-radius: 999px; background: #fcf7eb; color: var(--hx-ink); font-size: 11px; letter-spacing: .1em; text-transform: uppercase; font-weight: 500; }
.ip2-vis--prod { display: grid; grid-template-columns: repeat(10, 1fr); gap: 10px; align-content: center; }
.ip2-vis--prod i { aspect-ratio: 1; border-radius: 50%; background: rgba(252,247,235,.12); transition: background .5s ease calc(var(--k) * 30ms), box-shadow .5s ease calc(var(--k) * 30ms); }
.ip2-vis--prod i:first-child { background: var(--intigris-coral); }
.ip2-panel.on .ip2-vis--prod i { background: var(--intigris-coral); box-shadow: 0 0 10px rgba(255,95,54,.5); }
.ip2-vis--run { display: grid; place-items: center; aspect-ratio: auto; }
.ip2-vis--run span { position: absolute; left: 50%; top: 50%; width: 0; height: 0; transform: rotate(var(--a)) translateY(-82px); }
.ip2-vis--run span i { position: absolute; left: -12px; top: -12px; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; font-style: normal; font-size: 10px; background: rgba(252,247,235,.1); color: rgba(252,247,235,.7); transform: rotate(calc(-1 * var(--a))); transition: background .4s ease calc(var(--k) * 90ms), color .4s ease calc(var(--k) * 90ms); }
.ip2-panel.on .ip2-vis--run span i { background: var(--intigris-coral); color: #1d0e05; }
.ip2-vis--run b { display: grid; place-items: center; width: 64px; height: 64px; border-radius: 50%; background: #fcf7eb; color: var(--intigris-coral); }
.ip2-vis--run b svg { width: 30px; height: 30px; }
@media (prefers-reduced-motion: no-preference) { .ip2-panel.on .ip2-vis--run b svg { animation: ip2Spin 6s linear infinite; } }
@keyframes ip2Spin { to { transform: rotate(360deg); } }
@media (max-width: 999px), (max-height: 699px) {
  .ip2-rail { flex-direction: column; transform: none !important; }
  .ip2-panel { flex-basis: auto; opacity: 1; }
}
@media (max-width: 760px) { .ip2-panel { grid-template-columns: 1fr; } }

/* plans: comparison grid */
.ip2-plans .hx-head { max-width: none; } .ip2-plans .hx-h2 em { display: block; }
.ip2-cmp { margin-top: clamp(36px, 4vw, 56px); border-radius: 28px; background: #fff; border: 1px solid rgba(42,23,8,.08); box-shadow: 0 30px 60px -45px rgba(42,23,8,.45); overflow: hidden; }
.ip2-cmp-row { display: grid; grid-template-columns: minmax(0, 1.5fr) repeat(3, minmax(0, 1fr)); align-items: center; border-bottom: 1px solid rgba(42,23,8,.07); }
.ip2-cmp-row > span { padding: 16px 22px; }
.ip2-cmp-row > span:first-child { font-size: 15.5px; color: var(--hx-ink); }
.ip2-cmp-head > span:first-child { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-muted); }
.ip2-cmp-plan { display: grid; gap: 2px; justify-items: center; text-align: center; padding-top: 26px !important; position: relative; }
.ip2-cmp-plan b { font-size: 20px; font-weight: 500; letter-spacing: -.02em; }
.ip2-cmp-plan small { font-size: 13.5px; color: var(--hx-muted); }
.ip2-cmp-plan em { position: absolute; top: 8px; font-style: normal; font-size: 10px; letter-spacing: .14em; text-transform: uppercase; color: var(--intigris-coral); }
.ip2-cmp-cell { display: grid; place-items: center; align-self: stretch; }
.ip2-cmp-cell.hot, .ip2-cmp-plan.hot { background: rgba(255,95,54,.07); }
.ip2-cmp-cell i.yes { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--intigris-coral); color: #fff; transform: scale(0); transition: transform .5s cubic-bezier(.16,1,.3,1) calc(var(--r) * 50ms); }
.ip2-plans.in .ip2-cmp-cell i.yes { transform: none; }
.ip2-cmp-cell i.yes svg { width: 15px; height: 15px; }
.ip2-cmp-cell i.no { width: 14px; height: 2px; border-radius: 2px; background: rgba(42,23,8,.18); }
.ip2-cmp-foot { border-bottom: 0; }
.ip2-cmp-foot > span:first-child { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-muted); }
.ip2-cmp-foot .hx-btn { padding: 12px 18px; font-size: 14.5px; }
.ip2-cmp-foot .ip2-cmp-cell { padding: 18px 10px; }
.sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; }
@media (max-width: 760px) {
  .ip2-cmp-row { grid-template-columns: minmax(0, 1.3fr) repeat(3, 44px); }
  .ip2-cmp-row > span { padding: 12px 10px; }
  .ip2-cmp-plan small, .ip2-cmp-plan em { display: none; }
  .ip2-cmp-plan b { font-size: 11px; writing-mode: vertical-rl; transform: rotate(180deg); }
  .ip2-cmp-foot { display: none; }
}

/* workplace + lead */
.ip2-wp { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(28px, 5vw, 80px); align-items: center; }
.ip2-toolwords { display: grid; gap: 4px; }
.ip2-toolwords .hx-mask { display: block; overflow: hidden; }
.ip2-tool { display: block; font-size: clamp(48px, 6.4vw, 108px); font-weight: 500; letter-spacing: -.045em; line-height: 1; color: transparent; -webkit-text-stroke: 1.5px var(--hx-ink); transition: color .5s ease; }
.ip2-tool:hover { color: var(--intigris-coral); -webkit-text-stroke-color: var(--intigris-coral); }
.ip2-checks { list-style: none; margin: 24px 0 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 12px 24px; }
.ip2-checks li { display: flex; gap: 12px; align-items: flex-start; font-size: 15.5px; line-height: 1.45; color: var(--hx-ink); }
.ip2-checks li span { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--intigris-coral); color: #fff; }
.ip2-checks li svg { width: 14px; height: 14px; }
.ip2-frac { position: relative; overflow: hidden; margin-top: clamp(48px, 6vw, 88px); display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 56px); align-items: center; padding: clamp(28px, 4vw, 56px); border-radius: 36px; background: var(--intigris-coral); color: #1d0e05; }
.ip2-frac.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.ip2-frac .ip2-m { color: #1d0e05; opacity: .75; }
.ip2-frac h3 { margin: 10px 0 12px; font-size: clamp(28px, 3vw, 44px); font-weight: 500; letter-spacing: -.03em; line-height: 1.08; }
.ip2-frac h3 em { font-style: normal; color: #fcf7eb; }
.ip2-frac p { margin: 0 0 22px; font-size: 16.5px; line-height: 1.55; color: rgba(29,14,5,.82); max-width: 54ch; }
.ip2-frac .hx-btn--glow { background: var(--hx-ink); color: #fcf7eb; box-shadow: none; }
.ip2-week { display: grid; grid-template-columns: repeat(5, 1fr); gap: 8px; }
.ip2-day { display: grid; align-content: space-between; min-height: 150px; padding: 14px 12px; border-radius: 18px; background: rgba(252,247,235,.22); }
.ip2-day .hx-mono { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; }
.ip2-day em { font-style: normal; font-size: 13.5px; font-weight: 500; }
.ip2-day.on { background: var(--hx-ink); color: #fcf7eb; box-shadow: 0 24px 40px -24px rgba(29,14,5,.6); }
.ip2-week-stats { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 6px; }
.ip2-week-stats div { padding: 12px 14px; border-radius: 16px; background: #fcf7eb; }
.ip2-week-stats b { display: block; font-size: 22px; font-weight: 500; letter-spacing: -.02em; }
.ip2-week-stats span { font-size: 13px; color: var(--hx-muted); }
@media (max-width: 899px) { .ip2-wp, .ip2-frac { grid-template-columns: 1fr; } .ip2-checks { grid-template-columns: 1fr; } }
`;
