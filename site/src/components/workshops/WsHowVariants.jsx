/* TEMP (Bing 2026-12-08): three orange redesigns of 'How it works', shown with /ai-workshops?hw=1..3.
   Same content (HOW): intake call → the workshop → take it home. */
import React from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useIn, spot } from '../home/HomeAI.jsx';

const steps = () => [
  { n: '01', t: tx('Intake call', 'Intakecall'), m: tx('30 min, beforehand', '30 min, vooraf'),
    d: tx('We tune the level and the examples to your team and the tools you already use. For Advanced, you send us 2–3 written-out processes.', 'We stemmen het niveau en de voorbeelden af op je team en de tools die je al gebruikt. Voor Advanced lever je 2–3 uitgeschreven processen aan.') },
  { n: '02', t: tx('The workshop', 'De workshop'), m: tx('½ day or 1 day', '½ dag of 1 dag'),
    d: tx('On site or online via Google Meet, in Dutch or English. On site has our preference: more interaction in the group.', 'Op locatie of online via Google Meet, in het Nederlands of Engels. Op locatie heeft onze voorkeur: meer interactie in de groep.') },
  { n: '03', t: tx('Take it home', 'Mee naar huis'), m: tx('The same day', 'Dezelfde dag'),
    d: tx('Slides, handout and prompt card, plus the AI literacy record for your own files. After Advanced: your top-5 use-case roadmap.', 'Slides, handout en promptkaart, plus het AI-geletterdheidsdossier voor je eigen administratie. Na Advanced: je top-5 use-case-roadmap.') },
];
const head = <Head eyebrow={tx('HOW IT WORKS', 'ZO WERKT HET')} a={tx('Three steps,', 'Drie stappen,')} b={tx('no surprises.', 'geen verrassingen.')} />;

