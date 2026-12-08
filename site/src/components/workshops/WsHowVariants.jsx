/* TEMP (Bing 2026-12-08): orange redesigns of 'How it works', shown with /ai-workshops?hw=1..3.
   Round 2 (Impeccable): no step numbers, no same-size cards, no glass. Same content as HOW. */
import React from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useIn } from '../home/HomeAI.jsx';

const steps = () => [
  { k: 'call', when: tx('Beforehand', 'Vooraf'), t: tx('Intake call', 'Intakecall'), m: tx('30 min', '30 min'),
    d: tx('We tune the level and the examples to your team and the tools you already use. For Advanced, you send us 2–3 written-out processes.', 'We stemmen het niveau en de voorbeelden af op je team en de tools die je al gebruikt. Voor Advanced lever je 2–3 uitgeschreven processen aan.') },
  { k: 'room', when: tx('On the day', 'Op de dag'), t: tx('The workshop', 'De workshop'), m: tx('½ day or 1 day', '½ dag of 1 dag'),
    d: tx('On site or online via Google Meet, in Dutch or English. On site has our preference: more interaction in the group.', 'Op locatie of online via Google Meet, in het Nederlands of Engels. Op locatie heeft onze voorkeur: meer interactie in de groep.') },
  { k: 'home', when: tx('Afterwards', 'Daarna'), t: tx('Take it home', 'Mee naar huis'), m: tx('The same day', 'Dezelfde dag'),
    d: tx('Slides, handout and prompt card, plus the AI literacy record for your own files. After Advanced: your top-5 use-case roadmap.', 'Slides, handout en promptkaart, plus het AI-geletterdheidsdossier voor je eigen administratie. Na Advanced: je top-5 use-case-roadmap.') },
];
const head = <Head eyebrow={tx('HOW IT WORKS', 'ZO WERKT HET')} a={tx('Three steps,', 'Drie stappen,')} b={tx('no surprises.', 'geen verrassingen.')} />;

/* drawn line icons, one stroke weight */
const Ico = ({ k }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className="hk-ico">
    {k === 'call' && <><path d="M15 7h18a3 3 0 0 1 3 3v28a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3z" /><path d="M21 35h6" /><path d="M19 17c3-2.6 7-2.6 10 0M21.5 21c1.5-1.2 3.5-1.2 5 0" /></>}
    {k === 'room' && <><circle cx="24" cy="15" r="5" /><path d="M15 36c.8-5.4 4.4-8.6 9-8.6s8.2 3.2 9 8.6" /><circle cx="10.5" cy="20" r="3.6" /><path d="M4 35c.6-3.8 3-6 6.5-6 1.6 0 3 .5 4 1.3" /><circle cx="37.5" cy="20" r="3.6" /><path d="M44 35c-.6-3.8-3-6-6.5-6-1.6 0-3 .5-4 1.3" /><path d="M6 41h36" /></>}
    {k === 'home' && <><path d="M7 15a3 3 0 0 1 3-3h9l4 4h15a3 3 0 0 1 3 3v17a3 3 0 0 1-3 3H10a3 3 0 0 1-3-3z" /><path d="M17 28l4.5 4.5L31 23" /></>}
  </svg>
);

