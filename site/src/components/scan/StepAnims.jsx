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


const KEYS = ['tobe', 'plan', 'build', 'measure'];
export function StepAnim({ i }) {
  const k = KEYS[i - 4];
  return <span className={'sa sa--' + k} aria-hidden="true">{SCENES[k]}</span>;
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


@media (prefers-reduced-motion: reduce) { .sa svg * { animation: none !important; stroke-dashoffset: 0 !important; transform: none !important; opacity: 1 !important; } }
`;
