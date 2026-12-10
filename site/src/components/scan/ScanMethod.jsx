/* ==================================================================== */
/*  AI-ify scan page · the method as two sections (Bing 2026-12-07: 'B1 for part one, B2   */
/*  for part two').                                                                         */
/*  Part 1 · the scan: brown info tile left + steps 1-4 as white 2x2 cards (bento, like    */
/*  the W4 'Why Intigris' design). Part 2 · the upgrade, on a dark sheet: coral tile left  */
/*  + steps 5-8 as row cards with an animated icon (StepAnims.jsx). Variations M1-M5 /     */
/*  B1-B3: git history. 2026-12-07: go/no-go pill and output labels removed (Bing).        */
/*  2026-12-08: left cards redesigned: part 1 = V4 'track', part 2 = W4 'poster' (Bing).  */
/* ==================================================================== */
import React from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useIn, spot, STEPS, Icon, Arrow } from '../home/HomeAI.jsx';
import { StepAnim, SA_CSS } from './StepAnims.jsx';

const pad = (n) => String(n).padStart(2, '0');
const STEP = () => tx('step', 'stap');
const IC = ['team', 'route', 'scan', 'spark', 'flow', 'doc', 'build', 'run'];
const TILE = () => ({
  scan: { tag: tx('AI-IFY SCAN · STEPS 1–4', 'AI-IFY-SCAN · STAP 1–4'), t: tx('Opportunities mapped, with a business case.', 'Kansen in kaart, met een business case.'),
    segs: [tx('Intake', 'Intake'), tx('As-is', 'As-is'), tx('Identify', 'Identificeren'), tx('Assess', 'Beoordelen')],
    p: tx('We look at how the work runs today, with the people who do it. You end with an opportunity map, the top 3 use cases with savings in hours and euros, and a 90-day roadmap.',
      'We kijken hoe het werk nu loopt, samen met de mensen die het doen. Je eindigt met een kansenkaart, de top-3 use cases met besparing in uren en euro’s en een roadmap voor 90 dagen.'),
    stats: [[tx('± 2 wk', '± 2 wk'), tx('duration', 'doorlooptijd')], ['≤ 3', tx('processes', 'processen')], ['Go / no-go', tx('you decide', 'jij beslist')]],
    b: tx('Request the scan', 'Vraag de scan aan') },
  up: { tag: tx('AI-IFY UPGRADE · STEPS 5–8', 'AI-IFY-UPGRADE · STAP 5–8'), t: tx('A working pilot in four steps.', 'Een werkende pilot in vier stappen.'),
    segs: [tx('To-be', 'To-be'), tx('Plan', 'Plannen'), tx('Build', 'Bouwen'), tx('Measure', 'Meten')],
    p: tx('We redesign the process, build 1 to 3 agents in your own systems and measure the effect against the baseline from the scan.',
      'We herontwerpen het proces, bouwen 1 tot 3 agents in je eigen systemen en meten het effect tegen de nulmeting uit de scan.'),
    stats: [['4–6 wk', tx('duration', 'doorlooptijd')], ['1–3', 'agents'], ['Go / no-go', tx('to production', 'richting productie')]],
    b: tx('Discuss a pilot', 'Bespreek een pilot') },
});
const PART = () => [
  { e: tx('THE METHOD · PART 1', 'DE METHODE · DEEL 1'), a: tx('AI-ify scan:', 'AI-ify-scan:'), b: tx('insight in four steps.', 'inzicht in vier stappen.'),
    l: tx('The first four steps form the AI-ify scan. You end with a business case on the table, and decide whether we carry on.', 'De eerste vier stappen vormen de AI-ify-scan. Je eindigt met een business case op tafel en beslist of we verdergaan.') },
  { e: tx('THE METHOD · PART 2', 'DE METHODE · DEEL 2'), a: tx('AI-ify upgrade:', 'AI-ify-upgrade:'), b: tx('from insights to results.', 'van inzicht naar resultaat.'),
    l: tx('Only after your go. Steps 5 to 8 turn the best use case into a working pilot, measured against where you started.', 'Pas na jouw go. Stap 5 tot 8 maken van de beste use case een werkende pilot, gemeten tegen waar je begon.') },
];
const PartHead = ({ n, center }) => { const p = PART()[n]; return <Head center={center} eyebrow={p.e} a={p.a} b={p.b} lede={p.l} />; };

