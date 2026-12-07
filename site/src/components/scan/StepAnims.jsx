/* ==================================================================== */
/*  Animated icons for the upgrade steps 5-8 (To-be, Plan, Build, Measure), Bing picked A2 */
/*  on 2026-12-07: mini scenes in a glass tile (old path → new path, spec checklist        */
/*  ticking, an agent being built and going online, a gauge needle sweeping up).           */
/* ==================================================================== */
import React from 'react';

const S48 = { viewBox: '0 0 48 48', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const d = (s) => ({ '--d': s });


const SCENES = {
  tobe: (
    <svg {...S48}>
      <path className="sa2-old" d="M8 34L16 18L24 30L32 14L40 24" stroke="rgba(252,247,235,.45)" strokeWidth="2" strokeDasharray="2.5 3" />
      <path className="sa2-new" pathLength="1" d="M8 34C20 34 28 14 40 14" stroke="currentColor" strokeWidth="2.6" />
      <circle cx="8" cy="34" r="3.6" fill="#fcf7eb" /><circle cx="40" cy="14" r="3.6" fill="currentColor" />
      <circle r="2.2" fill="#fff"><animateMotion dur="3s" repeatCount="indefinite" path="M8 34C20 34 28 14 40 14" /></circle>
    </svg>
  ),
  plan: (
    <svg {...S48}>
      <rect x="9" y="6" width="30" height="36" rx="6" stroke="rgba(252,247,235,.45)" strokeWidth="2" />
      {[15, 24, 33].map((y, k) => (
        <g key={y}>
          <rect x="14" y={y - 3} width="6" height="6" rx="1.8" stroke="rgba(252,247,235,.55)" strokeWidth="1.6" />
          <path className="sa2-tick" style={d(k * .5 + 's')} pathLength="1" d={`M15.2 ${y}l1.6 1.6 3.4-3.6`} stroke="currentColor" strokeWidth="2.2" />
          <path d={`M24 ${y}h${k === 2 ? 8 : 11}`} stroke="rgba(252,247,235,.4)" strokeWidth="2" />
        </g>
      ))}
    </svg>
  ),
  build: (
    <svg {...S48}>
      <path d="M24 7v5" stroke="currentColor" strokeWidth="2.2" /><circle className="sa2-ant" cx="24" cy="5.5" r="2.4" fill="currentColor" />
      <rect className="sa2-head" pathLength="1" x="10" y="12" width="28" height="22" rx="7" stroke="#fcf7eb" strokeWidth="2.4" />
      <rect className="sa2-eye" x="17" y="19.5" width="4.4" height="6" rx="2.2" fill="currentColor" />
      <rect className="sa2-eye" x="26.6" y="19.5" width="4.4" height="6" rx="2.2" fill="currentColor" />
      <path d="M19.5 29.5h9" stroke="#fcf7eb" strokeWidth="2.2" />
      <circle className="sa2-on" cx="38" cy="37" r="4.2" fill="#7fd49b" />
    </svg>
  ),
  measure: (
    <svg {...S48}>
      <path d="M8 34A16 16 0 0 1 40 34" stroke="rgba(252,247,235,.16)" strokeWidth="4.5" />
      <path className="sa2-arc" pathLength="1" d="M8 34A16 16 0 0 1 40 34" stroke="currentColor" strokeWidth="4.5" />
      <path d="M11.2 24.6l2.8 1.4" stroke="rgba(252,247,235,.6)" strokeWidth="1.6" />
      <g className="sa2-needle"><path d="M24 34V19.5" stroke="#fcf7eb" strokeWidth="2.6" /></g>
      <circle cx="24" cy="34" r="3.2" fill="#fcf7eb" />
    </svg>
  ),
};


/* temporary (Bing 2026-12-07): wide versions of the scenes for refinements R2 / R3 */
const W96 = { viewBox: '0 0 96 48', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const TOBE_W = 'M8 36C44 36 52 12 88 12';
const WIDE = {
  tobe: (
    <svg {...W96}>
      <path className="sa2-old" d="M8 36L20 18L32 32L46 12L60 30L74 16L88 12" stroke="rgba(252,247,235,.4)" strokeWidth="1.8" strokeDasharray="2.5 3" />
      <path className="sa2-new" pathLength="1" d={TOBE_W} stroke="currentColor" strokeWidth="2.6" />
      <circle className="sa2-cp" style={d('0s')} cx="36.7" cy="29.8" r="2.6" fill="#1a120d" stroke="#fcf7eb" strokeWidth="1.6" />
      <circle className="sa2-cp" style={d('.4s')} cx="59.3" cy="18.2" r="2.6" fill="#1a120d" stroke="#fcf7eb" strokeWidth="1.6" />
      <circle cx="8" cy="36" r="3.8" fill="#fcf7eb" /><circle cx="88" cy="12" r="3.8" fill="currentColor" />
      <circle r="2.2" fill="#fff"><animateMotion dur="3s" repeatCount="indefinite" path={TOBE_W} /></circle>
    </svg>
  ),
  plan: (
    <svg {...W96}>
      <rect x="4" y="5" width="88" height="38" rx="7" stroke="rgba(252,247,235,.4)" strokeWidth="1.8" />
      {[15, 24, 33].map((y, k) => (
        <g key={y}>
          <rect x="10" y={y - 3} width="6" height="6" rx="1.8" stroke="rgba(252,247,235,.55)" strokeWidth="1.6" />
          <path className="sa2-tick" style={d(k * .5 + 's')} pathLength="1" d={`M11.2 ${y}l1.6 1.6 3.4-3.6`} stroke="currentColor" strokeWidth="2.2" />
          <path d={`M22 ${y}h${[38, 30, 24][k]}`} stroke="rgba(252,247,235,.4)" strokeWidth="2" />
          <rect className="sa2-pill" style={d(k * .5 + 's')} x="68" y={y - 2.6} width="18" height="5.2" rx="2.6" fill="currentColor" />
        </g>
      ))}
    </svg>
  ),
  build: (
    <svg {...W96}>
      <rect x="4" y="15" width="17" height="17" rx="4.5" stroke="rgba(252,247,235,.45)" strokeWidth="1.8" />
      <rect x="75" y="15" width="17" height="17" rx="4.5" stroke="rgba(252,247,235,.45)" strokeWidth="1.8" />
      <path className="sa2-link" d="M22 23.5H33M63 23.5H74" stroke="currentColor" strokeWidth="2" strokeDasharray="2 3" />
      <path d="M48 7v5" stroke="currentColor" strokeWidth="2.2" /><circle className="sa2-ant" cx="48" cy="5.5" r="2.4" fill="currentColor" />
      <rect className="sa2-head" pathLength="1" x="34" y="12" width="28" height="22" rx="7" stroke="#fcf7eb" strokeWidth="2.4" />
      <rect className="sa2-eye" x="41" y="19.5" width="4.4" height="6" rx="2.2" fill="currentColor" />
      <rect className="sa2-eye" x="50.6" y="19.5" width="4.4" height="6" rx="2.2" fill="currentColor" />
      <path d="M43.5 29.5h9" stroke="#fcf7eb" strokeWidth="2.2" />
      <circle className="sa2-on" cx="62" cy="37" r="4.2" fill="#7fd49b" />
    </svg>
  ),
  measure: (
    <svg {...W96}>
      <path d="M8 38A18 18 0 0 1 44 38" stroke="rgba(252,247,235,.16)" strokeWidth="4.5" />
      <path className="sa2-arc" pathLength="1" d="M8 38A18 18 0 0 1 44 38" stroke="currentColor" strokeWidth="4.5" />
      <g className="sa2-needle-w"><path d="M26 38V24" stroke="#fcf7eb" strokeWidth="2.6" /></g>
      <circle cx="26" cy="38" r="3.2" fill="#fcf7eb" />
      <path d="M54 31H91" stroke="rgba(252,247,235,.35)" strokeWidth="1.6" strokeDasharray="2 3" />
      <path className="sa2-line" pathLength="1" d="M54 36L63 32L71 33L80 22L90 12" stroke="currentColor" strokeWidth="2.6" />
      <circle className="sa2-pt" cx="90" cy="12" r="3.4" fill="currentColor" />
    </svg>
  ),
};

const KEYS = ['tobe', 'plan', 'build', 'measure'];
export function StepAnim({ i, v = 0 }) {
  const k = KEYS[i - 4];
  return <span className={'sa sa--' + k + (v ? ' sa--r' + v : '')} aria-hidden="true">{(v >= 2 ? WIDE : SCENES)[k]}</span>;
}

export const SA_CSS = `
.sa { flex: none; display: grid; place-items: center; color: var(--intigris-coral); width: 72px; height: 72px; border-radius: 20px; background: radial-gradient(120% 120% at 20% 0%, rgba(255,95,54,.28), rgba(255,95,54,.08) 60%); border: 1px solid rgba(255,95,54,.3); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
.sa svg { width: 50px; height: 50px; overflow: visible; }
.bt-card--row:hover .sa { box-shadow: 0 0 0 1px rgba(255,95,54,.5), 0 10px 24px -10px rgba(255,95,54,.6); }
.sa { transition: box-shadow .3s ease; }
.sa svg * { transform-box: fill-box; }

.sa2-old { animation: saFade 3s ease infinite; }
@keyframes saFade { 0%, 25% { opacity: 1; } 55%, 92% { opacity: .12; } 100% { opacity: 1; } }
.sa2-new { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saDraw 3s ease infinite; }
@keyframes saDraw { 0%, 18% { stroke-dashoffset: 1; } 58%, 92% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-tick { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saWrite 3.4s ease var(--d) infinite both; }
.sa2-head { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saHead 3.6s ease infinite; }
@keyframes saHead { 0% { stroke-dashoffset: 1; } 35%, 90% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-eye { transform-origin: center; animation: saEye 3.6s ease infinite; }
@keyframes saEye { 0%, 32% { transform: scaleY(0); } 40%, 62% { transform: scaleY(1); } 66% { transform: scaleY(.1); } 70%, 90% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
.sa2-on { transform-origin: center; animation: saOn 3.6s ease infinite; }
@keyframes saOn { 0%, 40% { transform: scale(0); } 48% { transform: scale(1.3); } 54%, 90% { transform: scale(1); } 100% { transform: scale(0); } }
.sa2-ant { animation: saBlink 1.2s ease-in-out infinite; } @keyframes saBlink { 50% { opacity: .35; } }
.sa2-arc { stroke-dasharray: 1; stroke-dashoffset: .92; animation: saArc 3.4s cubic-bezier(.5,1.4,.5,1) infinite; }
@keyframes saArc { 0%, 10% { stroke-dashoffset: .92; } 45%, 85% { stroke-dashoffset: .12; } 100% { stroke-dashoffset: .92; } }
.sa svg .sa2-needle { transform-box: view-box; transform-origin: 24px 34px; animation: saNeedle 3.4s cubic-bezier(.5,1.4,.5,1) infinite; }
@keyframes saNeedle { 0%, 10% { transform: rotate(-72deg); } 45%, 85% { transform: rotate(60deg); } 100% { transform: rotate(-72deg); } }


/* temporary refinements (?ic=1..3) */
.sa2-cp { transform-origin: center; animation: saCp 3s ease var(--d) infinite both; }
@keyframes saCp { 0%, 30% { transform: scale(0); } 36% { transform: scale(1.35); } 40%, 92% { transform: scale(1); } 100% { transform: scale(0); } }
.sa2-pill { animation: saPill 3.4s ease var(--d) infinite both; }
@keyframes saPill { 0% { opacity: .12; } 22%, 82% { opacity: 1; } 96%, 100% { opacity: .12; } }
.sa2-link { animation: saFlow .9s linear infinite; } @keyframes saFlow { to { stroke-dashoffset: -10; } }
.sa svg .sa2-needle-w { transform-box: view-box; transform-origin: 26px 38px; animation: saNeedle 3.4s cubic-bezier(.5,1.4,.5,1) infinite; }
.sa2-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saLine 3.4s ease infinite; }
@keyframes saLine { 0%, 10% { stroke-dashoffset: 1; } 45%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-pt { transform-origin: center; animation: saPt 3.4s ease infinite; }
@keyframes saPt { 0%, 42% { transform: scale(0); } 50% { transform: scale(1.35); } 55%, 85% { transform: scale(1); } 100% { transform: scale(0); } }

/* R1 · big tile */
.bt-card--ic1 { gap: 16px; padding: 14px 24px 14px 14px; align-items: stretch; }
.bt-card--ic1 .bt-card-body { justify-content: center; padding: 6px 0; }
.sa--r1 { width: 124px; height: auto; min-height: 124px; border-radius: 16px; } .sa--r1 svg { width: 96px; height: 96px; }
/* R2 · side panel, flush to the card edge */
.bt-card--ic2 { gap: 0; padding: 0; align-items: stretch; }
.bt-card--ic2 .bt-card-body { padding: 22px 26px; justify-content: center; }
.sa--r2 { width: clamp(190px, 34%, 280px); height: auto; min-height: 136px; border-radius: 0; border: 0; border-right: 1px solid rgba(255,95,54,.22); box-shadow: none; padding: 14px; }
.sa--r2 svg { width: 100%; height: auto; max-height: 120px; }
.bt-card--row:hover .sa--r2, .bt-card--row:hover .sa--r3 { box-shadow: none; }
/* R3 · scene across the card, no box */
.bt--dark .bt-card--ic3 { gap: 8px; padding: 18px 18px 18px 26px; align-items: center; background: radial-gradient(60% 120% at 85% 50%, rgba(255,95,54,.16), transparent 70%), rgba(252,247,235,.05); }
.bt-card--ic3 .bt-card-body { flex: 1 1 52%; }
.sa--r3 { order: 2; flex: 1 1 44%; width: auto; height: 124px; background: none; border: 0; box-shadow: none; border-radius: 0; }
.sa--r3 svg { width: 100%; height: 100%; }
@media (max-width: 699px) {
  .sa--r1 { width: 92px; min-height: 92px; } .sa--r1 svg { width: 72px; height: 72px; }
  .bt-card--ic2, .bt--dark .bt-card--ic3 { flex-direction: column; }
  .sa--r2 { width: 100%; min-height: 0; height: 120px; border-right: 0; border-bottom: 1px solid rgba(255,95,54,.22); }
  .sa--r2 svg { height: 100%; }
  .bt--dark .bt-card--ic3 { padding: 18px 22px 22px; align-items: stretch; } .sa--r3 { order: 0; flex: none; width: 100%; height: 104px; margin-bottom: 14px; } .sa--r3 svg { height: 104px; }
}

@media (prefers-reduced-motion: reduce) { .sa svg * { animation: none !important; stroke-dashoffset: 0 !important; transform: none !important; opacity: 1 !important; } }
`;
