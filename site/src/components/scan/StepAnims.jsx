/* ==================================================================== */
/*  Animated scenes for the upgrade steps 5-8 (To-be, Plan, Build, Measure). Bing picked   */
/*  A2 then refinement R3 (2026-12-08): a wide scene across the right half of each card,   */
/*  no box. Old path → new path with checkpoints, spec checklist + tools/models/data,      */
/*  an agent built between two systems, a gauge plus a line climbing over the baseline.    */
/* ==================================================================== */
import React from 'react';

const d = (s) => ({ '--d': s });




const W96 = { viewBox: '0 0 96 48', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const TOBE_W = 'M8 36C44 36 52 12 88 12';
const SCENES = {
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
    <svg {...W96} viewBox="0 -2 96 48">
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
      <g className="sa2-needle"><path d="M26 38V24" stroke="#fcf7eb" strokeWidth="2.6" /></g>
      <circle cx="26" cy="38" r="3.2" fill="#fcf7eb" />
      <path d="M54 31H91" stroke="rgba(252,247,235,.35)" strokeWidth="1.6" strokeDasharray="2 3" />
      <path className="sa2-line" pathLength="1" d="M54 36L63 32L71 33L80 22L90 12" stroke="currentColor" strokeWidth="2.6" />
      <circle className="sa2-pt" cx="90" cy="12" r="3.4" fill="currentColor" />
    </svg>
  ),
};

const KEYS = ['tobe', 'plan', 'build', 'measure'];
export function StepAnim({ i }) {
  const k = KEYS[i - 4];
  return <span className={'sa sa--' + k} aria-hidden="true">{SCENES[k]}</span>;
}

export const SA_CSS = `
.bt--dark .bt-card--scene { gap: 8px; padding: 18px 18px 18px 26px; align-items: center; background: radial-gradient(60% 120% at 85% 50%, rgba(255,95,54,.16), transparent 70%), rgba(252,247,235,.05); }
.bt--dark .bt-card--scene h3 { font-size: clamp(26px, 2.2vw, 32px); letter-spacing: -.03em; }
.bt-card--scene .bt-card-body { flex: 1 1 52%; }
.sa { position: relative; order: 2; flex: 1 1 35%; align-self: center; height: 90px; color: var(--intigris-coral); }
.sa svg { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; }
.sa svg * { transform-box: fill-box; }

.sa2-old { animation: saFade 3s ease infinite; }
@keyframes saFade { 0%, 25% { opacity: 1; } 55%, 92% { opacity: .12; } 100% { opacity: 1; } }
.sa2-new { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saDraw 3s ease infinite; }
@keyframes saDraw { 0%, 18% { stroke-dashoffset: 1; } 58%, 92% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-tick { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saWrite 3.4s ease var(--d) infinite both; }
@keyframes saWrite { 0% { stroke-dashoffset: 1; } 22%, 82% { stroke-dashoffset: 0; } 96%, 100% { stroke-dashoffset: 1; } }
.sa2-head { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saHead 3.6s ease infinite; }
@keyframes saHead { 0% { stroke-dashoffset: 1; } 35%, 90% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-eye { transform-origin: center; animation: saEye 3.6s ease infinite; }
@keyframes saEye { 0%, 32% { transform: scaleY(0); } 40%, 62% { transform: scaleY(1); } 66% { transform: scaleY(.1); } 70%, 90% { transform: scaleY(1); } 100% { transform: scaleY(0); } }
.sa2-on { transform-origin: center; animation: saOn 3.6s ease infinite; }
@keyframes saOn { 0%, 40% { transform: scale(0); } 48% { transform: scale(1.3); } 54%, 90% { transform: scale(1); } 100% { transform: scale(0); } }
.sa2-ant { animation: saBlink 1.2s ease-in-out infinite; } @keyframes saBlink { 50% { opacity: .35; } }
.sa2-arc { stroke-dasharray: 1; stroke-dashoffset: .92; animation: saArc 3.4s cubic-bezier(.5,1.4,.5,1) infinite; }
@keyframes saArc { 0%, 10% { stroke-dashoffset: .92; } 45%, 85% { stroke-dashoffset: .12; } 100% { stroke-dashoffset: .92; } }
@keyframes saNeedle { 0%, 10% { transform: rotate(-72deg); } 45%, 85% { transform: rotate(60deg); } 100% { transform: rotate(-72deg); } }


.sa2-cp { transform-origin: center; animation: saCp 3s ease var(--d) infinite both; }
@keyframes saCp { 0%, 30% { transform: scale(0); } 36% { transform: scale(1.35); } 40%, 92% { transform: scale(1); } 100% { transform: scale(0); } }
.sa2-pill { animation: saPill 3.4s ease var(--d) infinite both; }
@keyframes saPill { 0% { opacity: .12; } 22%, 82% { opacity: 1; } 96%, 100% { opacity: .12; } }
.sa2-link { animation: saFlow .9s linear infinite; } @keyframes saFlow { to { stroke-dashoffset: -10; } }
.sa svg .sa2-needle { transform-box: view-box; transform-origin: 26px 38px; animation: saNeedle 3.4s cubic-bezier(.5,1.4,.5,1) infinite; }
.sa2-line { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saLine 3.4s ease infinite; }
@keyframes saLine { 0%, 10% { stroke-dashoffset: 1; } 45%, 85% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 1; } }
.sa2-pt { transform-origin: center; animation: saPt 3.4s ease infinite; }
@keyframes saPt { 0%, 42% { transform: scale(0); } 50% { transform: scale(1.35); } 55%, 85% { transform: scale(1); } 100% { transform: scale(0); } }

@media (max-width: 699px) {
  .bt--dark .bt-card--scene { flex-direction: column; padding: 18px 22px 22px; align-items: stretch; }
  .bt--dark .bt-card--scene h3 { font-size: 26px; }
  .sa { order: 0; flex: none; width: 100%; height: 80px; margin-bottom: 14px; }
}

@media (prefers-reduced-motion: reduce) { .sa svg * { animation: none !important; stroke-dashoffset: 0 !important; transform: none !important; opacity: 1 !important; } }
`;