/* facts as a flip board: one fact at a time, flipping up (Bing picked S3 on 2026-12-08) */
const FLIP_T = 4000;
function FlipBoard({ items }) {
  const n = items.length;
  const [idx, setIdx] = React.useState(0);       // 0..n (n = copy of item 0, for a seamless loop)
  const [anim, setAnim] = React.useState(true);  // false while snapping back from the copy to 0
  const [tick, setTick] = React.useState(0);     // bumped on click to restart the timer
  const reduce = React.useRef(false);
  React.useEffect(() => { reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches; }, []);
  React.useEffect(() => {
    if (reduce.current) return undefined;
    const t = setInterval(() => { setAnim(true); setIdx((x) => (x >= n ? 1 : x + 1)); }, FLIP_T);
    return () => clearInterval(t);
  }, [n, tick]);
  const onEnd = () => { if (idx === n) { setAnim(false); setIdx(0); } };
  React.useEffect(() => { if (!anim) { const r = requestAnimationFrame(() => requestAnimationFrame(() => setAnim(true))); return () => cancelAnimationFrame(r); } return undefined; }, [anim]);
  const cur = idx % n;
  const go = (i) => { setAnim(true); setIdx(i); setTick((x) => x + 1); };
  return (
    <div className="sl3-wrap"><div className="sl3">
      <div className="sl3-win"><div className="sl3-list" onTransitionEnd={onEnd} style={{ transform: `translateY(calc(${-idx} * var(--h)))`, transition: anim && !reduce.current ? undefined : 'none' }}>
        {[...items, items[0]].map((x, i) => <div key={i} aria-hidden={i !== cur || i === n || undefined}><b>{x.v}</b><span>{x.l}</span></div>)}
      </div></div></div>
      <div className="sl3-dots" role="group" aria-label={tx('Key facts', 'Kerncijfers')}>{items.map((x, i) => <button type="button" key={i} className={i === cur ? 'on' : undefined} aria-pressed={i === cur} aria-label={`${x.v} ${x.l}`} onClick={() => go(i)}><i /></button>)}</div>
    </div>);
}
/* label on top: split badge, e.g. SCAN | STEPS 1–4 (Bing picked T3 on 2026-12-08) */
const Tag = ({ k }) => (
  <span className="tg3 hx-mono"><b>{k === 'scan' ? 'Scan' : 'Upgrade'}</b><span>{tx('Steps', 'Stap')} {k === 'scan' ? '1–4' : '5–8'}</span></span>
);
function BtTile({ k, tone, onCta }) {
  const d = TILE()[k];
  const [trRef, trIn] = useIn(.9); /* the track crosses once, when it is properly in view */
  const wrap = (cls, inner) => <div className={'bt-tile bt-tile--' + tone + ' ' + cls + ' hx-spot'} onPointerMove={spot}>{inner}</div>;
  const facts = <FlipBoard items={d.stats.map(([val, l]) => ({ v: val, l }))} />;
  /* part 1 · 'track': steps as connected nodes, a ball fills the line once */
  if (k === 'scan') return wrap('bt-v4', <>
    <Tag k={k} /><h3>{d.t}</h3>
    <div className={'v4-track' + (trIn ? ' go' : '')} ref={trRef}><div className="v4-line"><i className="v4-fill" /><i className="v4-dot" /></div>
      <ol className="v4-nodes">{d.segs.map((x, i) => <li key={x} style={{ '--i': i }}><b /><span className="hx-mono">{x}</span></li>)}</ol></div>
    <p>{d.p}</p>{facts}
    <button type="button" className="w4-btn" onClick={onCta}><span>{d.b}</span><i><Arrow /></i></button></>);
  /* part 2 · 'poster': oversized title, flip board with the facts, wide round-arrow button */
  return wrap('w4', <>
    <Tag k={k} /><h3>{d.t}</h3><p>{d.p}</p>{facts}
    <button type="button" className="w4-btn" onClick={onCta}><span>{d.b}</span><i><Arrow /></i></button></>);
}
function BtCard({ i, row }) {
  const S = STEPS();
  const n = <span className="hx-mono bt-n">{STEP()} {pad(i + 1)}</span>;
  return (
    <article className={'bt-card hx-spot' + (row ? ' bt-card--row bt-card--scene' : '')} style={{ '--i': i % 4 }} onPointerMove={spot}>
      {row ? (
        <><StepAnim i={i} /><div className="bt-card-body">{n}<h3>{S[i].t}</h3><p>{S[i].d}</p></div></>
      ) : (
        <><div className="bt-card-top"><span className="bt-ico"><Icon k={IC[i]} /></span>{n}</div><h3>{S[i].t}</h3><p>{S[i].d}</p></>
      )}
    </article>
  );
}
export function ScanMethod({ onCta }) {
  const [refA, inA] = useIn(.15); const [refB, inB] = useIn(.15);
  return (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt1-grid"><BtTile k="scan" tone="night" onCta={onCta} />{[0, 1, 2, 3].map((i) => <BtCard key={i} i={i} />)}</div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-dark bt bt--dark' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <PartHead n={1} /><div className="bt2-grid"><BtTile k="up" tone="coral" onCta={onCta} /><div className="bt2-list">{[4, 5, 6, 7].map((i) => <BtCard key={i} i={i} row />)}</div></div>
      </div></section>
      <style dangerouslySetInnerHTML={{ __html: BT_CSS + TV_CSS + SLTG_CSS + SA_CSS }} />
    </>
  );
}

