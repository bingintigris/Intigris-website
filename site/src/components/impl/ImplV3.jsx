/* ==================================================================== */
/*  /ai-implementations · V3 'Control room' (Bing 2026-12-08)            */
/*  Bolder: a coral hero with a wide live agent console, 'what we build' */
/*  as a stage with tabs that play by themselves, a sticky rollout stage */
/*  (one team → everyone → run), a plan picker, the fractional AI lead   */
/*  and the FAQ.                                                         */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import {
  Head, useGsap, useIn, spot, Arrow, Icon, reduced, scrollToId, NeuralCanvas, HxStyles, AiFaq,
  MiniAgent, MiniFlow, MiniCrm, MiniHub, MiniDoc, MiniRouter, MiniWorkplace,
} from '../home/HomeAI.jsx';
import { HERO, FACTS, BUILD, WORKPLACE, FRAC, PATH, PLANS, PLANS_HEAD, BRIDGE, IMPL_FAQ, Ico, useCycle, useStickyProgress, IMPL_BASE_CSS } from './ImplShared.jsx';

const MINI = { agent: MiniAgent, flow: MiniFlow, crm: MiniCrm, hub: MiniHub, doc: MiniDoc, router: MiniRouter };

/* ---------- hero: headline left, wide console of three agents at work ---------- */
const AGENTS = () => [
  { t: tx('Quote agent', 'Offerte-agent'), steps: [tx('Meeting notes in', 'Gespreksnotities binnen'), tx('Drafting the quote', 'Concept opstellen'), tx('Waiting for the consultant', 'Wacht op consultant')] },
  { t: tx('Invoice agent', 'Factuur-agent'), steps: [tx('Invoice received', 'Factuur binnen'), tx('PO match in the ERP', 'PO-match in het ERP'), tx('Waiting for Finance', 'Wacht op Finance')] },
  { t: tx('Service agent', 'Service-agent'), steps: [tx('New ticket', 'Nieuw ticket'), tx('Summary + answer', 'Samenvatting + antwoord'), tx('Waiting for the agent desk', 'Wacht op servicedesk')] },
];
function Console() {
  const A = AGENTS();
  const n = useCycle(4, { step: 1500, hold: 2600 });
  return (
    <div className="i3-console" aria-hidden="true">
      <div className="i3-con-top hx-mono"><span><i />{tx('YOUR AGENTS · TODAY', 'JE AGENTS · VANDAAG')}</span><span>{tx('a person approves every step that matters', 'een mens keurt elke belangrijke stap goed')}</span></div>
      <div className="i3-con-grid">
        {A.map((a, i) => {
          const k = Math.max(0, Math.min(3, n - i * .5 | 0));
          return (
            <div key={a.t} className="i3-agent">
              <div className="i3-agent-h"><span className="i3-agent-ico"><Icon k="agent" /></span><b>{a.t}</b><span className={'i3-pill hx-mono' + (k >= 3 ? ' ask' : '')}>{k >= 3 ? tx('approve?', 'goedkeuren?') : tx('working', 'bezig')}</span></div>
              <ul>{a.steps.map((s, j) => <li key={s} className={j < k ? 'done' : j === k ? 'run' : ''}><i>{j < k ? <Ico k="check" /> : null}</i>{s}</li>)}</ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}
function V3Hero({ onCta }) {
  const ref = useRef(null);
  const h = HERO();
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.i3-eyebrow', { y: 14, opacity: 0, duration: .6 }, .1)
      .from('.i3-side > *', { y: 20, opacity: 0, duration: .8, stagger: .08 }, '-=.6')
      .from('.i3-console', { y: 60, opacity: 0, clipPath: 'inset(0 0 40% 0 round 28px)', duration: 1.2 }, '-=.5')
      .from('.i3-agent', { y: 24, opacity: 0, duration: .7, stagger: .1 }, '-=.8');
  });
  const toBuild = (e) => { e.preventDefault(); scrollToId('ip-build'); };
  return (
    <section className="hx-hero hx-hero--page i3-hero" data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      <div className="container-wide i3-hero-inner">
        <div className="i3-top">
          <div>
            <span className="hx-eyebrow i3-eyebrow"><i />{h.eyebrow}</span>
            <h1 className="hx-h1">
              <span className="hx-mask"><span className="hx-line">{h.a}</span></span>
              <span className="hx-mask"><span className="hx-line">{h.b}</span></span>
            </h1>
          </div>
          <div className="i3-side">
            <p className="hx-hero-lede">{h.lede}</p>
            <div className="hx-hero-ctas">
              <a className="hx-btn hx-btn--glow" href="#ip-build" onClick={toBuild}>{h.primary} <Arrow /></a>
              <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{h.secondary}</button>
            </div>
          </div>
        </div>
        <Console />
        <ul className="i3-facts">{FACTS().map(([k, t]) => <li key={t}><Ico k={k} />{t}</li>)}</ul>
      </div>
      <HxStyles />
    </section>
  );
}

/* ---------- what we build: a stage, tabs that play by themselves ---------- */
function V3Build() {
  const B = BUILD();
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  const [ref, inV] = useIn(.35);
  const DUR = 5200;
  useEffect(() => {
    if (!inV || hold || reduced()) return undefined;
    const t = setTimeout(() => setCur((c) => (c + 1) % B.length), DUR);
    return () => clearTimeout(t);
  }, [cur, inV, hold]);
  const b = B[cur];
  const M = MINI[b.mini];
  return (
    <section id="ip-build" className={'hx-sheet hx-dark i3-build' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('WHAT WE BUILD', 'WAT WE BOUWEN')} a={tx('System-independent,', 'Systeemonafhankelijk,')} b={tx('built on what you have.', 'gebouwd op wat je hebt.')} />
        <div className="i3-stage" onPointerEnter={() => setHold(true)} onPointerLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div className="i3-tabs" role="tablist" aria-label={tx('What we build', 'Wat we bouwen')}>
            {B.map((x, i) => (
              <button key={x.k} type="button" role="tab" aria-selected={i === cur} className={'i3-tab' + (i === cur ? ' on' : '') + (hold ? ' held' : '')} onClick={() => setCur(i)} style={{ '--dur': DUR + 'ms' }}>
                <span className="i3-tab-ico"><Icon k={x.k} /></span>{x.t}
                <i className="i3-tab-bar" aria-hidden="true" key={i === cur ? 'on' + cur : 'off'} />
              </button>
            ))}
          </div>
          <div className="i3-panel hx-spot" role="tabpanel" onPointerMove={spot}>
            <div className="i3-panel-vis" key={b.k}><M /></div>
            <div className="i3-panel-copy" key={'c' + b.k}><h3>{b.t}</h3><p>{b.d}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- rollout stage: scroll from one team to everyone to run ---------- */
function V3Path() {
  const trackRef = useRef(null), secRef = useRef(null), fillRef = useRef(null);
  const [st, setSt] = useState(0);
  const P = PATH();
  const { stick } = useStickyProgress(trackRef, secRef, (q) => {
    if (fillRef.current) fillRef.current.style.transform = `scaleX(${q})`;
    const n = q > .66 ? 2 : q > .3 ? 1 : 0;
    setSt((s) => (n > s ? n : s));
  });
  const seats = 64, lit = st === 0 ? 8 : seats;
  const s = P[st];
  return (
    <div className={'ip-track' + (stick ? ' on' : '')} ref={trackRef} style={{ '--run': '150vh' }}>
      <section id="ip-path" className={'hx-sheet hx-light hx-light--2 ip-stick i3-path i3-st' + st} ref={secRef}>
        <div className="container-wide">
          <Head center eyebrow={tx('HOW WE GET THERE', 'ZO PAKKEN WE HET AAN')} a={tx('One team first,', 'Eerst één team,')} b={tx('then everyone.', 'dan iedereen.')} />
          <div className="i3-roll">
            <div className="i3-steps">
              {P.map((p, i) => (
                <button key={p.k} type="button" className={'i3-step' + (i === st ? ' on' : '') + (i < st ? ' done' : '')} onClick={() => !stick && setSt(i)} tabIndex={stick ? -1 : 0}>
                  <span className="hx-mono">{p.m}</span><b>{p.t}</b>
                </button>
              ))}
              <div className="i3-steps-bar" aria-hidden="true"><i ref={fillRef} /></div>
            </div>
            <div className="i3-board">
              <div className="i3-seats" aria-hidden="true">{Array.from({ length: seats }, (_, i) => <i key={i} className={i < lit ? 'on' : ''} style={{ '--k': i }} />)}</div>
              <div className="i3-badges" aria-hidden="true">
                {[[tx('Security', 'Beveiliging'), 1], [tx('Monitoring', 'Monitoring'), 1], [tx('Documentation', 'Documentatie'), 1], [tx('Monthly report', 'Maandrapportage'), 2], [tx('Improvement round', 'Verbeterronde'), 2]].map(([t, at]) => (
                  <span key={t} className={'hx-mono' + (st >= at ? ' on' : '')}><Ico k="check" />{t}</span>
                ))}
              </div>
              <div className="i3-copy" key={s.k} aria-live="polite">
                <h3>{s.t}</h3><p>{s.d}</p>
                {s.link && <a className="i3-link" href={s.link[0]} onClick={s.link[0][0] === '#' ? (e) => { e.preventDefault(); scrollToId('manage'); } : undefined}>{s.link[1]} <Arrow /></a>}
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="ip-runway" aria-hidden="true" />
    </div>
  );
}

/* ---------- plans: pick a level, the list builds up ---------- */
function V3Plans({ onCta }) {
  const [ref, inV] = useIn(.2);
  const H = PLANS_HEAD();
  const P = PLANS();
  const [pick, setPick] = useState(1);
  const own = P.map((p, i) => (i === 0 ? p.li : p.li.slice(1)));
  return (
    <section id="manage" className={'hx-sheet hx-light i3-plans' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide i3-plans-grid">
        <div>
          <Head eyebrow={H.eyebrow} a={H.a} b={H.b} lede={H.lede} />
          <div className="i3-seg" role="radiogroup" aria-label={tx('Choose a plan', 'Kies een plan')}>
            {P.map((p, i) => (
              <button key={p.k} type="button" role="radio" aria-checked={i === pick} className={i === pick ? 'on' : ''} onClick={() => setPick(i)}>
                {p.tag}{p.badge && <em className="hx-mono">{p.badge}</em>}
              </button>
            ))}
          </div>
        </div>
        <div className={'i3-plan i3-plan--' + P[pick].tone + ' hx-spot'} onPointerMove={spot}>
          <span className="hx-mono i3-plan-tag">{P[pick].tag}</span>
          <h3 key={pick}>{P[pick].t}</h3>
          {P[pick].note && <p className="i3-plan-note">{P[pick].note}</p>}
          <ul>
            {own.slice(0, pick + 1).map((list, lvl) => list.map((l, j) => (
              <li key={l} className={lvl === pick ? 'new' : 'old'} style={{ '--j': j }}>
                <span><Ico k={lvl === pick ? 'plus' : 'check'} /></span>{l}
                {lvl < pick && j === 0 && <em className="hx-mono">{tx('from', 'uit')} {P[lvl].tag}</em>}
              </li>
            )))}
          </ul>
          <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{H.cta} <Arrow /></button>
        </div>
      </div>
    </section>
  );
}

/* ---------- workplace + fractional AI lead + Salesforce bridge ---------- */
function V3Lead({ onCta }) {
  const ref = useRef(null);
  const W = WORKPLACE(), F = FRAC(), B = BRIDGE();
  useGsap(ref, ({ gsap }) => {
    gsap.from('.i3-wp-vis', { y: 50, opacity: 0, rotate: -2, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.i3-wp', start: 'top 80%' } });
    gsap.from('.hx-frac', { y: 80, opacity: 0, scale: .97, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.hx-frac', start: 'top 85%' } });
    gsap.from('.hx-week-days > div', { y: 24, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.hx-week', start: 'top 85%' } });
  });
  return (
    <section id="ip-workplace" className="hx-sheet hx-light hx-light--2 hx-run i3-lead" ref={ref}>
      <div className="container-wide">
        <div className="i3-wp">
          <div>
            <Head eyebrow={W.eyebrow} a={W.a} b={W.b} lede={W.lede} />
            <ul className="i3-checks">{W.li.map((l) => <li key={l}><span><Ico k="check" /></span>{l}</li>)}</ul>
          </div>
          <div className="i3-wp-vis"><div className="i3-wp-tools hx-mono">{W.tools.map((t) => <span key={t}>{t}</span>)}</div><MiniWorkplace /></div>
        </div>
        <div id="fractional-ai-lead" className="hx-frac" onPointerMove={spot}>
          <div className="hx-frac-copy">
            <span className="hx-eyebrow"><i />{F.tag}</span>
            <h3>{F.a} <em>{F.b}</em></h3>
            <p>{F.p}</p>
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{F.b2} <Arrow /></button>
          </div>
          <div className="hx-week" aria-hidden="true">
            <div className="hx-week-days">{F.days.map((d, i) => <div key={d} className={i === 2 ? 'on' : ''}><span className="hx-mono">{d}</span>{i === 2 && <em>{tx('AI lead', 'AI-lead')}</em>}</div>)}</div>
            <div className="hx-week-stats">{F.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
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

export function ImplV3({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <V3Hero onCta={onCta} />
      <div className="hx-root hx-root--ip3" ref={ref}>
        <V3Build />
        <V3Path />
        <V3Plans onCta={onCta} />
        <V3Lead onCta={onCta} />
        <AiFaq onCta={onCta} id="ip-faq" items={IMPL_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: IMPL_BASE_CSS + V3_CSS }} />
      </div>
    </>
  );
}

const V3_CSS = `
/* hero */
.i3-hero { z-index: 3; }
.hx-hero.i3-hero .hx-h1 { font-size: clamp(42px, 4.6vw, 84px); }
.i3-hero-inner { position: relative; z-index: 2; }
.i3-top { display: grid; grid-template-columns: minmax(0, 1.55fr) minmax(0, .85fr); gap: 24px clamp(32px, 5vw, 80px); align-items: end; }
.i3-side .hx-hero-lede { margin-top: 0; }
.i3-console { margin-top: clamp(36px, 4vw, 56px); padding: 18px; border-radius: 28px; background: rgba(29,14,5,.82); color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(60,15,0,.7); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.i3-con-top { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 6px 20px; padding: 4px 8px 14px; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.6); }
.i3-con-top i { display: inline-block; width: 8px; height: 8px; margin-right: 8px; border-radius: 50%; background: #5fd18a; box-shadow: 0 0 10px #5fd18a; animation: hxPulse 1.8s ease-in-out infinite; }
.i3-con-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.i3-agent { padding: 16px; border-radius: 20px; background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.08); }
.i3-agent-h { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
.i3-agent-h b { font-weight: 500; font-size: 15px; }
.i3-agent-ico { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 10px; background: var(--intigris-coral); color: #fff; }
.i3-agent-ico svg { width: 17px; height: 17px; }
.i3-pill { margin-left: auto; padding: 4px 9px; border-radius: 999px; font-size: 10px; letter-spacing: .1em; text-transform: uppercase; background: rgba(252,247,235,.12); transition: background .4s ease, color .4s ease; }
.i3-pill.ask { background: #fcf7eb; color: var(--intigris-coral); animation: hxPulse 1.2s ease-in-out infinite; }
.i3-agent ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.i3-agent li { display: flex; align-items: center; gap: 10px; font-size: 14px; color: rgba(252,247,235,.45); transition: color .5s ease; }
.i3-agent li i { flex: none; display: grid; place-items: center; width: 18px; height: 18px; border-radius: 50%; border: 1px solid rgba(252,247,235,.25); transition: background .5s ease, border-color .5s ease; }
.i3-agent li i svg { width: 11px; height: 11px; }
.i3-agent li.run { color: #fcf7eb; } .i3-agent li.run i { border-color: var(--intigris-coral); box-shadow: 0 0 0 4px rgba(255,95,54,.2); }
.i3-agent li.done { color: rgba(252,247,235,.85); } .i3-agent li.done i { background: var(--intigris-coral); border-color: var(--intigris-coral); color: #fff; }
.i3-facts { list-style: none; margin: 22px 0 0; padding: 0; display: flex; flex-wrap: wrap; gap: 10px 28px; color: #1d0e05; font-weight: 500; font-size: 15px; }
.i3-facts li { display: inline-flex; align-items: center; gap: 10px; }
.i3-facts svg { width: 20px; height: 20px; }
@media (max-width: 1000px) { .i3-top { grid-template-columns: 1fr; } .i3-con-grid { grid-template-columns: 1fr; } .i3-agent:nth-child(n+2) { display: none; } }
.hx-root--ip3::before { content: ''; display: block; height: 56px; margin-top: -56px; background: var(--hx-night); }
.hx-root--ip3 > .hx-sheet.hx-dark:first-child { background: var(--hx-night); }

/* build stage */
.i3-build .hx-head { max-width: none; } .i3-build .hx-h2 em { display: block; }
.i3-stage { display: grid; grid-template-columns: minmax(260px, .8fr) minmax(0, 1.6fr); gap: 18px; margin-top: clamp(36px, 4vw, 56px); }
.i3-tabs { display: grid; gap: 6px; align-content: start; }
.i3-tab { position: relative; overflow: hidden; display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-radius: 16px; border: 1px solid rgba(252,247,235,.08); background: transparent; color: rgba(252,247,235,.6); font: inherit; font-size: 16.5px; font-weight: 500; text-align: left; cursor: pointer; transition: background .4s ease, color .4s ease, border-color .4s ease; }
.i3-tab:hover { color: #fcf7eb; border-color: rgba(252,247,235,.2); }
.i3-tab.on { background: rgba(252,247,235,.08); color: #fcf7eb; border-color: rgba(255,95,54,.5); }
.i3-tab:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.i3-tab-ico { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 10px; background: rgba(252,247,235,.08); transition: background .4s ease; }
.i3-tab-ico svg { width: 18px; height: 18px; }
.i3-tab.on .i3-tab-ico { background: var(--intigris-coral); color: #fff; }
.i3-tab-bar { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: var(--intigris-coral); transform-origin: left; transform: scaleX(0); }
.i3-build.in .i3-tab.on .i3-tab-bar { animation: i3Bar var(--dur) linear forwards; }
.i3-tab.on.held .i3-tab-bar { animation-play-state: paused; }
@keyframes i3Bar { to { transform: scaleX(1); } }
.i3-panel { position: relative; overflow: hidden; display: grid; grid-template-rows: minmax(260px, 1fr) auto; border-radius: 28px; background: rgba(252,247,235,.05); border: 1px solid rgba(252,247,235,.1); }
.i3-panel.hx-spot::before { background: radial-gradient(480px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.16), transparent 60%); }
.i3-panel-vis { position: relative; min-height: 260px; margin: 14px 14px 22px; border-radius: 20px; overflow: hidden; background: linear-gradient(180deg, #f6f1e7, #efe8da); color: var(--hx-ink); transform-origin: center; animation: i3In .7s cubic-bezier(.16,1,.3,1); }
.i3-panel-copy { padding: 0 clamp(24px, 3vw, 40px) clamp(24px, 3vw, 36px); animation: i3In .7s cubic-bezier(.16,1,.3,1) .06s both; }
.i3-panel-copy h3 { margin: 0 0 8px; font-size: clamp(26px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.03em; color: #fcf7eb; }
.i3-panel-copy p { margin: 0; color: rgba(252,247,235,.74); font-size: 17px; line-height: 1.55; max-width: 60ch; }
@keyframes i3In { from { opacity: 0; transform: translateY(14px); filter: blur(6px); } to { opacity: 1; transform: none; filter: none; } }
@media (max-width: 899px) { .i3-stage { grid-template-columns: 1fr; } .i3-tabs { grid-template-columns: 1fr 1fr; } .i3-tab { font-size: 14.5px; padding: 12px; } }

/* rollout stage */
.ip-track:has(.i3-path) { background: var(--hx-paper-2); }
.i3-path { border-radius: 0; }
.i3-path .hx-head { max-width: none; } .i3-path .hx-h2 em { display: block; }
.i3-roll { margin-top: clamp(28px, 3vw, 44px); display: grid; gap: 18px; }
.i3-steps { position: relative; display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; padding-bottom: 14px; }
.i3-step { display: grid; gap: 4px; padding: 14px 18px; border-radius: 18px; border: 1px solid rgba(42,23,8,.1); background: #fff; color: var(--hx-muted); text-align: left; font: inherit; cursor: default; transition: background .6s ease, color .6s ease, border-color .6s ease; }
.i3-step .hx-mono { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; }
.i3-step b { font-size: 20px; font-weight: 500; letter-spacing: -.02em; color: var(--hx-ink); }
.i3-step.on { background: var(--hx-ink); border-color: var(--hx-ink); color: rgba(252,247,235,.7); }
.i3-step.on b { color: #fcf7eb; }
.i3-step.done { border-color: rgba(255,95,54,.45); }
.i3-steps-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; border-radius: 3px; background: rgba(42,23,8,.1); overflow: hidden; }
.i3-steps-bar i { display: block; height: 100%; background: var(--intigris-coral); transform-origin: left; transform: scaleX(0); }
.i3-board { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); grid-template-areas: 'seats copy' 'badges copy'; gap: 18px clamp(24px, 4vw, 64px); align-items: center; padding: clamp(24px, 3vw, 40px); border-radius: 28px; background: #fff; border: 1px solid rgba(42,23,8,.08); box-shadow: 0 30px 60px -45px rgba(42,23,8,.45); }
.i3-seats { grid-area: seats; display: grid; grid-template-columns: repeat(16, 1fr); gap: 6px; }
.i3-seats i { aspect-ratio: 1; border-radius: 30%; background: rgba(42,23,8,.08); transition: background .5s ease calc(var(--k) * 14ms), transform .5s cubic-bezier(.16,1,.3,1) calc(var(--k) * 14ms); }
.i3-seats i.on { background: var(--intigris-coral); }
.i3-st2 .i3-seats i.on { animation: i3Beat 2.4s ease-in-out infinite; animation-delay: calc(var(--k) * 40ms); }
@keyframes i3Beat { 50% { background: #ffb08f; } }
.i3-badges { grid-area: badges; display: flex; flex-wrap: wrap; gap: 8px; }
.i3-badges span { display: inline-flex; align-items: center; gap: 6px; padding: 7px 12px; border-radius: 999px; font-size: 11px; letter-spacing: .1em; text-transform: uppercase; background: rgba(42,23,8,.05); color: rgba(42,23,8,.35); transition: background .5s ease, color .5s ease; }
.i3-badges span svg { width: 13px; height: 13px; opacity: 0; transition: opacity .5s ease; }
.i3-badges span.on { background: var(--hx-ink); color: #fcf7eb; }
.i3-badges span.on svg { opacity: 1; }
.i3-copy { grid-area: copy; animation: i3In .7s cubic-bezier(.16,1,.3,1); }
.i3-copy h3 { margin: 0 0 10px; font-size: clamp(30px, 3vw, 46px); font-weight: 500; letter-spacing: -.03em; color: var(--hx-ink); }
.i3-copy p { margin: 0; font-size: 17px; line-height: 1.55; color: var(--hx-muted); }
.i3-link { display: inline-flex; gap: 8px; margin-top: 14px; font-weight: 500; color: var(--hx-ink); text-decoration: underline; text-decoration-color: var(--intigris-coral); text-underline-offset: 5px; }
@media (max-width: 899px) { .i3-board { grid-template-columns: 1fr; grid-template-areas: 'copy' 'seats' 'badges'; } .i3-steps { grid-template-columns: 1fr; } .i3-step { cursor: pointer; } }

/* plans */
.i3-plans-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 80px); align-items: center; }
.i3-plans .hx-h2 em { display: block; }
.i3-seg { display: inline-flex; flex-wrap: wrap; gap: 4px; margin-top: 28px; padding: 5px; border-radius: 999px; background: rgba(42,23,8,.06); }
.i3-seg button { position: relative; display: inline-flex; align-items: center; gap: 8px; padding: 12px 20px; border: 0; border-radius: 999px; background: transparent; color: var(--hx-muted); font: inherit; font-size: 15.5px; font-weight: 500; cursor: pointer; transition: background .35s cubic-bezier(.16,1,.3,1), color .35s ease, box-shadow .35s ease; }
.i3-seg button:hover { color: var(--hx-ink); }
.i3-seg button.on { background: #fff; color: var(--hx-ink); box-shadow: 0 8px 20px -10px rgba(42,23,8,.35); }
.i3-seg button em { font-style: normal; font-size: 9.5px; letter-spacing: .12em; text-transform: uppercase; padding: 3px 7px; border-radius: 999px; background: var(--intigris-coral); color: #fff; }
.i3-seg button:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.i3-plan { position: relative; overflow: hidden; padding: clamp(26px, 3vw, 40px); border-radius: 32px; background: #fff; border: 1px solid rgba(42,23,8,.08); box-shadow: 0 30px 60px -40px rgba(42,23,8,.45); transition: background .5s ease, color .5s ease; }
.i3-plan--coral { background: var(--intigris-coral); color: #1d0e05; border-color: transparent; }
.i3-plan--night { background: var(--hx-night); color: #fcf7eb; border-color: transparent; }
.i3-plan-tag { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; opacity: .75; }
.i3-plan h3 { margin: 8px 0 6px; font-size: clamp(28px, 2.8vw, 42px); font-weight: 500; letter-spacing: -.03em; animation: i3In .6s cubic-bezier(.16,1,.3,1); }
.i3-plan-note { margin: 0 0 6px; opacity: .75; }
.i3-plan ul { list-style: none; margin: 18px 0 24px; padding: 0; display: grid; gap: 8px; }
.i3-plan li { display: flex; align-items: center; gap: 12px; font-size: 16px; animation: i3In .5s cubic-bezier(.16,1,.3,1) both; animation-delay: calc(var(--j) * 60ms); }
.i3-plan li span { flex: none; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: rgba(42,23,8,.08); }
.i3-plan li span svg { width: 13px; height: 13px; }
.i3-plan li.new span { background: var(--hx-ink); color: #fcf7eb; }
.i3-plan--night li.new span { background: var(--intigris-coral); color: #fff; }
.i3-plan--night li span, .i3-plan--coral li.old span { background: rgba(252,247,235,.18); }
.i3-plan li.old { opacity: .7; }
.i3-plan li em { margin-left: auto; font-style: normal; font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .7; }
.i3-plan--coral .hx-btn--glow { background: var(--hx-ink); color: #fcf7eb; box-shadow: none; }
@media (max-width: 899px) { .i3-plans-grid { grid-template-columns: 1fr; } }

/* workplace */
.i3-wp { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 80px); align-items: center; margin-bottom: clamp(36px, 4vw, 56px); }
.i3-checks { list-style: none; margin: 22px 0 0; padding: 0; display: grid; gap: 10px; }
.i3-checks li { display: flex; align-items: center; gap: 12px; font-size: 16px; font-weight: 500; color: var(--hx-ink); }
.i3-checks li span { flex: none; display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--intigris-coral); color: #fff; }
.i3-checks li svg { width: 14px; height: 14px; }
.i3-wp-vis { position: relative; min-height: 300px; border-radius: 32px; background: linear-gradient(180deg, #f6f1e7, #efe8da); color: var(--hx-ink); box-shadow: 0 30px 60px -45px rgba(42,23,8,.45), inset 0 0 0 1px rgba(42,23,8,.06); overflow: hidden; padding-top: 60px; }
.i3-wp-tools { position: absolute; top: 18px; left: 18px; right: 18px; display: flex; gap: 8px; z-index: 2; }
.i3-wp-tools span { padding: 6px 12px; border-radius: 999px; background: var(--hx-ink); color: #fcf7eb; font-size: 11px; letter-spacing: .08em; }
.i3-wp-vis .hx-mini { transform: scale(1.15); top: 40px; }
@media (max-width: 899px) { .i3-wp { grid-template-columns: 1fr; } }
`;
