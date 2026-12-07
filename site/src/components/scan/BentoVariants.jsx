/* ==================================================================== */
/*  AI-ify scan page · method as two bento sections (?mv=6..8, Bing 2026-12-07, temporary). */
/*  Like the W4 'Why Intigris' bento: a brown info tile about the scan + steps 1-4 as      */
/*  white cards, then a related section for the upgrade, steps 5-8.                         */
/*  B1 classic 2x2 bento, mirrored for the upgrade · B2 tile + list of row cards, upgrade   */
/*  on a dark sheet · B3 asymmetric bento, upgrade with a wide tile on top + 4 in a row.    */
/* ==================================================================== */
import React from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useIn, spot, STEPS, Icon, Arrow } from '../home/HomeAI.jsx';

const pad = (n) => String(n).padStart(2, '0');
const STEP = () => tx('step', 'stap');
const OUT = () => [
  tx('A shortlist of processes', 'Shortlist van processen'), tx('Process map with time per step', 'Procesmodel met tijd per stap'),
  tx('Opportunity map', 'Kansenkaart'), tx('Scores and a business case', 'Scores en business case'),
  tx('Redesigned process', 'Nieuw procesontwerp'), tx('Spec per agent', 'Specificatie per agent'),
  tx('Working agents', 'Werkende agents'), tx('Impact against the baseline', 'Effect t.o.v. de nulmeting'),
];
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