/* K1 · printed programme: three wide rows like an event programme, the moment in big dark type */
function K1() {
  const [ref, inV] = useIn(.25);
  return (
    <section id="ws-how" className={'hx-sheet hwv hk1' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <ol className="k1-rows">
          {steps().map((s, i) => (
            <li key={s.k} style={{ '--i': i }}>
              <span className="k1-when">{s.when}</span>
              <div className="k1-what"><h3>{s.t}</h3><span className="k1-m">{s.m}</span></div>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* K2 · one sheet: a single cream handout on the coral, three columns with drawn icons and dotted arrows */
function K2() {
  const [ref, inV] = useIn(.25);
  return (
    <section id="ws-how" className={'hx-sheet hwv hk2' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <div className="k2-sheet">
          {steps().map((s, i) => (
            <div key={s.k} className="k2-col" style={{ '--i': i }}>
              <div className="k2-ico"><Ico k={s.k} />{i < 2 && <span className="k2-arrow" aria-hidden="true" />}</div>
              <span className="k2-when">{s.when} · {s.m}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* K3 · the story in one sentence: the steps written as a large sentence with inline icons, details in small print below */
function K3() {
  const [ref, inV] = useIn(.25);
  const S = steps();
  return (
    <section id="ws-how" className={'hx-sheet hwv hk3' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <h2 className="k3-story">
          <span className="k3-part" style={{ '--i': 0 }}>{tx('We call you', 'We bellen je')} <span className="k3-chip"><Ico k="call" /></span> {tx('beforehand,', 'vooraf,')}</span>{' '}
          <span className="k3-part" style={{ '--i': 1 }}>{tx('run the workshop', 'geven de workshop')} <span className="k3-chip"><Ico k="room" /></span> {tx('with your team,', 'met je team,')}</span>{' '}
          <span className="k3-part k3-em" style={{ '--i': 2 }}>{tx('and you take it all home', 'en jij neemt alles mee')} <span className="k3-chip"><Ico k="home" /></span> {tx('the same day.', 'dezelfde dag.')}</span>
        </h2>
        <ol className="k3-notes">
          {S.map((s) => (
            <li key={s.k}>
              <h3>{s.t} <span>· {s.m}</span></h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WsHowVariant({ v }) {
  const V = [K1, K2, K3][v - 1];
  return <><V /><style dangerouslySetInnerHTML={{ __html: HWV_CSS }} /></>;
}

const HWV_CSS = `
/* shared: brand coral sheet (as the home's coral section) */
.hx-root .hx-sheet.hwv { background: linear-gradient(120deg, var(--intigris-coral) 0%, #f2582f 40%, var(--intigris-coral-700, #d9481f) 85%, #b23a14 100%); color: #fcf7eb; box-shadow: 0 -30px 60px -30px rgba(80,20,0,.45); }
.hwv .hx-eyebrow { color: var(--intigris-dark-brown, #402301); } .hwv .hx-eyebrow i { background: var(--intigris-dark-brown, #402301); }
.hwv .hx-h2 { color: #fcf7eb; } .hwv .hx-h2 em { color: var(--intigris-dark-brown, #402301); }
.hwv ::selection { background: var(--intigris-dark-brown, #402301); color: #fcf7eb; }
.hk-ico { fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }

/* K1 · printed programme */
.k1-rows { list-style: none; margin: clamp(44px, 5vw, 72px) 0 0; padding: 0; border-top: 1.5px solid rgba(252,247,235,.55); }
.k1-rows li { display: grid; grid-template-columns: minmax(0, 1.15fr) minmax(0, 1fr) minmax(0, 1.25fr); gap: 20px clamp(24px, 4vw, 64px); align-items: baseline; padding: clamp(26px, 3vw, 40px) 0; border-bottom: 1px solid rgba(252,247,235,.4); }
.k1-when { font-size: clamp(40px, 5.2vw, 76px); font-weight: 500; line-height: 1; letter-spacing: -.04em; color: var(--intigris-dark-brown, #402301); clip-path: inset(0 100% 0 0); transition: clip-path 1s cubic-bezier(.16,1,.3,1) calc(.15s + var(--i) * .22s); }
.hk1.in .k1-when { clip-path: inset(0 0 0 0); }
.k1-what h3 { margin: 0; font-size: clamp(22px, 1.9vw, 28px); font-weight: 500; letter-spacing: -.025em; color: #fcf7eb; }
.k1-m { display: block; margin-top: 6px; font-size: 15px; color: rgba(252,247,235,.85); }
.k1-rows p { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(252,247,235,.94); max-width: 46ch; }
@media (max-width: 899px) { .k1-rows li { grid-template-columns: 1fr; gap: 8px; } .k1-rows p { margin-top: 6px; } }

/* K2 · one sheet */
.k2-sheet { margin-top: clamp(44px, 5vw, 72px); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); background: #fcf7eb; color: var(--hx-ink); border-radius: 22px; box-shadow: 0 40px 80px -40px rgba(80,20,0,.7); transform: translateY(26px); opacity: 0; transition: transform .9s cubic-bezier(.16,1,.3,1), opacity .6s ease; }
.hk2.in .k2-sheet { transform: none; opacity: 1; }
.k2-col { position: relative; display: flex; flex-direction: column; gap: 10px; padding: clamp(30px, 3vw, 44px); }
.k2-col + .k2-col { border-left: 1px solid rgba(42,23,8,.1); }
.k2-ico { position: relative; display: flex; align-items: center; height: 56px; margin-bottom: 10px; color: var(--intigris-coral); }
.k2-ico .hk-ico { width: 52px; height: 52px; }
.k2-arrow { position: absolute; left: 72px; right: calc(-1 * clamp(30px, 3vw, 44px) + 12px); top: 50%; height: 0; border-top: 2px dotted rgba(42,23,8,.28); }
.k2-arrow::after { content: ''; position: absolute; right: 0; top: -6px; width: 9px; height: 9px; border-top: 2px solid rgba(42,23,8,.35); border-right: 2px solid rgba(42,23,8,.35); transform: rotate(45deg); }
.k2-when { font-size: 14px; font-weight: 500; color: #c2401a; }
.k2-col h3 { margin: 0; font-size: clamp(24px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; }
.k2-col p { margin: 0; font-size: 15.5px; line-height: 1.6; color: var(--hx-muted); }
@media (max-width: 899px) { .k2-sheet { grid-template-columns: 1fr; } .k2-col + .k2-col { border-left: 0; border-top: 1px solid rgba(42,23,8,.1); } .k2-arrow { display: none; } }

/* K3 · the story in one sentence */
.k3-story { margin: 0; max-width: 22ch; font-size: clamp(38px, 5vw, 76px); font-weight: 500; line-height: 1.08; letter-spacing: -.04em; color: #fcf7eb; text-wrap: balance; }
.k3-part { opacity: .28; transition: opacity .8s ease calc(.2s + var(--i) * .45s); }
.hk3.in .k3-part { opacity: 1; }
.k3-em { color: var(--intigris-dark-brown, #402301); }
.k3-chip { display: inline-grid; place-items: center; width: 1.1em; height: .86em; margin: 0 .04em; vertical-align: -.08em; border-radius: .43em; background: #fcf7eb; color: var(--intigris-coral); }
.k3-chip .hk-ico { width: .6em; height: .6em; stroke-width: 2.6; }
.k3-notes { list-style: none; margin: clamp(48px, 6vw, 84px) 0 0; padding: 26px 0 0; border-top: 1px solid rgba(252,247,235,.45); display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 4vw, 56px); }
.k3-notes h3 { margin: 0 0 8px; font-size: 18px; font-weight: 500; letter-spacing: -.01em; color: #fcf7eb; }
.k3-notes h3 span { font-weight: 400; color: rgba(252,247,235,.8); }
.k3-notes p { margin: 0; font-size: 15px; line-height: 1.6; color: rgba(252,247,235,.92); }
@media (max-width: 899px) { .k3-notes { grid-template-columns: 1fr; gap: 22px; } }
@media (prefers-reduced-motion: reduce) { .k1-when, .k2-sheet, .k3-part { transition: none !important; clip-path: none !important; opacity: 1 !important; transform: none !important; } }
`;
