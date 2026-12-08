/* ==================================================================== */
/*  AI-ify scan page · the method as two sections (Bing 2026-12-07: 'B1 for part one, B2   */
/*  for part two').                                                                         */
/*  Part 1 · the scan: brown info tile left + steps 1-4 as white 2x2 cards (bento, like    */
/*  the W4 'Why Intigris' design). Part 2 · the upgrade, on a dark sheet: coral tile left  */
/*  + steps 5-8 as row cards with an animated icon (StepAnims.jsx). Variations M1-M5 /     */
/*  B1-B3: git history. 2026-12-07: go/no-go pill and output labels removed (Bing).        */
/* ==================================================================== */
import React, { useEffect, useState } from 'react';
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
  up: { tag: tx('AI-IFY UPGRADE · STEPS 5–8', 'AI-IFY-UPGRADE · STAP 5–8'), t: tx('From plan to a working pilot.', 'Van plan naar werkende pilot.'),
    segs: [tx('To-be', 'To-be'), tx('Plan', 'Plannen'), tx('Build', 'Bouwen'), tx('Measure', 'Meten')],
    p: tx('We redesign the process, build 1 to 3 agents in your own systems and measure the effect against the baseline from the scan.',
      'We herontwerpen het proces, bouwen 1 tot 3 agents in je eigen systemen en meten het effect tegen de nulmeting uit de scan.'),
    stats: [['4–6 wk', tx('duration', 'doorlooptijd')], ['1–3', 'agents'], ['Go / no-go', tx('to production', 'richting productie')]],
    b: tx('Discuss a pilot', 'Bespreek een pilot') },
});
const PART = () => [
  { e: tx('THE METHOD · PART 1', 'DE METHODE · DEEL 1'), a: tx('First the scan:', 'Eerst de scan:'), b: tx('insight in four steps.', 'inzicht in vier stappen.'),
    l: tx('The first four steps form the AI-ify scan. You end with a business case on the table, and decide whether we carry on.', 'De eerste vier stappen vormen de AI-ify-scan. Je eindigt met een business case op tafel en beslist of we verdergaan.') },
  { e: tx('THE METHOD · PART 2', 'DE METHODE · DEEL 2'), a: tx('Then the upgrade:', 'Dan de upgrade:'), b: tx('from plan to result.', 'van plan naar resultaat.'),
    l: tx('Only after your go. Steps 5 to 8 turn the best use case into a working pilot, measured against where you started.', 'Pas na jouw go. Stap 5 tot 8 maken van de beste use case een werkende pilot, gemeten tegen waar je begon.') },
];
const PartHead = ({ n, center }) => { const p = PART()[n]; return <Head center={center} eyebrow={p.e} a={p.a} b={p.b} lede={p.l} />; };

