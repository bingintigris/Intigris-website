/* ==================================================================== */
/*  AI-ify scan page · method section variations (Bing 2026-12-07, temporary).          */
/*  /ai-ify-scan?mv=1..5 swaps the method section; compare page shows them side by side. */
/*  M1 horizontal rail · M2 two lanes + gate · M3 tabs with autoplay · M4 cycle ring ·   */
/*  M5 stacking deck. Remove this file once Bing has picked one.                         */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useGsap, useIn, spot, reduced, STEPS } from '../home/HomeAI.jsx';
import { Bento } from './BentoVariants.jsx'; /* ?mv=6..8: two bento sections (Bing 2026-12-07) */

const pad = (n) => String(n).padStart(2, '0');
const OUT = () => [
  tx('A shortlist of processes', 'Shortlist van processen'), tx('Process map with time per step', 'Procesmodel met tijd per stap'),
  tx('Opportunity map', 'Kansenkaart'), tx('Scores and a business case', 'Scores en business case'),
  tx('Redesigned process', 'Nieuw procesontwerp'), tx('Spec per agent', 'Specificatie per agent'),
  tx('Working agents', 'Werkende agents'), tx('Impact against the baseline', 'Effect t.o.v. de nulmeting'),
];
const PH = (i) => (i < 4 ? tx('AI-ify scan', 'AI-ify-scan') : tx('AI-ify upgrade', 'AI-ify-upgrade'));
const STEP = () => tx('step', 'stap');
const MHead = ({ center }) => (
  <Head center={center} eyebrow={tx('THE METHOD', 'DE METHODE')} a={tx('Eight steps from', 'Acht stappen van')} b={tx('insight to result.', 'inzicht naar resultaat.')}
    lede={tx('The first four steps are the scan, the last four the upgrade. After each phase you decide whether we carry on.',
      'De eerste vier stappen vormen de scan, de laatste vier de upgrade. Na elke fase beslis jij of we verdergaan.')} />
);
const GATE = () => ({ k: 'GO / NO-GO', b: tx('You decide.', 'Jij beslist.'), p: tx('With the business case on the table. No lock-in.', 'Met de business case op tafel. Je zit nergens aan vast.') });
function useAuto(n, ms, on) {
  const [cur, setCur] = useState(0); const [hold, setHold] = useState(false);
  useEffect(() => { if (!on || hold || reduced()) return; const t = setTimeout(() => setCur((c) => (c + 1) % n), ms); return () => clearTimeout(t); }, [cur, on, hold]);
  return [cur, setCur, hold, setHold];
}

/* ---------- M1 · horizontal rail: pinned, the 8 cards slide past, progress bar scan → upgrade ---------- */
function M1() {
  const S = STEPS(), O = OUT(), g = GATE(); const ref = useRef(null);
  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 900px)', () => {
      const wrap = ref.current.querySelector('.mv1-track'); const rail = ref.current.querySelector('.mv1-rail');
      const dist = () => Math.max(0, rail.scrollWidth - window.innerWidth);
      const setH = () => { const c = ref.current.querySelector('.mv1-sticky > .container-wide'); const l = Math.round(c.getBoundingClientRect().left + parseFloat(getComputedStyle(c).paddingLeft)); rail.style.paddingLeft = l + 'px'; rail.style.paddingRight = l + 'px'; wrap.style.height = (dist() + window.innerHeight) + 'px'; };
      setH(); ScrollTrigger.addEventListener('refreshInit', setH);
      gsap.to(rail, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: wrap, start: 'top top', end: 'bottom bottom', scrub: .6, invalidateOnRefresh: true,
        onUpdate: (s) => ref.current && ref.current.style.setProperty('--p', s.progress.toFixed(3)) } });
      return () => { ScrollTrigger.removeEventListener('refreshInit', setH); wrap.style.height = ''; };
    });
  });
  return (
    <section id="ai-method" className="hx-sheet hx-light mv1" ref={ref}>
      <div className="mv1-track"><div className="mv1-sticky">
        <div className="container-wide"><MHead /></div>
        <div className="mv1-rail">
          {S.map((s, i) => (
            <React.Fragment key={s.t}>
              {i === 4 && <div className="mv1-gate"><span className="hx-mono">{g.k}</span><b>{g.b}</b><p>{g.p}</p></div>}
              <article className={'mv1-card hx-spot ' + (i < 4 ? 'is-scan' : 'is-up')} onPointerMove={spot}>
                <div className="mv1-top"><span className="mv1-n">{pad(i + 1)}</span><span className="hx-mono mv1-tag">{PH(i)}</span></div>
                <h3>{s.t}</h3><p>{s.d}</p>
                <div className="mv1-out"><span className="hx-mono">OUTPUT</span>{O[i]}</div>
              </article>
            </React.Fragment>
          ))}
        </div>
        <div className="container-wide mv1-prog" aria-hidden="true"><span className="hx-mono">{PH(0)}</span><div><i /></div><span className="hx-mono">{PH(4)}</span></div>
      </div></div>
    </section>
  );
}

