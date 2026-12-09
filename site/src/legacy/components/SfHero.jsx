/* Salesforce view of the home hero, final (Bing 2026-12-09, 'SF 10'):
   - background: the real Asterweg 71 team photo as a warm dark duotone, with a coral glow that follows the mouse
   - the three stats in one row under 'Smarten up your <word>', separated by thin lines
   - the Salesforce Summit Partner badge on the right, its top level with the top of the AI/Salesforce switcher (phones: beside the title)
   The switcher and the headline itself stay in Hero.jsx (HeroCinematic). The other designs (SF 1-9): git 32b9fcd. */
import React from 'react';

const { useEffect, useRef } = React;

/* background: duotone office photo + a coral glow that rests top-right and follows the mouse with a soft lag */
export function SfBg() {
  const ref = useRef(null);
  useEffect(() => {
    const sec = ref.current && ref.current.parentElement;
    if (!sec || window.matchMedia('(prefers-reduced-motion: reduce)').matches || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const home = { x: 82, y: 18 };
    const cur = { ...home }, to = { ...home };
    let raf = 0;
    const tick = () => {
      cur.x += (to.x - cur.x) * .06; cur.y += (to.y - cur.y) * .06;
      sec.style.setProperty('--sx', cur.x.toFixed(2) + '%'); sec.style.setProperty('--sy', cur.y.toFixed(2) + '%');
      raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > .05 ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (!raf) raf = requestAnimationFrame(tick); };
    const move = (e) => { const r = sec.getBoundingClientRect(); to.x = (e.clientX - r.left) / r.width * 100; to.y = (e.clientY - r.top) / r.height * 100; go(); };
    const leave = () => { to.x = home.x; to.y = home.y; go(); };
    sec.addEventListener('pointermove', move); sec.addEventListener('pointerleave', leave);
    return () => { sec.removeEventListener('pointermove', move); sec.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} className="sfb" aria-hidden="true">
      <img src="/assets/photos/office/asterweg-office-team.webp" alt="" className="sfb-ph" />
      <span className="sfb-tint" />
      <span className="sfb-glow" />
    </div>
  );
}

const STATS = (tx) => [
  ['15+', tx('Years Salesforce partner', 'Jaar Salesforce-partner')],
  ['300+', tx('Projects completed', 'Projecten opgeleverd')],
  ['4.5', tx('Customer satisfaction', 'Klanttevredenheid'), true],
];

/* the three stats in one row under the headline */
export function SfStatsRow({ tx }) {
  return (
    <div className="sfr">
      {STATS(tx).map(([n, l, star]) => (
        <div key={l}><b>{n}{star && <><i aria-hidden="true">★</i><small>/5</small></>}</b><span>{l}</span></div>
      ))}
    </div>
  );
}

/* the Summit badge, right-aligned, its top level with the top of the switcher (measured, so it follows any screen size) */
export function SfBadge({ tx }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const place = () => {
      const box = el.parentElement, sw = box && box.querySelector('.mode-toggle');
      if (!sw) return;
      const top = box.getBoundingClientRect().top;
      /* phones: the switcher spans the full width, so the badge sits beside the title's first line instead */
      const line = window.innerWidth <= 860 && box.querySelector('h1 .hero-line-mask');
      if (line) { const r = line.getBoundingClientRect(); el.style.top = (r.top - top + r.height / 2 - el.offsetHeight / 2) + 'px'; }
      else el.style.top = (sw.getBoundingClientRect().top - top) + 'px';
    };
    place();
    const t = setTimeout(place, 900); /* after the intro animation */
    window.addEventListener('resize', place);
    return () => { clearTimeout(t); window.removeEventListener('resize', place); };
  }, []);
  return <img ref={ref} className="sfb-badge" src="/assets/salesforce-summit-partner.webp" alt={tx('Salesforce Summit Partner', 'Salesforce Summit Partner')} />;
}

export const SF_HERO_CSS = `
.sf-hero { background: #2a1405; }
.sfb { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.sfb-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 70% 55%; filter: grayscale(1) contrast(1.05); mix-blend-mode: luminosity; opacity: .55; }
.sfb-tint { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(64,35,1,.96) 0%, rgba(120,45,10,.82) 38%, rgba(255,95,54,.45) 75%, rgba(255,95,54,.3) 100%); }
/* the coral light that follows the mouse */
.sfb-glow { position: absolute; inset: 0; mix-blend-mode: screen; background: radial-gradient(42% 58% at var(--sx, 82%) var(--sy, 18%), rgba(255,110,60,.55), rgba(255,95,54,.18) 45%, transparent 70%); }
.sf-hero .hero-cine-top { position: relative; }
.sfr { display: flex; align-items: stretch; margin-top: clamp(56px, 9vh, 104px); color: #fcf7eb; animation: sfIn .9s .4s cubic-bezier(.22,.61,.36,1) both; }
.sfr > div { display: grid; gap: 4px; padding: 0 clamp(18px, 2.4vw, 34px); border-left: 1px solid rgba(252,247,235,.35); }
.sfr > div:first-child { padding-left: 0; border-left: 0; }
.sfr b { font-size: clamp(32px, 3vw, 44px); font-weight: 500; letter-spacing: -.03em; line-height: 1; }
.sfr b i { font-style: normal; color: var(--intigris-coral); font-size: .5em; margin-left: 4px; vertical-align: .35em; }
.sfr b small { font-size: .55em; opacity: .55; font-weight: 400; }
.sfr span { font-size: 13.5px; color: rgba(252,247,235,.78); }
.sfb-badge { position: absolute; right: 0; top: 0; width: 112px; height: auto; filter: drop-shadow(0 12px 26px rgba(0,0,0,.5)); animation: sfIn .9s .3s cubic-bezier(.22,.61,.36,1) both; }
@keyframes sfIn { from { opacity: 0; transform: translateY(18px); } }
@media (max-width: 860px) { .sfb-badge { width: 80px; } }
@media (max-width: 620px) { .sfr > div { padding: 0 12px; } .sfr b { font-size: 26px; } .sfr span { font-size: 11.5px; } }
@media (prefers-reduced-motion: reduce) { .sfr, .sfb-badge { animation: none; } }
`;
