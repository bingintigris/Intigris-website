/* ==================================================================== */
/*  Animated icons for the upgrade steps 5-8 (To-be, Plan, Build, Measure), Bing 2026-12-07. */
/*  Three styles to choose from (temporary ?ic=1..3):                                     */
/*  A1 · line icons that come alive (same 46px chip as before)                            */
/*  A2 · mini scenes in a bigger glass tile (old path → new path, spec checklist ticking,  */
/*       an agent being built and going online, a gauge needle sweeping up)               */
/*  A3 · continuous motion (redesign cycle spinning, a dart landing on target, two gears, */
/*       a heartbeat line)                                                                 */
/* ==================================================================== */
import React from 'react';

const S24 = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' };
const S48 = { viewBox: '0 0 48 48', fill: 'none', strokeLinecap: 'round', strokeLinejoin: 'round' };
const d = (s) => ({ '--d': s });

const A1 = {
  tobe: (
    <svg {...S24}>
      <circle cx="4.5" cy="12" r="2.3" /><rect x="16.5" y="9.5" width="5" height="5" rx="1.5" />
      <path className="sa1-flow" d="M7 12C10 6.5 14 6.5 16.5 12" /><path className="sa1-flow" d="M16.5 12C14 17.5 10 17.5 7 12" />
      <circle r="1.4" fill="currentColor" stroke="none"><animateMotion dur="2.6s" repeatCount="indefinite" path="M7 12C10 6.5 14 6.5 16.5 12C14 17.5 10 17.5 7 12" /></circle>
    </svg>
  ),
  plan: (
    <svg {...S24}>
      <path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" />
      <path className="sa1-ln" style={d('0s')} pathLength="1" d="M9 11h6" /><path className="sa1-ln" style={d('.45s')} pathLength="1" d="M9 14.5h6" />
      <path className="sa1-ln" style={d('.9s')} pathLength="1" d="M9 18l1.6 1.6 3.2-3.4" />
    </svg>
  ),
  build: (
    <svg {...S24}>
      <path d="M3 21h18" />
      <rect className="sa1-blk" style={d('0s')} x="5" y="15" width="14" height="5" rx="1.2" />
      <rect className="sa1-blk" style={d('.35s')} x="7" y="9.5" width="10" height="5" rx="1.2" />
      <rect className="sa1-blk" style={d('.7s')} x="9" y="4" width="6" height="5" rx="1.2" />
    </svg>
  ),
  measure: (
    <svg {...S24}>
      <path d="M3 21h18" />
      <rect className="sa1-bar" style={d('0s')} x="5" y="13" width="3.2" height="7" rx="1" fill="currentColor" stroke="none" />
      <rect className="sa1-bar" style={d('.25s')} x="10.4" y="9" width="3.2" height="11" rx="1" fill="currentColor" stroke="none" />
      <rect className="sa1-bar" style={d('.5s')} x="15.8" y="4.5" width="3.2" height="15.5" rx="1" fill="currentColor" stroke="none" />
    </svg>
  ),
};