/* ---------- M2 · two lanes: scan (coral) and upgrade (dark) side by side, the go/no-go gate between ---------- */
function M2() {
  const S = STEPS(), g = GATE(); const [ref, inV] = useIn(.2);
  const Lane = ({ k, off }) => (
    <div className={'mv2-lane mv2-lane--' + k + ' hx-spot'} onPointerMove={spot}>
      <div className="mv2-lane-head"><span className="hx-mono">{PH(off)}</span><b>{off ? tx('Steps 5–8 · result', 'Stap 5–8 · resultaat') : tx('Steps 1–4 · insight', 'Stap 1–4 · inzicht')}</b></div>
      <ol>{S.slice(off, off + 4).map((s, j) => (
        <li key={s.t} style={{ '--i': off + j }}><span className="mv2-n">{pad(off + j + 1)}</span><div><h3>{s.t}</h3><p>{s.d}</p></div></li>
      ))}</ol>
    </div>
  );
  return (
    <section id="ai-method" className={'hx-sheet hx-light mv2' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <MHead center />
        <div className="mv2-grid">
          <Lane k="scan" off={0} />
          <div className="mv2-gate"><span className="mv2-line" /><div className="mv2-badge"><i>✓</i><span className="hx-mono">{g.k}</span><b>{g.b}</b></div><span className="mv2-line" /></div>
          <Lane k="up" off={4} />
        </div>
      </div>
    </section>
  );
}

/* ---------- M3 · tabs: step list left, one big step card right; plays by itself, pauses on hover ---------- */
function M3() {
  const S = STEPS(), O = OUT(), g = GATE(); const [ref, inV] = useIn(.3);
  const [cur, setCur, hold, setHold] = useAuto(8, 5000, inV);
  const up = cur >= 4; const s = S[cur];
  const Tab = ({ i }) => (
    <button type="button" role="tab" aria-selected={cur === i} className={'mv3-tab' + (cur === i ? ' on' : '') + (i < cur ? ' done' : '')} onClick={() => setCur(i)}>
      <span className="hx-mono">{pad(i + 1)}</span><b>{S[i].t}</b>{cur === i && <em className={hold ? 'paused' : ''} />}
    </button>
  );
  return (
    <section id="ai-method" className="hx-sheet hx-light mv3" ref={ref}>
      <div className="container-wide">
        <MHead />
        <div className="mv3-grid" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <div className="mv3-list" role="tablist">
            <span className="mv3-ph hx-mono">{PH(0)} · 1–4</span>
            {[0, 1, 2, 3].map((i) => <Tab key={i} i={i} />)}
            <div className="mv3-gate hx-mono"><i>✓</i>{g.k} · {g.b}</div>
            <span className="mv3-ph hx-mono">{PH(4)} · 5–8</span>
            {[4, 5, 6, 7].map((i) => <Tab key={i} i={i} />)}
          </div>
          <div key={cur} className={'mv3-detail hx-spot' + (up ? ' is-up' : '')} onPointerMove={spot}>
            <span className="mv3-big" aria-hidden="true">{pad(cur + 1)}</span>
            <span className="hx-mono mv3-tag">{PH(cur)} · {STEP()} {pad(cur + 1)}</span>
            <h3>{s.t}</h3><p>{s.d}</p>
            <div className="mv3-out"><span className="hx-mono">OUTPUT</span><b>{O[cur]}</b></div>
            <div className="mv3-segs" aria-hidden="true">{S.map((_, k) => <i key={k} className={k <= cur ? 'on' : ''} />)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- M4 · cycle: the 8 steps on a ring (measure leads back to intake), detail card beside it ---------- */
function M4() {
  const S = STEPS(), O = OUT(); const [ref, inV] = useIn(.3);
  const [cur, setCur, , setHold] = useAuto(8, 3800, inV);
  const C = 2 * Math.PI * 40; const up = cur >= 4;
  const pos = (a) => ({ left: (50 + 40 * Math.cos(a * Math.PI / 180)) + '%', top: (50 + 40 * Math.sin(a * Math.PI / 180)) + '%' });
  return (
    <section id="ai-method" className="hx-sheet hx-light mv4" ref={ref}>
      <div className="container-wide mv4-grid">
        <div className="mv4-ring" onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <circle cx="50" cy="50" r="40" className="mv4-track" />
            <circle cx="50" cy="50" r="40" className="mv4-arc" style={{ strokeDasharray: C, strokeDashoffset: C * (1 - cur / 8) }} />
          </svg>
          <span className="mv4-gate hx-mono" style={pos(67.5)}>GO / NO-GO</span>
          {S.map((s, i) => (
            <button key={s.t} type="button" className={'mv4-node' + (i < 4 ? ' is-scan' : ' is-up') + (i === cur ? ' cur' : '') + (i < cur ? ' done' : '')}
              style={pos(-90 + i * 45)} onClick={() => setCur(i)} aria-label={s.t}>{pad(i + 1)}</button>
          ))}
          <div className="mv4-center" key={cur}>
            <span className="hx-mono">{PH(cur)}</span><b>{s4(S, cur)}</b><em>{pad(cur + 1)} / 08</em>
          </div>
        </div>
        <div className="mv4-side">
          <MHead />
          <div key={cur} className={'mv4-card hx-spot' + (up ? ' is-up' : '')} onPointerMove={spot}>
            <span className="hx-mono mv4-tag">{PH(cur)} · {STEP()} {pad(cur + 1)}</span>
            <h3>{S[cur].t}</h3><p>{S[cur].d}</p>
            <div className="mv4-out"><span className="hx-mono">OUTPUT</span><b>{O[cur]}</b></div>
          </div>
          <div className="mv4-nav">
            <button type="button" onClick={() => setCur((cur + 7) % 8)} aria-label={tx('Previous step', 'Vorige stap')}>←</button>
            <button type="button" onClick={() => setCur((cur + 1) % 8)} aria-label={tx('Next step', 'Volgende stap')}>→</button>
            <span>{tx('Measure, improve, repeat: after step 8 the cycle starts again.', 'Meten, verbeteren, herhalen: na stap 8 begint de cyclus opnieuw.')}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
const s4 = (S, i) => S[i].t;

/* ---------- M5 · stacking deck: each step card sticks and the next slides over it ---------- */
function M5() {
  const S = STEPS(), O = OUT(), g = GATE();
  const items = [...S.slice(0, 4).map((s, i) => ({ s, i })), { gate: true }, ...S.slice(4).map((s, i) => ({ s, i: i + 4 }))];
  return (
    <section id="ai-method" className="hx-sheet hx-light mv5">
      <div className="container-wide">
        <MHead center />
        <div className="mv5-deck">
          {items.map((it, k) => it.gate ? (
            <div key="gate" className="mv5-card mv5-card--gate" style={{ '--k': k }}>
              <span className="mv5-big">✓</span>
              <div className="mv5-body"><span className="hx-mono mv5-tag">{g.k}</span><h3>{g.b}</h3><p>{g.p}</p></div>
            </div>
          ) : (
            <article key={it.s.t} className={'mv5-card hx-spot mv5-card--' + (it.i < 4 ? 'scan' : 'up')} style={{ '--k': k }} onPointerMove={spot}>
              <span className="mv5-big">{pad(it.i + 1)}</span>
              <div className="mv5-body"><span className="hx-mono mv5-tag">{PH(it.i)} · {STEP()} {pad(it.i + 1)}</span><h3>{it.s.t}</h3><p>{it.s.d}</p></div>
              <div className="mv5-out"><span className="hx-mono">OUTPUT</span><b>{O[it.i]}</b></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function MethodVariant({ v, onCta }) {
  if (v >= 6) return <Bento v={v - 5} onCta={onCta} />;
  const C = [null, M1, M2, M3, M4, M5][v];
  return <>{C && <C />}<style dangerouslySetInnerHTML={{ __html: MV_CSS }} /></>;
}

const CORAL = 'linear-gradient(135deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%)';
const NIGHT = 'radial-gradient(90% 80% at 85% 0%, rgba(255,95,54,.28), transparent 60%), var(--hx-night)';
const MV_CSS = `
/* M1 rail */
.mv1 { padding-bottom: 0; }
.mv1-sticky > .container-wide { width: 100%; }
.mv1-sticky { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; justify-content: center; overflow: hidden; }
.mv1 .hx-head { margin-bottom: 28px; } .mv1 .hx-h2 { font-size: clamp(36px, 3.8vw, 58px); }
.mv1-rail { display: flex; gap: 20px; align-items: stretch; padding: 0 6vw; width: max-content; will-change: transform; }
.mv1-card { flex: none; width: 360px; min-height: 390px; display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: 28px; background: #fff; border: 1px solid rgba(42,23,8,.07); box-shadow: 0 24px 50px -36px rgba(42,23,8,.45); }
.mv1-card.is-up { background: ${NIGHT}; color: #fcf7eb; border-color: transparent; }
.mv1-card.is-up.hx-spot::before { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.22), transparent 60%); }
.mv1-top { display: flex; justify-content: space-between; align-items: flex-start; }
.mv1-n { font-size: 64px; line-height: .9; font-weight: 500; letter-spacing: -.05em; color: var(--hx-coral); }
.mv1-tag { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); margin-top: 8px; }
.mv1-card h3 { margin: 18px 0 0; font-size: 30px; font-weight: 500; letter-spacing: -.03em; color: inherit; }
.mv1-card p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--hx-muted); }
.mv1-card.is-up p { color: rgba(252,247,235,.72); }
.mv1-out { margin-top: auto; padding: 12px 14px; border-radius: 14px; background: rgba(255,95,54,.08); font-size: 14.5px; font-weight: 500; }
.mv1-out span { display: block; font-size: 10.5px; letter-spacing: .12em; color: var(--hx-coral); margin-bottom: 4px; font-weight: 400; }
.mv1-card.is-up .mv1-out { background: rgba(252,247,235,.08); }
.mv1-gate { flex: none; width: 250px; display: flex; flex-direction: column; justify-content: center; gap: 8px; padding: 28px; border-radius: 28px; border: 2px dashed rgba(255,95,54,.45); background: rgba(255,95,54,.06); }
.mv1-gate span { font-size: 11.5px; letter-spacing: .14em; color: var(--hx-coral); } .mv1-gate b { font-size: 30px; font-weight: 500; letter-spacing: -.03em; } .mv1-gate p { margin: 0; color: var(--hx-muted); font-size: 15px; }
.mv1-prog { display: flex; align-items: center; gap: 16px; margin-top: 36px; font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-muted); }
.mv1-prog div { flex: 1; height: 4px; border-radius: 4px; background: rgba(42,23,8,.1); overflow: hidden; } .mv1-prog i { display: block; height: 100%; width: calc(var(--p, 0) * 100%); background: linear-gradient(90deg, var(--intigris-coral), #c8411a); }
@media (max-width: 899px) { .mv1 { padding-bottom: 80px; } .mv1-sticky { position: static; height: auto; } .mv1-rail { flex-direction: column; width: auto; padding: 0 20px; } .mv1-card, .mv1-gate { width: auto; min-height: 0; } .mv1-prog { display: none; } }

/* M2 lanes */
.mv2-grid { display: grid; grid-template-columns: minmax(0, 1fr) 120px minmax(0, 1fr); align-items: stretch; }
.mv2-lane { position: relative; overflow: hidden; border-radius: 30px; padding: clamp(26px, 3vw, 40px); color: #fcf7eb; }
.mv2-lane--scan { background: ${CORAL}; box-shadow: 0 40px 80px -40px rgba(200,65,26,.7); }
.mv2-lane--up { background: ${NIGHT}; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.mv2-lane--scan.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.mv2-lane--up.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.2), transparent 60%); }
.mv2-lane-head { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding-bottom: 18px; margin-bottom: 6px; border-bottom: 1px solid rgba(252,247,235,.25); }
.mv2-lane-head span { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; } .mv2-lane--up .mv2-lane-head span { color: var(--hx-coral); }
.mv2-lane-head b { font-weight: 500; font-size: 15px; opacity: .9; }
.mv2-lane ol { list-style: none; margin: 0; padding: 0; }
.mv2-lane li { display: grid; grid-template-columns: 44px 1fr; gap: 16px; padding: 18px 0; opacity: 0; transform: translateY(14px); transition: opacity .6s ease calc(var(--i) * 110ms), transform .7s cubic-bezier(.22,.61,.36,1) calc(var(--i) * 110ms); }
.mv2-lane li + li { border-top: 1px solid rgba(252,247,235,.14); }
.mv2.in .mv2-lane li { opacity: 1; transform: none; }
.mv2-n { display: grid; place-items: center; width: 44px; height: 44px; border-radius: 14px; font-family: var(--hx-mono); font-size: 12.5px; }
.mv2-lane--scan .mv2-n { background: #fcf7eb; color: var(--intigris-coral); box-shadow: inset 0 1.5px 0 #fff, 0 6px 14px -6px rgba(80,20,0,.45); }
.mv2-lane--up .mv2-n { background: radial-gradient(120% 120% at 30% 20%, #ffb199 0%, var(--intigris-coral) 45%, #c8411a 100%); color: #fff; box-shadow: inset 0 1.5px 0 rgba(255,255,255,.5), 0 8px 18px -8px rgba(255,95,54,.8); }
.mv2-lane h3 { margin: 2px 0 6px; font-size: 23px; font-weight: 500; letter-spacing: -.025em; color: #fcf7eb; }
.mv2-lane p { margin: 0; font-size: 15px; line-height: 1.5; color: rgba(252,247,235,.8); }
.mv2-gate { display: flex; flex-direction: column; align-items: center; }
.mv2-line { flex: 1; width: 0; border-left: 2px dashed rgba(255,95,54,.45); }
.mv2-badge { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 18px 10px; margin: 12px 0; border-radius: 999px; background: #fff; box-shadow: 0 20px 40px -20px rgba(42,23,8,.4), 0 0 0 1px rgba(255,95,54,.2); text-align: center; }
.mv2-badge i { font-style: normal; display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; color: #fff; font-size: 15px; background: radial-gradient(120% 120% at 30% 20%, #ffb199 0%, var(--intigris-coral) 45%, #c8411a 100%); box-shadow: inset 0 1.5px 0 rgba(255,255,255,.5); }
.mv2-badge span { font-size: 9.5px; letter-spacing: .1em; color: var(--hx-coral); } .mv2-badge b { font-size: 14px; font-weight: 500; }
@media (max-width: 899px) { .mv2-grid { grid-template-columns: 1fr; } .mv2-gate { flex-direction: row; } .mv2-line { width: auto; height: 0; border-left: 0; border-top: 2px dashed rgba(255,95,54,.45); } .mv2-badge { margin: 0 12px; flex-direction: row; padding: 10px 16px; } }

/* M3 tabs */
.mv3-grid { display: grid; grid-template-columns: minmax(0, 4fr) minmax(0, 7fr); gap: clamp(24px, 4vw, 56px); align-items: stretch; }
.mv3-list { display: flex; flex-direction: column; gap: 4px; }
.mv3-ph { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); padding: 6px 18px; }
.mv3-tab { position: relative; overflow: hidden; display: grid; grid-template-columns: 40px 1fr; align-items: center; padding: 14px 18px; border: 0; border-radius: 16px; background: transparent; font: inherit; text-align: left; color: var(--hx-muted); cursor: pointer; transition: background .3s ease, color .3s ease, box-shadow .3s ease; }
.mv3-tab span { font-size: 12px; color: var(--hx-coral); } .mv3-tab b { font-weight: 500; font-size: 18px; letter-spacing: -.01em; }
.mv3-tab:hover { background: rgba(255,95,54,.07); color: var(--hx-ink); }
.mv3-tab.done { color: var(--hx-ink); }
.mv3-tab.on { background: #fff; color: var(--hx-ink); box-shadow: 0 14px 30px -20px rgba(42,23,8,.45), 0 0 0 1px rgba(42,23,8,.06); }
.mv3-tab em { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: var(--intigris-coral); transform-origin: left; animation: mv3fill 5s linear forwards; }
.mv3-tab em.paused { animation-play-state: paused; }
@keyframes mv3fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.mv3-gate { display: flex; align-items: center; gap: 10px; margin: 8px 18px; padding: 10px 14px; border-radius: 12px; border: 1.5px dashed rgba(255,95,54,.45); font-size: 11px; letter-spacing: .08em; color: var(--hx-coral); }
.mv3-gate i { font-style: normal; display: grid; place-items: center; width: 20px; height: 20px; border-radius: 50%; background: var(--intigris-coral); color: #fff; font-size: 11px; }
.mv3-detail { position: relative; overflow: hidden; display: flex; flex-direction: column; min-height: 480px; padding: clamp(32px, 4vw, 56px); border-radius: 32px; background: ${CORAL}; color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(200,65,26,.7); animation: mvIn .55s cubic-bezier(.22,.61,.36,1); }
.mv3-detail.is-up { background: ${NIGHT}; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); }
.mv3-detail.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.2), transparent 60%); }
@keyframes mvIn { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.mv3-big { position: absolute; right: -6px; bottom: -0.18em; font-size: clamp(180px, 20vw, 300px); font-weight: 500; letter-spacing: -.07em; line-height: 1; color: rgba(255,255,255,.14); pointer-events: none; }
.mv3-detail.is-up .mv3-big { color: rgba(255,95,54,.18); }
.mv3-tag { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; } .mv3-detail.is-up .mv3-tag { color: var(--hx-coral); }
.mv3-detail h3 { margin: 16px 0 14px; font-size: clamp(40px, 4.4vw, 68px); font-weight: 500; letter-spacing: -.045em; line-height: 1; color: #fcf7eb; }
.mv3-detail p { margin: 0; max-width: 30em; font-size: 18px; line-height: 1.55; color: rgba(252,247,235,.88); }
.mv3-out { margin-top: auto; align-self: flex-start; display: flex; flex-direction: column; gap: 4px; padding: 14px 18px; border-radius: 16px; background: rgba(252,247,235,.16); border: 1px solid rgba(252,247,235,.26); }
.mv3-out span { font-size: 10.5px; letter-spacing: .12em; opacity: .85; } .mv3-out b { font-weight: 500; font-size: 17px; }
.mv3-segs { display: flex; gap: 6px; margin-top: 24px; } .mv3-segs i { flex: 1; height: 4px; border-radius: 4px; background: rgba(252,247,235,.2); transition: background .4s ease; } .mv3-segs i.on { background: #fcf7eb; }
@media (max-width: 899px) { .mv3-grid { grid-template-columns: 1fr; } .mv3-detail { min-height: 380px; } }

/* M4 ring */
.mv4-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(40px, 6vw, 100px); align-items: center; }
.mv4-ring { position: relative; width: 100%; max-width: 560px; aspect-ratio: 1; margin: 0 auto; }
.mv4-ring svg { position: absolute; inset: 0; width: 100%; height: 100%; transform: rotate(-90deg); }
.mv4-track { fill: none; stroke: rgba(42,23,8,.1); stroke-width: .6; }
.mv4-arc { fill: none; stroke: var(--intigris-coral); stroke-width: .9; stroke-linecap: round; transition: stroke-dashoffset .9s cubic-bezier(.22,.61,.36,1); }
.mv4-node { position: absolute; transform: translate(-50%, -50%); display: grid; place-items: center; width: 58px; height: 58px; border: 0; border-radius: 18px; font-family: var(--hx-mono); font-size: 13px; cursor: pointer; background: #fff; color: var(--hx-muted);
  box-shadow: inset 0 0 0 1px rgba(42,23,8,.1), 0 8px 18px -10px rgba(42,23,8,.35); transition: transform .4s cubic-bezier(.22,.61,.36,1), background .4s ease, color .4s ease, box-shadow .4s ease; }
.mv4-node:hover { transform: translate(-50%, -50%) scale(1.08); }
.mv4-node.done.is-scan, .mv4-node.cur.is-scan { background: radial-gradient(120% 120% at 30% 20%, #ffb199 0%, var(--intigris-coral) 45%, #c8411a 100%); color: #fff; box-shadow: inset 0 1.5px 0 rgba(255,255,255,.55), 0 10px 22px -8px rgba(255,95,54,.75); }
.mv4-node.done.is-up, .mv4-node.cur.is-up { background: radial-gradient(120% 120% at 30% 20%, #5a3a26 0%, #2a1708 50%, #0e0804 100%); color: #fcf7eb; box-shadow: inset 0 1.5px 0 rgba(255,255,255,.25), 0 0 0 2px rgba(255,95,54,.6), 0 10px 22px -8px rgba(14,8,4,.7); }
.mv4-node.cur { transform: translate(-50%, -50%) scale(1.18); }
.mv4-gate { position: absolute; transform: translate(-50%, -50%); padding: 5px 9px; border-radius: 999px; font-size: 9.5px; letter-spacing: .08em; background: #fff; color: var(--hx-coral); border: 1.5px dashed rgba(255,95,54,.5); white-space: nowrap; }
.mv4-center { position: absolute; inset: 24%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; gap: 8px; animation: mvIn .5s cubic-bezier(.22,.61,.36,1); }
.mv4-center span { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.mv4-center b { font-size: clamp(30px, 3.2vw, 48px); font-weight: 500; letter-spacing: -.04em; line-height: 1; }
.mv4-center em { font-style: normal; font-family: var(--hx-mono); font-size: 12px; color: var(--hx-muted); }
.mv4 .hx-head { margin-bottom: 28px; } .mv4 .hx-h2 { font-size: clamp(36px, 4vw, 60px); }
.mv4-card { position: relative; overflow: hidden; padding: 28px 30px; border-radius: 26px; background: #fff; border: 1px solid rgba(42,23,8,.07); box-shadow: 0 30px 60px -40px rgba(42,23,8,.45); animation: mvIn .5s cubic-bezier(.22,.61,.36,1); }
.mv4-card.is-up { background: ${NIGHT}; color: #fcf7eb; border-color: transparent; }
.mv4-tag { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.mv4-card h3 { margin: 10px 0 8px; font-size: 30px; font-weight: 500; letter-spacing: -.03em; color: inherit; }
.mv4-card p { margin: 0 0 18px; font-size: 16px; line-height: 1.55; color: var(--hx-muted); } .mv4-card.is-up p { color: rgba(252,247,235,.75); }
.mv4-out { display: inline-flex; flex-direction: column; gap: 3px; padding: 12px 16px; border-radius: 14px; background: rgba(255,95,54,.08); } .mv4-card.is-up .mv4-out { background: rgba(252,247,235,.08); }
.mv4-out span { font-size: 10.5px; letter-spacing: .12em; color: var(--hx-coral); } .mv4-out b { font-weight: 500; font-size: 15.5px; }
.mv4-nav { display: flex; align-items: center; gap: 10px; margin-top: 20px; }
.mv4-nav button { flex: none; width: 46px; height: 46px; border-radius: 16px; border: 1.5px solid rgba(42,23,8,.15); background: #fff; font-size: 18px; cursor: pointer; color: var(--hx-ink); transition: background .3s, color .3s, border-color .3s, transform .3s; }
.mv4-nav button:hover { background: var(--intigris-coral); border-color: var(--intigris-coral); color: #fff; transform: translateY(-2px); }
.mv4-nav span { margin-left: 8px; font-size: 14px; color: var(--hx-muted); }
@media (max-width: 899px) { .mv4-grid { grid-template-columns: 1fr; } .mv4-side { order: -1; } .mv4-node { width: 44px; height: 44px; border-radius: 14px; font-size: 11px; } .mv4-center b { font-size: 26px; } }

/* M5 deck */
.mv5-deck { display: flex; flex-direction: column; gap: 28px; max-width: 1100px; margin: 0 auto; padding-bottom: 8vh; }
.mv5-card { position: sticky; top: calc(110px + var(--k) * 16px); min-height: 300px; display: grid; grid-template-columns: auto minmax(0, 1fr) 260px; gap: clamp(24px, 3vw, 48px); align-items: center; padding: clamp(28px, 3.5vw, 48px); border-radius: 30px; color: #fcf7eb; overflow: hidden; box-shadow: 0 -24px 50px -30px rgba(42,23,8,.45), 0 30px 60px -40px rgba(42,23,8,.5); }
.mv5-card--scan { background: ${CORAL}; } .mv5-card--up { background: ${NIGHT}; }
.mv5-card--gate { background: #fff4ef; color: var(--hx-ink); border: 2px dashed rgba(255,95,54,.5); grid-template-columns: auto minmax(0, 1fr); min-height: 220px; }
.mv5-card--scan.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.22), transparent 60%); }
.mv5-card--up.hx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.2), transparent 60%); }
.mv5-big { font-size: clamp(90px, 10vw, 150px); font-weight: 500; letter-spacing: -.07em; line-height: .8; color: #fcf7eb; min-width: 1.2em; }
.mv5-card--up .mv5-big, .mv5-card--gate .mv5-big { color: var(--intigris-coral); }
.mv5-tag { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; } .mv5-card--up .mv5-tag, .mv5-card--gate .mv5-tag { color: var(--hx-coral); }
.mv5-card h3 { margin: 12px 0 10px; font-size: clamp(32px, 3.2vw, 48px); font-weight: 500; letter-spacing: -.04em; line-height: 1; color: inherit; }
.mv5-card p { margin: 0; font-size: 17px; line-height: 1.55; opacity: .86; max-width: 30em; }
.mv5-out { align-self: stretch; display: flex; flex-direction: column; justify-content: flex-end; gap: 6px; padding: 20px; border-radius: 20px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.24); }
.mv5-out span { font-size: 10.5px; letter-spacing: .12em; opacity: .85; } .mv5-out b { font-size: 18px; font-weight: 500; letter-spacing: -.01em; }
@media (max-width: 899px) { .mv5-card { grid-template-columns: 1fr; top: calc(80px + var(--k) * 10px); gap: 14px; } .mv5-big { font-size: 64px; } }
`;