const CORAL = 'linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%)';
const NIGHT = 'radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night)';
const BT_CSS = `
.bt .hx-head { margin-bottom: 40px; } .bt .hx-h2 { font-size: clamp(36px, 4.4vw, 64px); }
/* part 1: subtitle stretches across the section, one row on wide screens (Bing 2026-12-08) */
#ai-method .hx-head { max-width: none; } #ai-method .hx-lede { max-width: none; }
@media (min-width: 1200px) { #ai-method .hx-lede { white-space: nowrap; } }
/* part 2: title and subtitle each on one row (Bing 2026-12-08) */
@media (min-width: 1100px) { #ai-upgrade .hx-head { max-width: none; } #ai-upgrade .hx-h2, #ai-upgrade .hx-lede { max-width: none; white-space: nowrap; } #ai-upgrade .hx-h2 { font-size: clamp(36px, 3.6vw, 60px); } }
.bt-tile { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 18px; padding: clamp(28px, 3vw, 40px); border-radius: 28px; color: #fcf7eb; opacity: 0; transform: translateY(20px); transition: opacity .7s ease, transform .8s cubic-bezier(.22,.61,.36,1); }
.bt.in .bt-tile { opacity: 1; transform: none; }
.bt-tile--night { background: ${NIGHT}; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.bt-tile--coral { background: ${CORAL}; box-shadow: 0 40px 80px -40px rgba(200,65,26,.7); }
.bt-tile--night.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.2), transparent 60%); }
.bt-tile--coral.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.bt-tile h3 { margin: 0; font-size: clamp(26px, 2.4vw, 36px); font-weight: 500; letter-spacing: -.03em; line-height: 1.08; color: #fcf7eb; text-wrap: balance; }
.bt-tile p { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(252,247,235,.82); }
.bt-btn { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 15px 22px; border: 0; border-radius: 16px; font: inherit; font-size: 15px; font-weight: 500; line-height: 1; cursor: pointer; transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease, background-color .3s ease, color .3s ease; }
.bt-btn .hx-arrow { transition: transform .3s cubic-bezier(.22,.61,.36,1); } .bt-btn:hover { transform: translateY(-2px); } .bt-btn:hover .hx-arrow { transform: translateX(5px); }
.bt-tile--night .bt-btn { background: var(--intigris-coral); color: #fff; } .bt-tile--night .bt-btn:hover { background: #fff; color: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(255,95,54,.6); }
.bt-card { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 10px; padding: 26px; border-radius: 24px; background: #fff; box-shadow: 0 20px 50px -34px rgba(42,23,8,.4), 0 0 0 1px rgba(42,23,8,.07); opacity: 0; transform: translateY(20px);
  transition: opacity .6s ease calc(var(--i) * 100ms + .15s), transform .7s cubic-bezier(.22,.61,.36,1) calc(var(--i) * 100ms + .15s), box-shadow .3s ease; }
.bt.in .bt-card { opacity: 1; transform: none; }
.bt-card:hover { box-shadow: 0 30px 60px -34px rgba(42,23,8,.5), 0 0 0 1px rgba(255,95,54,.35); }
.bt-card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 6px; }
.bt-ico { flex: none; display: grid; place-items: center; width: 46px; height: 46px; border-radius: 14px; background: rgba(255,95,54,.12); color: var(--intigris-coral); } .bt-ico svg { width: 23px; height: 23px; }
.bt-n { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.bt-card h3 { margin: 0; font-size: 22px; font-weight: 500; letter-spacing: -.02em; line-height: 1.15; color: var(--hx-ink); }
.bt-card p { margin: 0; font-size: 14.5px; line-height: 1.5; color: var(--hx-muted); }
/* part 1 · bento: tile + 2x2 cards */
.bt1-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.bt1-grid > .bt-tile { grid-column: 1 / 3; grid-row: 1 / 3; }
@media (min-width: 900px) { .bt1-grid { grid-auto-rows: minmax(340px, auto); } .bt1-grid .bt-card { padding: 30px; gap: 14px; } .bt1-grid .bt-card h3 { margin-top: 10px; } .bt1-grid .bt-v4 { gap: 28px; justify-content: space-between; } .bt1-grid .bt-v4 .sl3-wrap { margin-top: 0; } .bt1-grid .bt-v4 .v4-track { margin: 6px 0; } }
/* part 2 · dark sheet: tile + row cards */
.bt2-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 16px; align-items: stretch; }
.bt2-list { display: grid; gap: 12px; }
.bt-card--row { flex-direction: row; align-items: flex-start; gap: 18px; padding: 22px 24px; }
.bt-card-body { flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.bt--dark .bt-card { background: rgba(252,247,235,.05); box-shadow: 0 0 0 1px rgba(252,247,235,.1); }
.bt--dark .bt-card:hover { box-shadow: 0 0 0 1px rgba(255,95,54,.45); }
.bt--dark .bt-card.hx-spot::before { background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.16), transparent 60%); }
.bt--dark .bt-card h3 { color: #fcf7eb; } .bt--dark .bt-card p { color: rgba(252,247,235,.7); }
.bt--dark .bt-ico { background: rgba(255,95,54,.18); }
@media (max-width: 899px) {
  .bt1-grid, .bt2-grid { grid-template-columns: 1fr; }
  .bt1-grid > .bt-tile { grid-column: auto; grid-row: auto; }
  .bt-card--row { gap: 14px; }
}
@media (prefers-reduced-motion: reduce) { .bt-tile, .bt-card { opacity: 1; transform: none; transition: none; } }
`;