const A2 = {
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

const A3 = {
  tobe: (
    <svg {...S24}>
      <g className="sa3-spin">
        <path d="M19.5 9.5A8 8 0 0 0 5.2 8" /><path d="M4.5 14.5A8 8 0 0 0 18.8 16" />
        <path d="M5 3.5V8h4.5" /><path d="M19 20.5V16h-4.5" />
      </g>
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
    </svg>
  ),
  plan: (
    <svg {...S24}>
      <circle cx="12" cy="12" r="8.5" /><circle className="sa3-ring" cx="12" cy="12" r="4.5" />
      <circle className="sa3-dart" cx="12" cy="12" r="1.8" fill="currentColor" stroke="none" />
    </svg>
  ),
  build: (
    <svg {...S24}>
      <g className="sa3-gear"><circle cx="9.5" cy="14" r="5" strokeWidth="2.8" strokeDasharray="1.9 2" strokeLinecap="butt" /><circle cx="9.5" cy="14" r="2" /></g>
      <g className="sa3-gear sa3-gear--b"><circle cx="17.8" cy="6.6" r="3" strokeWidth="2.4" strokeDasharray="1.5 1.65" strokeLinecap="butt" /><circle cx="17.8" cy="6.6" r="1" /></g>
    </svg>
  ),
  measure: (
    <svg {...S24}>
      <path d="M2 13h4l2-5 3 10 2.5-8 2 3H22" opacity=".25" />
      <path className="sa3-ekg" pathLength="1" d="M2 13h4l2-5 3 10 2.5-8 2 3H22" />
    </svg>
  ),
};

const KEYS = ['tobe', 'plan', 'build', 'measure'];
export function StepAnim({ i, v = 1 }) {
  const k = KEYS[i - 4]; const set = v === 2 ? A2 : v === 3 ? A3 : A1;
  return <span className={'sa sa--v' + v + ' sa--' + k} aria-hidden="true">{set[k]}</span>;
}

export const SA_CSS = `
.sa { flex: none; display: grid; place-items: center; color: var(--intigris-coral); }
.sa svg { overflow: visible; }
.sa--v1, .sa--v3 { width: 46px; height: 46px; border-radius: 14px; background: rgba(255,95,54,.18); } .sa--v1 svg, .sa--v3 svg { width: 24px; height: 24px; }
.sa--v2 { width: 72px; height: 72px; border-radius: 20px; background: radial-gradient(120% 120% at 20% 0%, rgba(255,95,54,.28), rgba(255,95,54,.08) 60%); border: 1px solid rgba(255,95,54,.3); box-shadow: inset 0 1px 0 rgba(255,255,255,.12); }
.sa--v2 svg { width: 50px; height: 50px; }
.bt-card--row:hover .sa { box-shadow: 0 0 0 1px rgba(255,95,54,.5), 0 10px 24px -10px rgba(255,95,54,.6); }
.sa { transition: box-shadow .3s ease; }
.sa svg * { transform-box: fill-box; }

/* A1 */
.sa1-flow { stroke-dasharray: 2 2.4; opacity: .6; animation: saDash 1.1s linear infinite; }
@keyframes saDash { to { stroke-dashoffset: -8.8; } }
.sa1-ln { stroke-dasharray: 1; stroke-dashoffset: 1; animation: saWrite 3.2s ease var(--d) infinite both; }
@keyframes saWrite { 0% { stroke-dashoffset: 1; } 22%, 82% { stroke-dashoffset: 0; } 96%, 100% { stroke-dashoffset: 1; } }
.sa1-blk { animation: saDrop 3.2s cubic-bezier(.3,1.5,.5,1) var(--d) infinite both; }
@keyframes saDrop { 0% { transform: translateY(-7px); opacity: 0; } 16%, 82% { transform: none; opacity: 1; } 96%, 100% { transform: none; opacity: 0; } }
.sa1-bar { transform-origin: bottom; animation: saGrow 3.2s cubic-bezier(.3,1.3,.5,1) var(--d) infinite both; }
@keyframes saGrow { 0% { transform: scaleY(.15); } 28%, 82% { transform: scaleY(1); } 100% { transform: scaleY(.15); } }

/* A2 */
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

/* A3 */
.sa svg .sa3-spin { transform-box: view-box; transform-origin: 12px 12px; animation: saSpin 3.2s cubic-bezier(.6,0,.3,1) infinite; }
@keyframes saSpin { 0% { transform: rotate(0); } 40%, 50% { transform: rotate(180deg); } 90%, 100% { transform: rotate(360deg); } }
.sa3-dart { animation: saDart 2.8s cubic-bezier(.3,1.4,.5,1) infinite; }
@keyframes saDart { 0% { transform: translate(9px, -9px); opacity: 0; } 12% { opacity: 1; } 30%, 85% { transform: none; opacity: 1; } 100% { transform: none; opacity: 0; } }
.sa3-ring { transform-origin: center; animation: saRing 2.8s ease infinite; }
@keyframes saRing { 0%, 28% { transform: scale(1); } 36% { transform: scale(1.35); } 46%, 100% { transform: scale(1); } }
.sa3-gear { transform-origin: center; animation: saGear 4s linear infinite; } .sa3-gear--b { animation-direction: reverse; animation-duration: 2.4s; }
@keyframes saGear { to { transform: rotate(360deg); } }
.sa3-ekg { stroke-dasharray: .28 1; stroke-dashoffset: 1.28; animation: saEkg 1.8s linear infinite; }
@keyframes saEkg { to { stroke-dashoffset: 0; } }

@media (prefers-reduced-motion: reduce) { .sa svg * { animation: none !important; stroke-dashoffset: 0 !important; transform: none !important; opacity: 1 !important; } }
`;
