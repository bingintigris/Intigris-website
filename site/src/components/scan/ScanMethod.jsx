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
  const off = k === 'scan' ? 0 : 4;
  const tag = <span className="bt-tile-tag hx-mono">{d.tag}</span>;
  const btn = <button type="button" className="bt-btn" onClick={onCta}>{d.b} <Arrow /></button>;
  const wrap = (inner) => <div className={'bt-tile bt-tile--' + tone + (v ? ' bt-v' + v : '') + ' hx-spot'} onPointerMove={spot}>{inner}</div>;
  /* temporary redesigns of this card (?tv=1..5, Bing 2026-12-08) */
  if (v === 1) return wrap(<>
    <div className="v1-top">{tag}<span className="v1-num" aria-hidden="true">{k === 'scan' ? '01–04' : '05–08'}</span></div>
    <h3>{d.t}</h3><p>{d.p}</p>
    <div className="v1-flow hx-mono">{d.segs.map((x) => <span key={x}>{x}</span>)}</div>
    <div className="v1-stats">{d.stats.map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>
    {btn}</>);
  if (v === 2) return wrap(<>
    {tag}<h3>{d.t}</h3><p>{d.p}</p>
    <dl className="v2-spec">
      <div><dt className="hx-mono">{tx('Steps', 'Stappen')}</dt><dd>{d.segs.join(' · ')}</dd></div>
      {d.stats.map(([val, l]) => <div key={l}><dt className="hx-mono">{l}</dt><dd>{val}</dd></div>)}
    </dl>
    {btn}</>);
  if (v === 3) return wrap(<>
    {tag}
    <div className="v3-big"><b>{d.stats[0][0]}</b><span>{d.stats[0][1]}</span></div>
    <h3>{d.t}</h3><p>{d.p}</p>
    <ol className="v3-steps">{d.segs.map((x, i) => <li key={x}><span className="hx-mono">{pad(i + off + 1)}</span>{x}</li>)}</ol>
    <div className="v3-foot"><div className="v3-mini">{d.stats.slice(1).map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>{btn}</div></>);
  if (v === 4) return wrap(<>
    {tag}<h3>{d.t}</h3>
    <div className="v4-track"><div className="v4-line"><i className="v4-fill" /><i className="v4-dot" /></div>
      <ol className="v4-nodes">{d.segs.map((x, i) => <li key={x} style={{ '--i': i }}><b /><span className="hx-mono">{x}</span></li>)}</ol></div>
    <p>{d.p}</p>
    <div className="v4-pills">{d.stats.map(([val, l]) => <span key={l}><b>{val}</b>{l}</span>)}</div>
    {btn}</>);
  if (v === 5) return wrap(<>
    <span className="v5-eyebrow hx-mono"><i />{d.tag}</span><h3>{d.t}</h3><p>{d.p}</p>
    <div className="v5-stats">{d.stats.map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>
    <div className="v5-chips">{d.segs.map((x, i) => <span key={x}><em className="hx-mono">{i + off + 1}</em>{x}</span>)}</div>
    {btn}</>);
  const segs = <div className="bt-segs">{d.segs.map((x, i) => <div key={x} style={{ '--i': i }}><i /><span className="hx-mono">{x}</span></div>)}</div>;
  const stats = <div className="bt-stats">{d.stats.map(([val, l]) => <div key={l}><b>{val}</b><span>{l}</span></div>)}</div>;
  return wrap(<>{tag}<h3>{d.t}</h3>{segs}<p>{d.p}</p>{stats}{btn}</>);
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
  /* temporary: ?tv=1..5 previews redesigns of the two left cards (Bing 2026-12-08) */
  const [tv, setTv] = useState(0);
  useEffect(() => { const v = +new URLSearchParams(window.location.search).get('tv'); if (v >= 1 && v <= 5) setTv(v); }, []);
  const [refA, inA] = useIn(.15); const [refB, inB] = useIn(.15);
  return (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt1-grid"><BtTile k="scan" tone="night" onCta={onCta} v={tv} />{[0, 1, 2, 3].map((i) => <BtCard key={i} i={i} />)}</div>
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

/* temporary: redesigns of the left cards (?tv=1..5) */
const TV_CSS = `
.bt-v1, .bt-v2, .bt-v3, .bt-v4, .bt-v5 { gap: 20px; }
.bt-tile--night { --acc: #ff9166; --line: rgba(252,247,235,.16); }
.bt-tile--coral { --acc: #fff; --line: rgba(252,247,235,.32); }
/* stats + button sit together at the bottom of the card */
.bt-v1 .v1-stats, .bt-v2 .v2-spec, .bt-v4 .v4-pills, .bt-v5 .v5-stats { margin-top: auto; }
.bt-v1 .bt-btn, .bt-v2 .bt-btn, .bt-v4 .bt-btn, .bt-v5 .bt-btn { margin-top: 0; }
/* V1 · editorial */
.v1-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 16px; }
.v1-num { white-space: nowrap; font-size: clamp(56px, 6.4vw, 104px); font-weight: 500; letter-spacing: -.05em; line-height: .8; color: transparent; -webkit-text-stroke: 1.3px var(--acc); opacity: .7; }
.bt-v1 h3 { font-size: clamp(30px, 2.8vw, 42px); max-width: 16ch; }
.v1-flow { display: flex; flex-wrap: wrap; row-gap: 6px; font-size: 11.5px; letter-spacing: .1em; text-transform: uppercase; color: var(--acc); }
.v1-flow span + span::before { content: '→'; margin: 0 10px; opacity: .55; }
.v1-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid var(--line); padding-top: 18px; }
.v1-stats div { display: flex; flex-direction: column; gap: 4px; padding-right: 12px; }
.v1-stats div + div { padding-left: 16px; border-left: 1px solid var(--line); }
.v1-stats b { font-size: clamp(19px, 1.7vw, 26px); font-weight: 500; letter-spacing: -.03em; white-space: nowrap; }
.v1-stats span { font-size: 12.5px; opacity: .7; }
/* V2 · spec sheet */
.bt-v2 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.v2-spec { margin: 0; border-top: 1px solid var(--line); }
.v2-spec div { display: flex; justify-content: space-between; align-items: baseline; gap: 20px; padding: 14px 0; border-bottom: 1px solid var(--line); }
.v2-spec dt { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; opacity: .7; white-space: nowrap; }
.v2-spec dd { margin: 0; text-align: right; font-size: 15.5px; font-weight: 500; }
.bt-tile--night .v2-spec dd { color: #fcf7eb; } .bt-tile--night .v2-spec div:first-child dd { color: var(--acc); }
.bt-v2 .bt-btn { align-self: stretch; justify-content: space-between; padding: 18px 22px; }
/* V3 · big number */
.v3-big { display: flex; align-items: baseline; gap: 14px; }
.v3-big b { font-size: clamp(64px, 6.6vw, 108px); font-weight: 500; letter-spacing: -.06em; line-height: .85; color: var(--acc); white-space: nowrap; }
.v3-big span { font-size: 14px; opacity: .75; }
.v3-steps { list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 10px 20px; }
.v3-steps li { display: flex; align-items: baseline; gap: 10px; font-size: 16px; font-weight: 500; }
.v3-steps li span { font-size: 11px; letter-spacing: .1em; color: var(--acc); opacity: .85; }
.v3-foot { margin-top: auto; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; padding-top: 20px; border-top: 1px solid var(--line); }
.v3-mini { display: flex; gap: 24px; }
.v3-mini b { display: block; font-size: 17px; font-weight: 500; white-space: nowrap; } .v3-mini span { font-size: 12.5px; opacity: .7; }
.bt-v3 .bt-btn { margin-top: 0; }
/* V4 · track */
.bt-v4 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.v4-track { position: relative; padding: 6px 0 2px; }
.v4-line { position: absolute; left: 12.5%; right: 12.5%; top: 14px; height: 2px; border-radius: 2px; background: var(--line); }
.v4-fill { position: absolute; inset: 0; border-radius: 2px; background: var(--acc); transform: scaleX(0); transform-origin: left; transition: transform 1.8s cubic-bezier(.5,0,.2,1) .4s; }
.bt.in .v4-fill { transform: scaleX(1); }
.v4-dot { position: absolute; top: 50%; left: 0; width: 8px; height: 8px; margin: -4px 0 0 -4px; border-radius: 50%; background: #fff; box-shadow: 0 0 14px 3px rgba(255,255,255,.8); animation: v4Run 3.4s ease-in-out 2.4s infinite both; opacity: 0; }
@keyframes v4Run { 0% { left: 0; opacity: 0; } 12%, 88% { opacity: 1; } 100% { left: 100%; opacity: 0; } }
.v4-nodes { position: relative; list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); }
.v4-nodes li { display: flex; flex-direction: column; align-items: center; gap: 12px; text-align: center; }
.v4-nodes b { width: 18px; height: 18px; border-radius: 50%; border: 2px solid var(--line); background: var(--node-bg, #1d130d); transition: border-color .4s ease calc(.5s + var(--i) * .45s), background-color .4s ease calc(.5s + var(--i) * .45s), box-shadow .4s ease calc(.5s + var(--i) * .45s); }
.bt-tile--coral .v4-nodes b { --node-bg: #f0612f; }
.bt.in .v4-nodes b { border-color: var(--acc); background: var(--acc); box-shadow: 0 0 0 5px color-mix(in srgb, var(--acc) 22%, transparent); }
.v4-nodes span { font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .85; }
.v4-pills { display: flex; flex-wrap: wrap; gap: 8px; }
.v4-pills span { display: inline-flex; align-items: baseline; gap: 7px; padding: 9px 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 13px; color: rgba(252,247,235,.8); }
.v4-pills b { font-size: 14.5px; font-weight: 600; color: var(--acc); white-space: nowrap; }
/* V5 · outline */
.bt-v5.bt-tile--night { background: #fff; color: var(--hx-ink); box-shadow: 0 0 0 1.5px rgba(255,95,54,.55), 0 34px 70px -40px rgba(255,95,54,.55); --acc: var(--intigris-coral); --line: rgba(42,23,8,.1); }
.bt-v5.bt-tile--night h3 { color: var(--hx-ink); } .bt-v5.bt-tile--night p { color: var(--hx-muted); }
.bt-v5.bt-tile--coral { background: radial-gradient(110% 70% at 0% 0%, rgba(255,95,54,.26), transparent 62%), rgba(252,247,235,.03); box-shadow: 0 0 0 1.5px rgba(255,95,54,.65), 0 40px 90px -46px rgba(255,95,54,.7); --acc: #ff7a50; --line: rgba(252,247,235,.14); }
.bt-v5.bt-tile--coral.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.18), transparent 60%); }
.v5-eyebrow { display: inline-flex; align-items: center; gap: 10px; font-size: 11px; letter-spacing: .14em; color: var(--acc); }
.v5-eyebrow i { width: 8px; height: 8px; border-radius: 2px; background: var(--acc); box-shadow: 0 0 12px var(--acc); }
.bt-v5 h3 { font-size: clamp(30px, 2.8vw, 42px); }
.v5-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
.v5-stats div { display: flex; flex-direction: column; gap: 4px; padding-right: 12px; }
.v5-stats div + div { padding-left: 18px; border-left: 1px solid var(--line); }
.v5-stats b { font-size: clamp(22px, 2.1vw, 32px); font-weight: 500; letter-spacing: -.04em; color: var(--acc); white-space: nowrap; }
.v5-stats span { font-size: 12.5px; opacity: .7; }
.v5-chips { display: flex; flex-wrap: wrap; gap: 8px; }
.v5-chips span { display: inline-flex; align-items: center; gap: 8px; padding: 7px 12px 7px 7px; border-radius: 999px; border: 1px solid var(--line); font-size: 13.5px; font-weight: 500; }
.v5-chips em { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; font-style: normal; font-size: 11px; background: color-mix(in srgb, var(--acc) 16%, transparent); color: var(--acc); }
.bt-v5 .bt-btn { background: var(--intigris-coral); color: #fff; } .bt-v5 .bt-btn:hover { background: var(--hx-ink); color: #fff; }
.bt-v5.bt-tile--coral .bt-btn:hover { background: #fff; color: var(--intigris-coral); }
@media (max-width: 599px) {
  .v1-num { font-size: 44px; white-space: nowrap; }
  .v1-stats, .v5-stats { grid-template-columns: 1fr 1fr; row-gap: 14px; } .v1-stats div:nth-child(3), .v5-stats div:nth-child(3) { padding-left: 0; border-left: 0; }
  .v3-steps { grid-template-columns: 1fr; }
}
@media (prefers-reduced-motion: reduce) { .v4-fill { transform: scaleX(1); transition: none; } .v4-dot { animation: none; } }
`;