/* left cards: part 1 'track' (V4) + part 2 'poster' (W4) */
const TV_CSS = `
.bt-tile--night { --acc: #ff9166; --line: rgba(252,247,235,.16); }
.bt-tile--coral { --acc: #fff; --line: rgba(252,247,235,.32); }
/* part 1 · track */
.bt-v4 { gap: 20px; }
.bt-v4 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.v4-track { position: relative; padding: 6px 0 2px; }
.v4-line { position: absolute; left: 12.5%; right: 12.5%; top: 14px; height: 3px; border-radius: 3px; background: rgba(252,247,235,.7); }
.v4-fill { position: absolute; inset: 0; border-radius: 3px; background: var(--intigris-coral); box-shadow: 0 0 10px rgba(255,95,54,.6); transform: scaleX(0); transform-origin: left; transition: transform 2.4s cubic-bezier(.45,0,.55,1) .5s; }
.v4-track.go .v4-fill { transform: scaleX(1); }
.v4-dot { position: absolute; top: 50%; left: 0; width: 12px; height: 12px; margin: -6px 0 0 -6px; border-radius: 50%; background: #fff; box-shadow: 0 0 0 3px rgba(255,95,54,.55), 0 0 16px 4px rgba(255,255,255,.7); opacity: 0; }
.v4-track.go .v4-dot { animation: v4Once 2.4s cubic-bezier(.45,0,.55,1) .5s 1 both, v4Out .4s ease 2.9s 1 both; }
@keyframes v4Once { from { left: 0; opacity: 1; } to { left: 100%; opacity: 1; } }
@keyframes v4Out { from { opacity: 1; } to { opacity: 0; } }
.v4-nodes { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.v4-nodes li { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.v4-nodes b { width: 18px; height: 18px; border-radius: 50%; border: 2px solid rgba(252,247,235,.7); background: #1d130d; transition: border-color .35s ease calc(.5s + var(--i) * .8s), background-color .35s ease calc(.5s + var(--i) * .8s), box-shadow .35s ease calc(.5s + var(--i) * .8s); }
.v4-track.go .v4-nodes b { border-color: var(--acc); background: var(--acc); box-shadow: 0 0 0 5px color-mix(in srgb, var(--acc) 22%, transparent); }
.v4-nodes span { font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .85; }
@media (max-width: 520px) { .v4-nodes span { font-size: 9px; letter-spacing: .04em; } }
.bt-v4 .bt-btn { margin-top: 0; }

/* part 2 · W4 poster */
.w4 { gap: 22px; padding-bottom: 0; }
.w4 h3 { font-size: clamp(46px, 4.8vw, 80px); line-height: .95; letter-spacing: -.05em; max-width: none; text-wrap: pretty; }
.w4 p { max-width: none; }
.w4-btn { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 0 calc(-1 * clamp(28px, 3vw, 40px)); padding: 22px clamp(28px, 3vw, 40px); border: 0; background: transparent; color: #fff; font: inherit; font-size: clamp(20px, 1.8vw, 26px); font-weight: 500; letter-spacing: -.02em; text-align: left; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.w4-btn i { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #fcf7eb; color: var(--intigris-coral); transition: transform .4s cubic-bezier(.22,.61,.36,1); }
.w4-btn:hover { background: #fcf7eb; color: var(--hx-ink); } .w4-btn:hover i { transform: rotate(-45deg); background: var(--intigris-coral); color: #fff; }

@media (prefers-reduced-motion: reduce) { .v4-fill { transform: scaleX(1); transition: none; } .v4-dot { animation: none !important; opacity: 0 !important; } }
`;

