/* ==================================================================== */
/*  AI-ify scan page · the method as two sections (Bing 2026-12-07: 'B1 for part one, B2   */
/*  for part two').                                                                         */
/*  Part 1 · the scan: brown info tile left + steps 1-4 as white 2x2 cards (bento, like    */
/*  the W4 'Why Intigris' design). Part 2 · the upgrade, on a dark sheet: coral tile left  */
/*  + steps 5-8 as row cards with an animated icon (StepAnims.jsx). Variations M1-M5 /     */
/*  B1-B3: git history. 2026-12-07: go/no-go pill and output labels removed (Bing).        */
/*  2026-12-08: left cards redesigned: part 1 = V4 'track', part 2 = W4 'poster' (Bing).  */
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
  up: { tag: tx('AI-IFY UPGRADE · STEPS 5–8', 'AI-IFY-UPGRADE · STAP 5–8'), t: tx('From plan to a working pilot in four steps.', 'Van plan naar werkende pilot in vier stappen.'),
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

/* temporary (Bing 2026-12-08): ?sl=1..4 slider designs for the facts, ?tg=1..4 designs for the label on top */
const FLIP_T = 2.4;
function Slider({ items, v }) {
  const row = (hide) => <div className="sl-row" aria-hidden={hide || undefined}>{items.map((x) => <span key={x.v}><b>{x.v}</b>{x.l && <em>{x.l}</em>}<i aria-hidden="true">✦</i></span>)}</div>;
  const belt = <div className="sl-belt">{row(false)}{row(true)}</div>;
  if (v === 1) return <div className="sl sl1">{belt}</div>;
  if (v === 2) return <div className="sl sl2">{belt}</div>;
  if (v === 3) {
    const n = items.length;
    return (
      <div className="sl sl3">
        <div className="sl3-win"><div className="sl3-list" style={{ animation: `slFlip${n} ${n * FLIP_T}s cubic-bezier(.7,0,.3,1) infinite` }}>
          {[...items, items[0]].map((x, i) => <div key={i} aria-hidden={i === n || undefined}><b>{x.v}</b><span>{x.l}</span></div>)}
        </div></div>
        <div className="sl3-dots" aria-hidden="true">{items.map((x, i) => <i key={i} style={{ animation: `slDot${n} ${n * FLIP_T}s ease infinite`, animationDelay: `${(i - n) * FLIP_T}s` }} />)}</div>
      </div>);
  }
  return <div className="sl sl4"><div className="sl4-band hx-mono">{belt}</div></div>;
}
function Tag({ k, g, d }) {
  const name = k === 'scan' ? tx('AI-ify scan', 'AI-ify-scan') : tx('AI-ify upgrade', 'AI-ify-upgrade');
  const [f, t] = k === 'scan' ? ['01', '04'] : ['05', '08'];
  if (g === 1) return <div className="tg1"><span className="tg1-name"><i />{name}</span><span className="hx-mono tg1-n">{f}<em>→</em>{t}</span></div>;
  if (g === 2) return <span className="tg2"><b>{name}</b><span className="tg2-dots" aria-hidden="true"><i /><i /><i /><i /></span><span className="hx-mono">{tx('4 steps', '4 stappen')}</span></span>;
  if (g === 3) return <span className="tg3 hx-mono"><b>{k === 'scan' ? 'Scan' : 'Upgrade'}</b><span>{tx('Steps', 'Stap')} {+f}–{+t}</span></span>;
  if (g === 4) return <span className="tg4 hx-mono"><span className={k === 'scan' ? 'on' : ''}>Scan</span><em>→</em><span className={k === 'up' ? 'on' : ''}>Upgrade</span></span>;
  return <span className="bt-tile-tag hx-mono">{d.tag}</span>;
}
function BtTile({ k, tone, onCta, sl = 0, tg = 0 }) {
  const d = TILE()[k];
  const [trRef, trIn] = useIn(.9); /* the track crosses once, when it is properly in view */
  const tag = <Tag k={k} g={tg} d={d} />;
  const wrap = (cls, inner) => <div className={'bt-tile bt-tile--' + tone + ' ' + cls + ' hx-spot'} onPointerMove={spot}>{inner}</div>;
  const facts = d.stats.map(([val, l]) => ({ v: val, l }));
  /* part 1 · 'track': steps as connected nodes that light up, stats as pills */
  if (k === 'scan') return wrap('bt-v4', <>
    {tag}<h3>{d.t}</h3>
    <div className={'v4-track' + (trIn ? ' go' : '')} ref={trRef}><div className="v4-line"><i className="v4-fill" /><i className="v4-dot" /></div>
      <ol className="v4-nodes">{d.segs.map((x, i) => <li key={x} style={{ '--i': i }}><b /><span className="hx-mono">{x}</span></li>)}</ol></div>
    <p>{d.p}</p>
    {sl ? <Slider items={facts} v={sl} /> : <div className="v4-pills">{d.stats.map(([val, l]) => <span key={l}><b>{val}</b>{l}</span>)}</div>}
    <button type="button" className="bt-btn" onClick={onCta}>{d.b} <Arrow /></button></>);
  /* part 2 · 'poster': oversized title, a ticker with all facts, wide round-arrow button */
  const items = [...d.stats.map(([val, l]) => val + ' ' + l), ...d.segs];
  const row = (hide) => <div className="w4-row" aria-hidden={hide || undefined}>{items.map((x) => <span key={x}>{x}<i aria-hidden="true">✦</i></span>)}</div>;
  return wrap('w4', <>
    {tag}<h3>{d.t}</h3><p>{d.p}</p>
    {sl ? <Slider items={[...facts, ...d.segs.map((x, i) => ({ v: x, l: STEP() + ' ' + pad(i + 5) }))]} v={sl} />
      : <div className="w4-tick hx-mono"><div className="w4-belt">{row(false)}{row(true)}</div></div>}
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
  /* temporary: ?sl=1..4 slider designs, ?tg=1..4 label designs (Bing 2026-12-08) */
  const [sl, setSl] = useState(0); const [tg, setTg] = useState(0);
  useEffect(() => { const q = new URLSearchParams(window.location.search); const a = +q.get('sl'), b = +q.get('tg'); if (a >= 1 && a <= 4) setSl(a); if (b >= 1 && b <= 4) setTg(b); }, []);
  const [refA, inA] = useIn(.15); const [refB, inB] = useIn(.15);
  return (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt1-grid"><BtTile k="scan" tone="night" onCta={onCta} sl={sl} tg={tg} />{[0, 1, 2, 3].map((i) => <BtCard key={i} i={i} />)}</div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-dark bt bt--dark' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <PartHead n={1} /><div className="bt2-grid"><BtTile k="up" tone="coral" onCta={onCta} sl={sl} tg={tg} /><div className="bt2-list">{[4, 5, 6, 7].map((i) => <BtCard key={i} i={i} row />)}</div></div>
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
.bt-tile-tag { align-self: flex-start; padding: 6px 10px; border-radius: 8px; font-size: 10.5px; letter-spacing: .12em; }
.bt-tile--night .bt-tile-tag { background: rgba(255,95,54,.18); color: #ff9166; } .bt-tile--coral .bt-tile-tag { background: rgba(252,247,235,.2); color: #fff; }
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
.v4-pills { margin-top: auto; display: flex; flex-wrap: wrap; gap: 8px; }
.v4-pills span { display: inline-flex; align-items: baseline; gap: 7px; padding: 9px 14px; border-radius: 999px; border: 1px solid var(--line); font-size: 13px; color: rgba(252,247,235,.8); }
.v4-pills b { font-size: 14.5px; font-weight: 600; color: var(--acc); white-space: nowrap; }
.bt-v4 .bt-btn { margin-top: 0; }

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

@media (prefers-reduced-motion: reduce) { .v4-fill { transform: scaleX(1); transition: none; } .v4-dot { animation: none !important; opacity: 0 !important; } .w4-belt { animation: none !important; } }
`;

/* temporary: slider (?sl) + label (?tg) designs */
const SLTG_CSS = `
.bt-tile { --pad: clamp(28px, 3vw, 40px); }
.bt-v4 .sl, .w4 .sl { margin-top: auto; }
.sl { overflow: hidden; margin-left: calc(-1 * var(--pad)); margin-right: calc(-1 * var(--pad)); }
.sl-belt { display: flex; width: max-content; animation: w4Roll 32s linear infinite; }
.bt-tile:hover .sl-belt { animation-play-state: paused; }
.sl-row { display: flex; }
.sl-row span { display: inline-flex; align-items: baseline; white-space: nowrap; }
.sl-row em { font-style: normal; }
.sl-row i { font-style: normal; }
/* S1 · big type */
.sl1 { padding: 4px 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); mask-image: linear-gradient(90deg, transparent, #000 10%, #000 90%, transparent); }
.sl1 .sl-row span { gap: 10px; padding-left: 26px; }
.sl1 b { font-size: clamp(28px, 2.6vw, 40px); font-weight: 500; letter-spacing: -.04em; color: var(--acc); }
.sl1 em { font-size: 15px; opacity: .75; }
.sl1 i { margin-left: 16px; font-size: 16px; opacity: .4; }
/* S2 · chip carousel */
.sl2 { padding: 4px 0; -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent); }
.sl2 .sl-belt { animation-duration: 40s; }
.sl2 .sl-row span { gap: 8px; margin-left: 10px; padding: 11px 18px; border-radius: 999px; background: rgba(252,247,235,.08); border: 1px solid var(--line); font-size: 14px; }
.bt-tile--coral .sl2 .sl-row span { background: rgba(255,255,255,.16); }
.sl2 b { font-size: 16px; font-weight: 600; color: var(--acc); } .sl2 em { opacity: .8; } .sl2 i { display: none; }
/* S3 · flip board */
.sl3 { margin-left: 0; margin-right: 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; padding: 14px 20px; border-radius: 18px; background: rgba(252,247,235,.06); border: 1px solid var(--line); }
.bt-tile--coral .sl3 { background: rgba(0,0,0,.1); }
.sl3-win { --h: 66px; height: var(--h); overflow: hidden; }
.sl3-list > div { height: var(--h); display: flex; flex-direction: column; justify-content: center; }
.sl3 b { font-size: clamp(28px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.04em; line-height: 1; color: var(--acc); white-space: nowrap; }
.sl3-list span { margin-top: 5px; font-size: 13px; opacity: .75; }
.sl3-dots { display: flex; gap: 6px; }
.sl3-dots i { width: 6px; height: 6px; border-radius: 3px; background: var(--acc); opacity: .35; }
@keyframes slFlip3 { 0.00%, 26.00% { transform: translateY(calc(0 * var(--h))); } 33.33%, 59.33% { transform: translateY(calc(-1 * var(--h))); } 66.67%, 92.67% { transform: translateY(calc(-2 * var(--h))); } 100% { transform: translateY(calc(-3 * var(--h))); } }
@keyframes slDot3 { 0%, 28.33% { width: 20px; opacity: 1; } 33.33%, 100% { width: 6px; opacity: .35; } }
@keyframes slFlip7 { 0.00%, 11.14% { transform: translateY(calc(0 * var(--h))); } 14.29%, 25.43% { transform: translateY(calc(-1 * var(--h))); } 28.57%, 39.71% { transform: translateY(calc(-2 * var(--h))); } 42.86%, 54.00% { transform: translateY(calc(-3 * var(--h))); } 57.14%, 68.29% { transform: translateY(calc(-4 * var(--h))); } 71.43%, 82.57% { transform: translateY(calc(-5 * var(--h))); } 85.71%, 96.86% { transform: translateY(calc(-6 * var(--h))); } 100% { transform: translateY(calc(-7 * var(--h))); } }
@keyframes slDot7 { 0%, 12.14% { width: 20px; opacity: 1; } 14.29%, 100% { width: 6px; opacity: .35; } }
/* S4 · ribbon */
.sl4 { overflow: visible; margin-left: calc(-1 * var(--pad) - 40px); margin-right: calc(-1 * var(--pad) - 40px); padding: 14px 0; }
.sl4-band { transform: rotate(-3deg); overflow: hidden; padding: 13px 0; background: #fcf7eb; color: var(--hx-ink); box-shadow: 0 14px 30px -14px rgba(0,0,0,.45); }
.bt-tile--night .sl4-band { background: var(--intigris-coral); color: #fff; }
.sl4 .sl-row span { gap: 9px; padding-left: 22px; font-size: 13px; letter-spacing: .12em; text-transform: uppercase; }
.sl4 b { font-weight: 700; } .sl4 em { opacity: .7; } .sl4 i { margin-left: 12px; opacity: .5; }
.w4 .sl4 + .w4-btn { margin-top: 4px; }

/* T1 · name + counter */
.tg1 { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
.tg1-name { display: inline-flex; align-items: center; gap: 11px; font-size: 15.5px; font-weight: 500; letter-spacing: -.01em; }
.tg1-name i { width: 8px; height: 8px; border-radius: 50%; background: var(--acc); box-shadow: 0 0 0 4px color-mix(in srgb, var(--acc) 24%, transparent); }
.tg1-n { font-size: 13px; letter-spacing: .14em; opacity: .9; } .tg1-n em { font-style: normal; margin: 0 6px; color: var(--acc); }
/* T2 · pill with step dots */
.tg2 { align-self: flex-start; display: inline-flex; align-items: center; gap: 12px; padding: 7px 15px 7px 16px; border-radius: 999px; border: 1px solid var(--line); background: rgba(252,247,235,.06); font-size: 14px; }
.bt-tile--coral .tg2 { background: rgba(255,255,255,.16); }
.tg2 b { font-weight: 500; }
.tg2-dots { display: flex; gap: 4px; } .tg2-dots i { width: 7px; height: 7px; border-radius: 50%; background: var(--acc); }
.tg2 .hx-mono { font-size: 11px; letter-spacing: .12em; opacity: .8; }
/* T3 · split badge */
.tg3 { align-self: flex-start; display: inline-flex; border-radius: 10px; overflow: hidden; border: 1px solid var(--acc); font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; }
.tg3 b { padding: 7px 12px; font-weight: 600; background: var(--acc); color: #1d130d; } .bt-tile--coral .tg3 b { color: var(--intigris-coral); }
.tg3 span { padding: 7px 12px; color: var(--acc); }
/* T4 · journey */
.tg4 { align-self: flex-start; display: inline-flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; }
.tg4 span { opacity: .5; }
.tg4 span.on { opacity: 1; padding: 6px 12px; border-radius: 999px; color: var(--acc); background: color-mix(in srgb, var(--acc) 16%, transparent); box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--acc) 40%, transparent); }
.tg4 em { font-style: normal; opacity: .5; }
@media (prefers-reduced-motion: reduce) { .sl-belt, .sl3-list, .sl3-dots i { animation: none !important; } }
`;