/* H1 · glass track: the current track on coral, cream nodes, frosted cards */
function H1() {
  const [ref, inV] = useIn(.3);
  return (
    <section id="ws-how" className={'hx-sheet hwv hwv1' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <ol className="h1-track">
          <li className="h1-line" aria-hidden="true"><i /></li>
          {steps().map((s, i) => (
            <li key={s.n} className="h1-step" style={{ '--i': i }}>
              <span className="h1-node hx-mono">{s.n}</span>
              <div className="h1-card hx-spot" onPointerMove={spot}>
                <span className="hx-mono h1-m">{s.m}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* H2 · big numbers: three open columns, giant outlined step numbers, a cream rule that draws across */
function H2() {
  const [ref, inV] = useIn(.3);
  return (
    <section id="ws-how" className={'hx-sheet hwv hwv2' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <ol className="h2-cols">
          {steps().map((s, i) => (
            <li key={s.n} style={{ '--i': i }}>
              <span className="h2-n" aria-hidden="true">{s.n}</span>
              <span className="h2-rule" aria-hidden="true"><i /></span>
              <span className="hx-mono h2-m">{s.m}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* H3 · staircase: cream cards step down like a path, a dark number disc on each card's edge, arrows between */
function H3() {
  const [ref, inV] = useIn(.25);
  return (
    <section id="ws-how" className={'hx-sheet hwv hwv3' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <ol className="h3-stairs">
          {steps().map((s, i) => (
            <li key={s.n} className="h3-step hx-spot" style={{ '--i': i }} onPointerMove={spot}>
              <span className="h3-disc hx-mono">{s.n}</span>
              <span className="hx-mono h3-m">{s.m}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
              {i < 2 && <span className="h3-arrow" aria-hidden="true"><svg viewBox="0 0 40 24"><path d="M2 12h34M27 4l9 8-9 8" /></svg></span>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WsHowVariant({ v }) {
  const V = [H1, H2, H3][v - 1];
  return <><V /><style dangerouslySetInnerHTML={{ __html: HWV_CSS }} /></>;
}

const HWV_CSS = `
/* shared: brand coral sheet (as the home's coral section) */
.hx-root .hx-sheet.hwv { background: linear-gradient(120deg, #ff9166 0%, var(--intigris-coral) 45%, var(--intigris-coral-700, #d9481f) 85%, #b23a14 100%); color: #fcf7eb; box-shadow: 0 -30px 60px -30px rgba(80,20,0,.45); }
.hwv .hx-eyebrow { color: var(--intigris-dark-brown, #402301); } .hwv .hx-eyebrow i { background: var(--intigris-dark-brown, #402301); }
.hwv .hx-h2 { color: #fcf7eb; } .hwv .hx-h2 em { color: var(--intigris-dark-brown, #402301); }

/* H1 · glass track */
.h1-track { position: relative; list-style: none; margin: clamp(40px, 5vw, 64px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.h1-line { position: absolute; left: calc(100% / 6); right: calc(100% / 6); top: 27px; height: 3px; border-radius: 3px; background: rgba(255,255,255,.24); }
.h1-line i { position: absolute; inset: 0; border-radius: 3px; background: #fcf7eb; box-shadow: 0 0 14px rgba(255,255,255,.6); transform: scaleX(0); transform-origin: left; transition: transform 1.8s cubic-bezier(.45,0,.55,1) .3s; }
.hwv1.in .h1-line i { transform: scaleX(1); }
.h1-step { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.h1-node { position: relative; z-index: 1; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; font-size: 13px; letter-spacing: .06em; background: rgba(255,255,255,.18); color: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.45); transition: background .4s ease calc(.3s + var(--i) * .8s), color .4s ease calc(.3s + var(--i) * .8s), box-shadow .4s ease calc(.3s + var(--i) * .8s); }
.hwv1.in .h1-node { background: #fcf7eb; color: var(--intigris-coral); box-shadow: 0 0 0 7px rgba(255,255,255,.18), 0 10px 24px -8px rgba(80,20,0,.5); }
.h1-card { position: relative; overflow: hidden; align-self: stretch; flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: 24px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.34); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 30px 60px -36px rgba(80,20,0,.6), inset 0 1px 0 rgba(255,255,255,.3); opacity: 0; transform: translateY(20px); transition: opacity .6s ease calc(.3s + var(--i) * .8s), transform .7s cubic-bezier(.22,.61,.36,1) calc(.3s + var(--i) * .8s); }
.hwv1.in .h1-card { opacity: 1; transform: none; }
.h1-card.hx-spot::before { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.2), transparent 60%); }
.h1-m { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--intigris-dark-brown, #402301); }
.h1-card h3 { margin: 0; font-size: clamp(24px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; color: #fcf7eb; }
.h1-card p { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(252,247,235,.92); }
@media (max-width: 899px) { .h1-track { grid-template-columns: 1fr; gap: 14px; } .h1-line { left: 27px; right: auto; top: 28px; bottom: 28px; width: 3px; height: auto; } .h1-line i { transform: scaleY(0); transform-origin: top; } .hwv1.in .h1-line i { transform: scaleY(1); } .h1-step { flex-direction: row; align-items: flex-start; gap: 16px; } .h1-node { flex: none; } }

/* H2 · big numbers */
.h2-cols { list-style: none; margin: clamp(48px, 6vw, 80px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(28px, 4vw, 64px); }
.h2-cols li { display: flex; flex-direction: column; gap: 12px; opacity: 0; transform: translateY(24px); transition: opacity .7s ease calc(.2s + var(--i) * .35s), transform .8s cubic-bezier(.22,.61,.36,1) calc(.2s + var(--i) * .35s); }
.hwv2.in .h2-cols li { opacity: 1; transform: none; }
.h2-n { font-size: clamp(96px, 11vw, 168px); font-weight: 500; line-height: .82; letter-spacing: -.06em; color: transparent; -webkit-text-stroke: 1.5px rgba(252,247,235,.85); }
.h2-rule { position: relative; display: block; height: 2px; margin: 14px 0 8px; background: rgba(255,255,255,.25); border-radius: 2px; overflow: hidden; }
.h2-rule i { position: absolute; inset: 0; background: var(--intigris-dark-brown, #402301); transform: scaleX(0); transform-origin: left; transition: transform 1.1s cubic-bezier(.45,0,.55,1) calc(.5s + var(--i) * .35s); }
.hwv2.in .h2-rule i { transform: scaleX(1); }
.h2-m { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--intigris-dark-brown, #402301); }
.h2-cols h3 { margin: 0; font-size: clamp(28px, 2.6vw, 40px); font-weight: 500; letter-spacing: -.035em; color: #fcf7eb; }
.h2-cols p { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(252,247,235,.92); max-width: 38ch; }
@media (max-width: 899px) { .h2-cols { grid-template-columns: 1fr; gap: 44px; } .h2-n { font-size: 96px; } }

/* H3 · staircase */
.h3-stairs { list-style: none; margin: clamp(44px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(36px, 4vw, 56px); align-items: start; }
.h3-step { position: relative; display: flex; flex-direction: column; gap: 10px; padding: 46px 28px 30px; border-radius: 26px; background: #fcf7eb; color: var(--hx-ink); box-shadow: 0 34px 70px -36px rgba(80,20,0,.7); opacity: 0; transform: translateY(30px); transition: opacity .7s ease calc(.2s + var(--i) * .3s), transform .8s cubic-bezier(.22,.61,.36,1) calc(.2s + var(--i) * .3s); }
@media (min-width: 900px) { .h3-step:nth-child(2) { margin-top: 56px; } .h3-step:nth-child(3) { margin-top: 112px; } }
.hwv3.in .h3-step { opacity: 1; transform: none; }
.h3-step.hx-spot::before { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.12), transparent 60%); }
.h3-disc { position: absolute; top: 0; left: 28px; transform: translateY(-50%); display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; background: var(--intigris-dark-brown, #402301); color: #fcf7eb; font-size: 14px; letter-spacing: .06em; box-shadow: 0 0 0 6px rgba(252,247,235,.25); }
.h3-m { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: #d8431d; }
.h3-step h3 { margin: 0; font-size: clamp(24px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; }
.h3-step p { margin: 0; font-size: 15.5px; line-height: 1.55; color: var(--hx-muted); }
.h3-arrow { position: absolute; top: 50%; right: calc(-1 * clamp(36px, 4vw, 56px)); width: clamp(36px, 4vw, 56px); display: grid; place-items: center; color: #fcf7eb; }
.h3-arrow svg { width: 30px; height: 18px; fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; transform: rotate(18deg); }
@media (max-width: 899px) { .h3-stairs { grid-template-columns: 1fr; gap: 46px; } .h3-arrow { top: auto; bottom: -40px; right: auto; left: 40px; width: auto; } .h3-arrow svg { transform: rotate(90deg); } }
@media (prefers-reduced-motion: reduce) { .h1-card, .h1-node, .h1-line i, .h2-cols li, .h2-rule i, .h3-step { transition: none !important; } }
`;