/* facts flip board + split label */
const SLTG_CSS = `
.bt-v4 .sl3-wrap, .w4 .sl3-wrap { margin-top: auto; }
.sl3-wrap { display: flex; flex-direction: row; align-items: center; gap: 18px; }
.sl3 { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 10px 22px; border-radius: 16px; flex: 0 0 50%; box-sizing: border-box; min-width: 0; background: rgba(252,247,235,.06); border: 1px solid var(--line); }
.bt-tile--coral .sl3 { background: rgba(0,0,0,.1); }
@media (max-width: 520px) { .sl3 { flex: 1 1 auto; padding: 10px 18px; } }
.sl3-win { --h: 56px; height: var(--h); overflow: hidden; }
.sl3-list { transition: transform .9s cubic-bezier(.7,0,.3,1); }
.sl3-list > div { height: var(--h); display: flex; flex-direction: column; justify-content: center; }
.sl3 b { font-size: clamp(24px, 2.1vw, 30px); font-weight: 500; letter-spacing: -.04em; line-height: 1; color: var(--acc); white-space: nowrap; }
.sl3-list span { margin-top: 5px; font-size: 13px; opacity: .75; }
.sl3-dots { display: flex; align-items: center; gap: 2px; }
.sl3-dots button { display: grid; place-items: center; height: 32px; padding: 0 5px; border: 0; background: none; cursor: pointer; border-radius: 8px; }
.sl3-dots button:focus-visible { outline: 2px solid var(--acc); outline-offset: 1px; }
.sl3-dots i { display: block; width: 12px; height: 12px; border-radius: 6px; background: var(--acc); opacity: .35; transition: width .9s cubic-bezier(.7,0,.3,1), opacity .9s ease; }
.sl3-dots button:hover i { opacity: .7; }
.sl3-dots button.on i { width: 36px; opacity: 1; }
.w4 .sl3-wrap + .w4-btn { margin-top: 4px; }
.bt-v4 { padding-bottom: 0; } .bt-v4 .w4-btn { margin-top: 0; }
.bt-v4 .w4-btn:hover { background: var(--intigris-coral); color: #fff; } .bt-v4 .w4-btn:hover i { background: #fcf7eb; color: var(--intigris-coral); }
.tg3 { align-self: flex-start; display: inline-flex; border-radius: 10px; overflow: hidden; border: 1px solid var(--acc); font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; }
.tg3 span { padding: 7px 12px; color: var(--acc); }
.tg3 b { padding: 7px 12px; font-weight: 600; background: var(--acc); color: #1d130d; }
.bt-tile--coral .tg3 b { color: var(--intigris-coral); }
@media (prefers-reduced-motion: reduce) { .sl3-list, .sl3-dots i { transition: none !important; } }
`;