function BtTile({ k, tone, onCta, wide }) {
  const d = TILE()[k];
  const head = <><span className="bt-tile-tag hx-mono">{d.tag}</span><h3>{d.t}</h3></>;
  const segs = <div className="bt-segs">{d.segs.map((x, i) => <div key={x} style={{ '--i': i }}><i /><span className="hx-mono">{x}</span></div>)}</div>;
  const stats = <div className="bt-stats">{d.stats.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>;
  const btn = <button type="button" className="bt-btn" onClick={onCta}>{d.b} <Arrow /></button>;
  return (
    <div className={'bt-tile bt-tile--' + tone + (wide ? ' is-wide' : '') + ' hx-spot'} onPointerMove={spot}>
      {wide ? <><div className="bt-tile-l">{head}<p>{d.p}</p>{btn}</div><div className="bt-tile-r">{segs}{stats}</div></> : <>{head}{segs}<p>{d.p}</p>{stats}{btn}</>}
    </div>
  );
}
function BtCard({ i, row, out }) {
  const S = STEPS(), O = OUT();
  const n = <span className="hx-mono bt-n">{STEP()} {pad(i + 1)}</span>;
  return (
    <article className={'bt-card hx-spot' + (row ? ' bt-card--row' : '') + (out ? ' has-out' : '')} style={{ '--i': i % 4 }} onPointerMove={spot}>
      {row ? (
        <><span className="bt-ico"><Icon k={IC[i]} /></span><div className="bt-card-body">{n}<h3>{S[i].t}</h3><p>{S[i].d}</p></div><span className="bt-row-out hx-mono">{O[i]}</span></>
      ) : (
        <><div className="bt-card-top"><span className="bt-ico"><Icon k={IC[i]} /></span>{n}</div><h3>{S[i].t}</h3><p>{S[i].d}</p>
          {out && <div className="bt-out"><span className="hx-mono">OUTPUT</span>{O[i]}</div>}</>
      )}
    </article>
  );
}
const BtGate = () => (
  <div className="bt-gate"><span><i>✓</i><em className="hx-mono">GO / NO-GO</em>{tx('After step 4 you decide, with the business case on the table.', 'Na stap 4 beslis jij, met de business case op tafel.')}</span></div>
);

export function Bento({ v, onCta }) {
  const [refA, inA] = useIn(.15); const [refB, inB] = useIn(.15);
  const scan = [0, 1, 2, 3], up = [4, 5, 6, 7];
  let body;
  if (v === 1) body = (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt1-grid"><BtTile k="scan" tone="night" onCta={onCta} />{scan.map((i) => <BtCard key={i} i={i} />)}</div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-light hx-light--2 bt' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <BtGate /><PartHead n={1} /><div className="bt1-grid bt1-grid--flip">{up.map((i) => <BtCard key={i} i={i} />)}<BtTile k="up" tone="coral" onCta={onCta} /></div>
      </div></section>
    </>
  );
  else if (v === 2) body = (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt2-grid"><BtTile k="scan" tone="night" onCta={onCta} /><div className="bt2-list">{scan.map((i) => <BtCard key={i} i={i} row />)}</div></div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-dark bt bt--dark' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <BtGate /><PartHead n={1} /><div className="bt2-grid"><BtTile k="up" tone="coral" onCta={onCta} /><div className="bt2-list">{up.map((i) => <BtCard key={i} i={i} row />)}</div></div>
      </div></section>
    </>
  );
  else body = (
    <>
      <section id="ai-method" className={'hx-sheet hx-light bt' + (inA ? ' in' : '')} ref={refA}><div className="container-wide">
        <PartHead n={0} /><div className="bt3-grid"><BtTile k="scan" tone="night" onCta={onCta} />{scan.map((i) => <BtCard key={i} i={i} out={i === 0 || i === 3} />)}</div>
      </div></section>
      <section id="ai-upgrade" className={'hx-sheet hx-light hx-light--2 bt' + (inB ? ' in' : '')} ref={refB}><div className="container-wide">
        <BtGate /><PartHead n={1} center /><div className="bt3-up"><BtTile k="up" tone="coral" onCta={onCta} wide />{up.map((i) => <BtCard key={i} i={i} out />)}</div>
      </div></section>
    </>
  );
  return <>{body}<style dangerouslySetInnerHTML={{ __html: BT_CSS }} /></>;
}

const CORAL = 'linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%)';
const NIGHT = 'radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night)';
const BT_CSS = `
.bt .hx-head { margin-bottom: 40px; } .bt .hx-h2 { font-size: clamp(36px, 4.4vw, 64px); }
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
.bt-out { margin-top: auto; padding: 10px 12px; border-radius: 12px; background: rgba(255,95,54,.08); font-size: 14px; font-weight: 500; color: var(--hx-ink); }
.bt-out span { display: block; margin-bottom: 2px; font-size: 10px; letter-spacing: .12em; font-weight: 400; color: var(--hx-coral); }
.bt-gate { display: flex; justify-content: center; margin: 0 0 44px; }
.bt-gate > span { display: inline-flex; align-items: center; gap: 12px; padding: 10px 18px 10px 10px; border-radius: 999px; background: #fff; border: 1.5px dashed rgba(255,95,54,.5); font-size: 14.5px; color: var(--hx-ink); box-shadow: 0 14px 30px -22px rgba(42,23,8,.4); }
.bt-gate i { font-style: normal; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; color: #fff; font-size: 13px; background: radial-gradient(120% 120% at 30% 20%, #ffb199 0%, var(--intigris-coral) 45%, #c8411a 100%); box-shadow: inset 0 1.5px 0 rgba(255,255,255,.5); }
.bt-gate em { font-style: normal; font-size: 11px; letter-spacing: .12em; color: var(--hx-coral); }
/* B1 classic bento (tile + 2x2), mirrored for the upgrade */
.bt1-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.bt1-grid > .bt-tile { grid-column: 1 / 3; grid-row: 1 / 3; } .bt1-grid--flip > .bt-tile { grid-column: 3 / 5; }
/* B2 tile + list of row cards; the upgrade on a dark sheet */
.bt2-grid { display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 6fr); gap: 16px; align-items: stretch; }
.bt2-list { display: grid; gap: 12px; }
.bt-card--row { flex-direction: row; align-items: flex-start; gap: 18px; padding: 22px 24px; }
.bt-card-body { flex: 1; display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.bt-row-out { align-self: center; flex: none; max-width: 150px; padding: 8px 10px; border-radius: 10px; background: rgba(255,95,54,.08); color: var(--hx-coral); font-size: 10.5px; letter-spacing: .06em; text-transform: uppercase; text-align: center; line-height: 1.35; }
.bt--dark .bt-card { background: rgba(252,247,235,.05); box-shadow: 0 0 0 1px rgba(252,247,235,.1); }
.bt--dark .bt-card:hover { box-shadow: 0 0 0 1px rgba(255,95,54,.45); }
.bt--dark .bt-card.hx-spot::before { background: radial-gradient(360px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.16), transparent 60%); }
.bt--dark .bt-card h3 { color: #fcf7eb; } .bt--dark .bt-card p { color: rgba(252,247,235,.7); }
.bt--dark .bt-ico { background: rgba(255,95,54,.18); } .bt--dark .bt-row-out { background: rgba(255,95,54,.14); }
.bt--dark .bt-gate > span { background: rgba(252,247,235,.06); color: #fcf7eb; }
/* B3 asymmetric bento; the upgrade with a wide tile on top and four cards in a row */
.bt3-grid { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1fr); grid-template-areas: "t a a" "t b c" "t d d"; gap: 16px; }
.bt3-grid > .bt-tile { grid-area: t; }
.bt3-grid > .bt-card:nth-of-type(1) { grid-area: a; } .bt3-grid > .bt-card:nth-of-type(2) { grid-area: b; } .bt3-grid > .bt-card:nth-of-type(3) { grid-area: c; } .bt3-grid > .bt-card:nth-of-type(4) { grid-area: d; }
.bt3-grid > .has-out { display: grid; grid-template-columns: minmax(0, 1fr) 220px; grid-template-rows: auto auto 1fr; column-gap: 24px; row-gap: 10px; }
.bt3-grid > .has-out > * { grid-column: 1; } .bt3-grid > .has-out > .bt-out { grid-column: 2; grid-row: 1 / 4; align-self: stretch; display: flex; flex-direction: column; justify-content: flex-end; padding: 16px; margin: 0; }
.bt3-up { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 16px; }
.bt3-up > .bt-tile { grid-column: 1 / -1; }
.bt-tile.is-wide { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); align-items: end; }
.bt-tile-l, .bt-tile-r { display: flex; flex-direction: column; gap: 18px; } .bt-tile-l .bt-btn { margin-top: 6px; } .bt-tile-r { gap: 24px; }
@media (max-width: 899px) {
  .bt1-grid, .bt2-grid, .bt3-grid, .bt3-up, .bt-tile.is-wide { grid-template-columns: 1fr; grid-template-areas: none; }
  .bt1-grid > .bt-tile, .bt1-grid--flip > .bt-tile, .bt3-up > .bt-tile { grid-column: auto; grid-row: auto; }
  .bt3-grid > * { grid-area: auto !important; }
  .bt3-grid > .has-out { display: flex; }
  .bt-card--row { display: grid; grid-template-columns: 46px minmax(0, 1fr); } .bt-row-out { grid-column: 2; justify-self: start; max-width: none; }
  .bt-gate em { white-space: nowrap; }
  .bt-gate > span { border-radius: 18px; }
}
@media (prefers-reduced-motion: reduce) { .bt-tile, .bt-card { opacity: 1; transform: none; transition: none; } .bt-segs i::after { transform: scaleX(1); transition: none; } }
`;