function BtTile({ k, tone, onCta, v = 0 }) {
  const d = TILE()[k];
  const tag = <span className="bt-tile-tag hx-mono">{d.tag}</span>;
  const btn = <button type="button" className="bt-btn" onClick={onCta}>{d.b} <Arrow /></button>;
  const wrap = (cls, inner) => <div className={'bt-tile bt-tile--' + tone + ' ' + cls + ' hx-spot'} onPointerMove={spot}>{inner}</div>;
  /* part 1 · 'track' (Bing picked V4 on 2026-12-08): steps as connected nodes that light up, stats as pills */
  if (k === 'scan') return wrap('bt-v4', <>
    {tag}<h3>{d.t}</h3>
    <div className="v4-track"><div className="v4-line"><i className="v4-fill" /><i className="v4-dot" /></div>
      <ol className="v4-nodes">{d.segs.map((x, i) => <li key={x} style={{ '--i': i }}><b /><span className="hx-mono">{x}</span></li>)}</ol></div>
    <p>{d.p}</p>
    <div className="v4-pills">{d.stats.map(([val, l]) => <span key={l}><b>{val}</b>{l}</span>)}</div>
    {btn}</>);
  /* part 2 · temporary alternatives (?tv=1..4, Bing 2026-12-08) */
  if (v === 1) return wrap('w1', <>
    <div className="w1-main">{tag}<h3>{d.t}</h3><p>{d.p}</p></div>
    <div className="w1-perf" aria-hidden="true" />
    <div className="w1-stub">
      <div className="w1-route">
        <div><span className="hx-mono">{tx('From', 'Van')}</span><b>{d.segs[0]}</b></div>
        <div className="w1-path" aria-hidden="true"><i /></div>
        <div className="w1-to"><span className="hx-mono">{tx('To', 'Naar')}</span><b>{d.segs[3]}</b></div>
      </div>
      <div className="w1-via hx-mono">via {d.segs[1]} · {d.segs[2]}</div>
      <div className="w1-fields">{d.stats.map(([val, l]) => <div key={l}><span className="hx-mono">{l}</span><b>{val}</b></div>)}</div>
      <div className="w1-foot"><span className="w1-code" aria-hidden="true" />{btn}</div>
    </div></>);
  if (v === 2) return wrap('w2', <>
    {tag}
    <div className="w2-top">
      <div className="w2-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle cx="60" cy="60" r="50" className="w2-track" />
          {d.segs.map((x, i) => <circle key={x} cx="60" cy="60" r="50" pathLength="100" className="w2-arc" style={{ '--i': i, strokeDashoffset: -25 * i }} />)}
          <g className="w2-orbit"><circle cx="60" cy="10" r="3.2" /></g>
        </svg>
        <div className="w2-mid"><b>{d.stats[0][0]}</b><span>{d.stats[0][1]}</span></div>
      </div>
      <ol className="w2-legend">{d.segs.map((x, i) => <li key={x} style={{ '--i': i }}><span className="hx-mono">{pad(i + 5)}</span>{x}</li>)}</ol>
    </div>
    <h3>{d.t}</h3><p>{d.p}</p>
    <div className="w2-foot"><div className="w2-mini">{d.stats.slice(1).map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>{btn}</div></>);
  if (v === 3) return wrap('w3', <>
    {tag}<h3>{d.t}</h3><p>{d.p}</p>
    <div className="w3-term">
      <div className="w3-bar" aria-hidden="true"><i /><i /><i /><span className="hx-mono">ai-ify-upgrade · pilot.log</span></div>
      <div className="w3-log hx-mono">
        <div className="w3-cmd" style={{ '--d': '0s' }}>$ ai-ify upgrade --use-case best</div>
        {d.segs.map((x, i) => <div key={x} className="w3-step" style={{ '--d': (0.6 + i * 0.6) + 's' }}><em>✓</em><span>{x}</span><i /><b>{tx('done', 'klaar')}</b></div>)}
        {d.stats.map(([val, l], i) => <div key={l} className="w3-kv" style={{ '--d': (3.2 + i * 0.35) + 's' }}><span>{l}</span><b>{val}</b></div>)}
        <div className="w3-cur" style={{ '--d': '4.4s' }}>$ <u /></div>
      </div>
    </div>
    {btn}</>);
  if (v === 4) {
    const items = [...d.stats.map(([val, l]) => val + ' ' + l), ...d.segs];
    const row = (hide) => <div className="w4-row" aria-hidden={hide || undefined}>{items.map((x) => <span key={x}>{x}<i>✦</i></span>)}</div>;
    return wrap('w4', <>
      {tag}<h3>{d.t}</h3><p>{d.p}</p>
      <div className="w4-tick hx-mono"><div className="w4-belt">{row(false)}{row(true)}</div></div>
      <button type="button" className="w4-btn" onClick={onCta}><span>{d.b}</span><i><Arrow /></i></button></>);
  }
  const segs = <div className="bt-segs">{d.segs.map((x, i) => <div key={x} style={{ '--i': i }}><i /><span className="hx-mono">{x}</span></div>)}</div>;
  const stats = <div className="bt-stats">{d.stats.map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>;
  return wrap('', <>{tag}<h3>{d.t}</h3>{segs}<p>{d.p}</p>{stats}{btn}</>);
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
  /* temporary: ?tv=1..4 previews alternatives for the part 2 card (Bing 2026-12-08) */
  const [tv, setTv] = useState(0);
  useEffect(() => { const v = +new URLSearchParams(window.location.search).get('tv'); if (v >= 1 && v <= 4) setTv(v); }, []);
  const [refA, inA] = useIn(.15); const [refB, inB] = useIn(.15);
  return (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt1-grid"><BtTile k="scan" tone="night" onCta={onCta} />{[0, 1, 2, 3].map((i) => <BtCard key={i} i={i} />)}</div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-dark bt bt--dark' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <PartHead n={1} /><div className="bt2-grid"><BtTile k="up" tone="coral" onCta={onCta} v={tv} /><div className="bt2-list">{[4, 5, 6, 7].map((i) => <BtCard key={i} i={i} row />)}</div></div>
      </div></section>
      <style dangerouslySetInnerHTML={{ __html: BT_CSS + TV_CSS + SA_CSS }} />
    </>
  );
}

const CORAL = 'linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%)';
const NIGHT = 'radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night)';
const BT_CSS = `
.bt .hx-head { margin-bottom: 40px; } .bt .hx-h2 { font-size: clamp(36px, 4.4vw, 64px); }
/* part 2: title and subtitle each on one row (Bing 2026-12-08) */
@media (min-width: 1100px) { #ai-upgrade .hx-head { max-width: none; } #ai-upgrade .hx-h2, #ai-upgrade .hx-lede { max-width: none; white-space: nowrap; } #ai-upgrade .hx-h2 { font-size: clamp(36px, 3.6vw, 60px); } }
.bt-tile { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 18px; padding: clamp(28px, 3vw, 40px); border-radius: 28px; color: #fcf7eb; opacity: 0; transform: translateY(20px); transition: opacity .7s ease, transform .8s cubic-bezier(.22,.61,.36,1); }
.bt.in .bt-tile { opacity: 1; transform: none; }
.bt-tile--night { background: ${NIGHT}; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.bt-tile--coral { background: ${CORAL}; box-shadow: 0 40px 80px -40px rgba(200,65,26,.7); }
.bt-tile--night.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.2), transparent 60%); }
.bt-tile--coral.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.bt-tile-tag { align-self: flex-start; padding: 6px 10px; border-radius: 8px; font-size: 10.5px; letter-spacing: .12em; }
.bt-tile--night .bt-tile-tag { background: rgba(255,95,54,.18); color: #ff9166; } .bt-tile--coral .bt-tile-tag { background: rgba(252,247,235,.2); color: #fff; }
.bt-tile h3 { margin: 0; font-size: clamp(26px, 2.4vw, 36px); font-weight: 500; letter-spacing: -.03em; line-height: 1.08; color: #fcf7eb; text-wrap: balance; }
.bt-segs { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 8px; }
.bt-segs i { position: relative; display: block; height: 3px; border-radius: 3px; overflow: hidden; background: rgba(252,247,235,.18); }
.bt-segs i::after { content: ''; position: absolute; inset: 0; background: var(--intigris-coral); transform: scaleX(0); transform-origin: left; transition: transform .6s ease calc(.5s + var(--i) * .35s); }
.bt-tile--coral .bt-segs i::after { background: #fcf7eb; }
.bt.in .bt-segs i::after { transform: scaleX(1); }
.bt-segs span { display: block; margin-top: 8px; font-size: 10px; letter-spacing: .1em; text-transform: uppercase; opacity: .75; }
.bt-tile p { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(252,247,235,.82); }
.bt-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
.bt-stats div { padding: 14px; border-radius: 16px; background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.12); }
.bt-tile--coral .bt-stats div { background: rgba(252,247,235,.14); border-color: rgba(252,247,235,.26); }
.bt-stats b { display: block; white-space: nowrap; font-size: clamp(15px, 1.3vw, 19px); font-weight: 500; letter-spacing: -.02em; color: #ff9166; } .bt-tile--coral .bt-stats b { color: #fff; }
.bt-stats span { font-size: 12.5px; opacity: .75; }
.bt-btn { margin-top: auto; align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; padding: 15px 22px; border: 0; border-radius: 16px; font: inherit; font-size: 15px; font-weight: 500; line-height: 1; cursor: pointer; transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease, background-color .3s ease, color .3s ease; }
.bt-btn .hx-arrow { transition: transform .3s cubic-bezier(.22,.61,.36,1); } .bt-btn:hover { transform: translateY(-2px); } .bt-btn:hover .hx-arrow { transform: translateX(5px); }
.bt-tile--night .bt-btn { background: var(--intigris-coral); color: #fff; } .bt-tile--night .bt-btn:hover { background: #fff; color: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(255,95,54,.6); }
.bt-tile--coral .bt-btn { background: #fcf7eb; color: var(--hx-ink); } .bt-tile--coral .bt-btn:hover { background: #fff; color: var(--intigris-coral); box-shadow: 0 14px 28px -12px rgba(80,20,0,.55); }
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
@media (prefers-reduced-motion: reduce) { .bt-tile, .bt-card { opacity: 1; transform: none; transition: none; } .bt-segs i::after { transform: scaleX(1); transition: none; } }
`;

/* left cards: part 1 'track' (V4) + temporary part 2 alternatives (?tv=1..4) */
const TV_CSS = `
.bt-tile--night { --acc: #ff9166; --line: rgba(252,247,235,.16); }
.bt-tile--coral { --acc: #fff; --line: rgba(252,247,235,.32); }
/* part 1 · track */
.bt-v4 { gap: 20px; }
.bt-v4 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.v4-track { position: relative; padding: 6px 0 2px; }
.v4-line { position: absolute; left: 12.5%; right: 12.5%; top: 14px; height: 2px; border-radius: 2px; background: var(--line); }
.v4-fill { position: absolute; inset: 0; border-radius: 2px; background: var(--acc); transform: scaleX(0); transform-origin: left; transition: transform 1.8s cubic-bezier(.5,0,.2,1) .4s; }
.bt.in .v4-fill { transform: scaleX(1); }
.v4-dot { position: absolute; top: 50%; left: 0; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #fff; box-shadow: 0 0 14px 3px rgba(255,255,255,.8); animation: v4Run 3.4s ease-in-out 2.4s infinite both; opacity: 0; }
@keyframes v4Run { 0% { left: 0; opacity: 0; } 12%, 88% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
.v4-nodes { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.v4-nodes li { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.v4-nodes b { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--line); background: #1d130d; transition: border-color .4s ease calc(.5s + var(--i) * .45s), background-color .4s ease calc(.5s + var(--i) * .45s), box-shadow .4s ease calc(.5s + var(--i) * .45s); }
.bt.in .v4-nodes b { border-color: var(--acc); background: var(--acc); box-shadow: 0 0 0 5px color-mix(in srgb, var(--acc) 22%, transparent); }
.v4-nodes span { font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .85; }
.v4-pills { margin-top: auto; display: flex; flex-wrap: wrap; gap: 8px; }
.v4-pills span { display: inline-flex; align-items: baseline; gap: 7px; padding: 9px 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 13px; color: rgba(252,247,235,.8); }
.v4-pills b { font-size: 14.5px; font-weight: 600; color: var(--acc); white-space: nowrap; }
.bt-v4 .bt-btn { margin-top: 0; }

/* part 2 · W1 pilot ticket */
.w1 { --pad: clamp(28px, 3vw, 40px); gap: 0; padding: 0; }
.w1-main { display: flex; flex-direction: column; gap: 16px; padding: var(--pad) var(--pad) 26px; }
.w1 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.w1-perf { position: relative; height: 0; border-top: 2px dashed rgba(255,255,255,.5); margin: 0 18px; }
.w1-perf::before, .w1-perf::after { content: ''; position: absolute; top: -15px; width: 28px; height: 28px; border-radius: 50%; background: var(--hx-night, #120c08); }
.w1-perf::before { left: -33px; } .w1-perf::after { right: -33px; }
.w1-stub { flex: 1; display: flex; flex-direction: column; gap: 16px; padding: 24px var(--pad) var(--pad); background: rgba(0,0,0,.08); }
.w1-route { display: flex; align-items: flex-end; gap: 14px; }
.w1-route > div:not(.w1-path) { display: flex; flex-direction: column; gap: 4px; }
.w1-route span { font-size: 10.5px; letter-spacing: .14em; text-transform: uppercase; opacity: .75; }
.w1-route b { font-size: clamp(26px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.035em; line-height: 1; }
.w1-to { text-align: right; align-items: flex-end; }
.w1-path { position: relative; flex: 1; height: 2px; margin-bottom: 14px; background: repeating-linear-gradient(90deg, rgba(255,255,255,.7) 0 6px, transparent 6px 12px); }
.w1-path::after { content: '→'; position: absolute; right: -4px; top: -11px; font-size: 16px; }
.w1-path i { position: absolute; top: -4px; left: 0; width: 10px; height: 10px; border-radius: 50%; background: #fff; box-shadow: 0 0 12px #fff; animation: w1Fly 3s ease-in-out infinite; }
@keyframes w1Fly { 0% { left: 0; opacity: 0; } 15%, 80% { opacity: 1; } 100% { left: calc(100% - 10px); opacity: 0; } }
.w1-via { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; opacity: .8; }
.w1-fields { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1px; border-radius: 14px; overflow: hidden; background: rgba(255,255,255,.28); }
.w1-fields div { display: flex; flex-direction: column; gap: 6px; padding: 12px 14px; background: #f26a3b; }
.w1-fields span { font-size: 10px; letter-spacing: .12em; text-transform: uppercase; opacity: .8; }
.w1-fields b { font-size: clamp(16px, 1.4vw, 20px); font-weight: 500; white-space: nowrap; }
.w1-foot { margin-top: auto; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
.w1-code { width: 132px; height: 38px; opacity: .85; background: repeating-linear-gradient(90deg, #fff 0 2px, transparent 2px 4px, #fff 4px 5px, transparent 5px 8px, #fff 8px 11px, transparent 11px 13px, #fff 13px 14px, transparent 14px 17px); }
.w1 .bt-btn { margin-top: 0; }

/* part 2 · W2 progress ring */
.w2 { gap: 20px; }
.w2-top { display: flex; align-items: center; gap: clamp(20px, 2.6vw, 36px); }
.w2-ring { position: relative; flex: none; width: clamp(150px, 13vw, 200px); aspect-ratio: 1; }
.w2-ring svg { width: 100%; height: 100%; transform: rotate(-90deg); overflow: visible; }
.w2-track { fill: none; stroke: rgba(255,255,255,.22); stroke-width: 7; }
.w2-arc { fill: none; stroke: #fff; stroke-width: 7; stroke-linecap: round; stroke-dasharray: 0 100; transition: stroke-dasharray .7s cubic-bezier(.5,0,.2,1) calc(.5s + var(--i) * .55s); }
.bt.in .w2-arc { stroke-dasharray: 21 79; }
.w2-ring svg .w2-orbit { transform-box: view-box; transform-origin: 60px 60px; animation: w2Orb 6s linear infinite; fill: #fff; filter: drop-shadow(0 0 4px #fff); }
@keyframes w2Orb { to { transform: rotate(360deg); } }
.w2-mid { position: absolute; inset: 0; display: grid; place-content: center; text-align: center; }
.w2-mid b { font-size: clamp(28px, 2.6vw, 40px); font-weight: 500; letter-spacing: -.04em; line-height: 1; white-space: nowrap; }
.w2-mid span { margin-top: 4px; font-size: 12.5px; opacity: .8; }
.w2-legend { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.w2-legend li { display: flex; align-items: baseline; gap: 12px; font-size: clamp(17px, 1.5vw, 21px); font-weight: 500; letter-spacing: -.02em; opacity: .4; transition: opacity .5s ease calc(.7s + var(--i) * .55s); }
.bt.in .w2-legend li { opacity: 1; }
.w2-legend span { font-size: 11px; letter-spacing: .1em; opacity: .8; }
.w2 h3 { font-size: clamp(28px, 2.6vw, 38px); }
.w2-foot { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 20px; border-top: 1px solid var(--line); }
.w2-mini { display: flex; gap: 26px; }
.w2-mini b { display: block; font-size: 18px; font-weight: 500; white-space: nowrap; } .w2-mini span { font-size: 12.5px; opacity: .8; }
.w2 .bt-btn { margin-top: 0; }

/* part 2 · W3 console */
.w3 { gap: 18px; }
.w3 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.w3-term { margin-top: auto; border-radius: 18px; overflow: hidden; background: #160d08; box-shadow: 0 24px 50px -26px rgba(60,15,0,.8), inset 0 0 0 1px rgba(255,255,255,.08); }
.w3-bar { display: flex; align-items: center; gap: 7px; padding: 11px 14px; background: rgba(255,255,255,.05); border-bottom: 1px solid rgba(255,255,255,.06); }
.w3-bar i { width: 10px; height: 10px; border-radius: 50%; background: rgba(255,255,255,.18); } .w3-bar i:first-child { background: var(--intigris-coral); }
.w3-bar span { margin-left: 8px; font-size: 11px; letter-spacing: .06em; color: rgba(252,247,235,.5); }
.w3-log { display: grid; gap: 7px; padding: 16px 18px 18px; font-size: 13px; color: rgba(252,247,235,.85); }
.w3-log > div { animation: w3Line 9s ease var(--d) infinite both; }
@keyframes w3Line { 0% { opacity: 0; transform: translateY(4px); } 4%, 90% { opacity: 1; transform: none; } 96%, 100% { opacity: 0; } }
.w3-cmd { color: #ff9166; }
.w3-step { display: flex; align-items: center; gap: 10px; }
.w3-step em { font-style: normal; color: #7fd49b; }
.w3-step i { flex: 1; height: 1px; background: repeating-linear-gradient(90deg, rgba(252,247,235,.3) 0 2px, transparent 2px 6px); }
.w3-step b { font-weight: 400; color: #7fd49b; }
.w3-kv { display: flex; justify-content: space-between; gap: 16px; } .w3-kv:first-of-type { margin-top: 6px; }
.w3-kv span { color: rgba(252,247,235,.55); } .w3-kv b { font-weight: 500; color: #ff9166; }
.w3-cur u { display: inline-block; width: 8px; height: 15px; vertical-align: -2px; background: #fcf7eb; text-decoration: none; animation: w3Blink 1s steps(1) infinite; }
@keyframes w3Blink { 50% { opacity: 0; } }
.w3 .bt-btn { margin-top: 0; }

/* part 2 · W4 poster */
.w4 { gap: 22px; padding-bottom: 0; }
.w4 h3 { font-size: clamp(46px, 4.8vw, 80px); line-height: .95; letter-spacing: -.05em; max-width: 9ch; }
.w4 p { max-width: 38ch; }
.w4-tick { margin: auto calc(-1 * clamp(28px, 3vw, 40px)) 0; overflow: hidden; border-top: 1px solid rgba(255,255,255,.35); border-bottom: 1px solid rgba(255,255,255,.35); background: rgba(0,0,0,.08); }
.w4-belt { display: flex; width: max-content; animation: w4Roll 26s linear infinite; }
.w4-row { display: flex; }
.w4-row span { display: inline-flex; align-items: center; gap: 18px; padding: 14px 0 14px 18px; font-size: 12.5px; letter-spacing: .12em; text-transform: uppercase; white-space: nowrap; }
.w4-row i { font-style: normal; opacity: .6; }
@keyframes w4Roll { to { transform: translateX(-50%); } }
.w4:hover .w4-belt { animation-play-state: paused; }
.w4-btn { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 0 calc(-1 * clamp(28px, 3vw, 40px)); padding: 22px clamp(28px, 3vw, 40px); border: 0; background: transparent; color: #fff; font: inherit; font-size: clamp(20px, 1.8vw, 26px); font-weight: 500; letter-spacing: -.02em; text-align: left; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.w4-btn i { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #fcf7eb; color: var(--intigris-coral); transition: transform .4s cubic-bezier(.22,.61,.36,1); }
.w4-btn:hover { background: #fcf7eb; color: var(--hx-ink); } .w4-btn:hover i { transform: rotate(-45deg); background: var(--intigris-coral); color: #fff; }

@media (max-width: 599px) {
  .w1-fields { grid-template-columns: 1fr 1fr; } .w1-code { display: none; }
  .w1-fields div:nth-child(3) { grid-column: span 2; }
  .w3-log { font-size: 11.5px; padding: 14px; }
  .w2-top { flex-direction: column; align-items: flex-start; }
}
@media (prefers-reduced-motion: reduce) { .v4-fill { transform: scaleX(1); transition: none; } .v4-dot, .w1-path i, .w2-orbit, .w4-belt, .w3-log > div { animation: none !important; opacity: 1; } .w2-arc { stroke-dasharray: 21 79; transition: none; } }
`;
