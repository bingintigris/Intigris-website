/* TEMP (Bing 2026-12-08): orange redesigns of 'How it works', shown with /ai-workshops?hw=1..5.
   Round 3: five different structures (switcher, time ruler, fold-out rows, split, pinned notes). Same content as HOW. */
import React, { useEffect, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { Head, useIn, Arrow, reduced } from '../home/HomeAI.jsx';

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

/* M1 · switcher: three big tabs, one large panel; auto-advances until someone clicks */
function M1() {
  const [ref, inV] = useIn(.3);
  const S = steps();
  const [cur, setCur] = useState(0);
  const [hold, setHold] = useState(false);
  useEffect(() => {
    if (!inV || hold || reduced()) return undefined;
    const t = setTimeout(() => setCur((c) => (c + 1) % 3), 4200);
    return () => clearTimeout(t);
  }, [inV, hold, cur]);
  const s = S[cur];
  return (
    <section id="ws-how" className={'hx-sheet hwv hm1' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <div className="m1-tabs" role="tablist">
          {S.map((x, i) => (
            <button key={x.k} type="button" role="tab" aria-selected={i === cur} className={i === cur ? 'on' : ''} onClick={() => { setHold(true); setCur(i); }}>
              <span>{x.when}</span><i aria-hidden="true"><b key={cur + '-' + hold} className={i === cur && !hold ? 'run' : ''} /></i>
            </button>
          ))}
        </div>
        <div className="m1-panel" role="tabpanel" key={s.k}>
          <div className="m1-ico"><Ico k={s.k} /></div>
          <div>
            <h3>{s.t}</h3>
            <span className="m1-m">{s.m}</span>
            <p>{s.d}</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* M2 · time ruler: a ruler across the width with real proportions, the steps hanging from it */
function M2() {
  const [ref, inV] = useIn(.3);
  const S = steps();
  const at = [1, 51, 79];
  const ticks = [tx('1 week before', '1 week vooraf'), tx('workshop day', 'workshopdag'), tx('same evening', 'dezelfde avond')];
  return (
    <section id="ws-how" className={'hx-sheet hwv hm2' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <div className="m2-ruler" aria-hidden="true">
          <div className="m2-line"><i /></div>
          {Array.from({ length: 41 }).map((_, i) => <span key={i} className={'m2-tick' + (i % 5 === 0 ? ' big' : '')} style={{ left: (i * 2.5) + '%' }} />)}
          {at.map((x, i) => <span key={i} className={"m2-pin p" + i} style={{ left: x + '%', '--i': i }}><b>{ticks[i]}</b></span>)}
        </div>
        <ol className="m2-steps">
          {S.map((s, i) => (
            <li key={s.k} style={{ '--i': i }}>
              <h3>{s.t}</h3>
              <span className="m2-m">{s.when} · {s.m}</span>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* M3 · fold-out rows: three big rows, click to open, the first starts open */
function M3() {
  const [ref, inV] = useIn(.3);
  const [open, setOpen] = useState(0);
  return (
    <section id="ws-how" className={'hx-sheet hwv hm3' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide m3-grid">
        {head}
        <div className="m3-rows">
          {steps().map((s, i) => (
            <div key={s.k} className={'m3-row' + (open === i ? ' open' : '')}>
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span className="m3-ico"><Ico k={s.k} /></span>
                <span className="m3-t">{s.t}<em>{s.when} · {s.m}</em></span>
                <span className="m3-pm" aria-hidden="true" />
              </button>
              <div className="m3-body"><div><p>{s.d}</p></div></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* M4 · split: heading + call button stay on the left, the steps scroll by on the right */
function M4({ onCta }) {
  const [ref, inV] = useIn(.2);
  return (
    <section id="ws-how" className={'hx-sheet hwv hm4' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide m4-grid">
        <div className="m4-side">
          {head}
          <p className="m4-lede">{tx('From the first call to the record in your files: this is what working with us looks like.', 'Van de eerste call tot het dossier in je administratie: zo ziet werken met ons eruit.')}</p>
          <button type="button" className="hx-btn m4-btn" onClick={onCta}>{tx('Plan a call', 'Plan een kennismaking')} <Arrow /></button>
        </div>
        <ol className="m4-steps">
          {steps().map((s, i) => (
            <li key={s.k} style={{ '--i': i }}>
              <span className="m4-ico"><Ico k={s.k} /></span>
              <div>
                <span className="m4-m">{s.when} · {s.m}</span>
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

/* M5 · pinned notes: three cream notes pinned slightly crooked on the orange, like a pinboard */
function M5() {
  const [ref, inV] = useIn(.25);
  return (
    <section id="ws-how" className={'hx-sheet hwv hm5' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        {head}
        <ol className="m5-board">
          {steps().map((s, i) => (
            <li key={s.k} className="m5-note" style={{ '--i': i, '--r': ['-2.2deg', '1.6deg', '-1deg'][i] }}>
              <span className="m5-pin" aria-hidden="true" />
              <div className="m5-top"><span className="m5-ico"><Ico k={s.k} /></span><span className="m5-m">{s.when}<br />{s.m}</span></div>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WsHowVariant({ v, onCta }) {
  const V = [M1, M2, M3, M4, M5][v - 1];
  return <><V onCta={onCta} /><style dangerouslySetInnerHTML={{ __html: HWV_CSS }} /></>;
}

const HWV_CSS = `
/* shared: brand coral sheet */
.hx-root .hx-sheet.hwv { background: linear-gradient(120deg, var(--intigris-coral) 0%, #f2582f 40%, var(--intigris-coral-700, #d9481f) 85%, #b23a14 100%); color: #fcf7eb; box-shadow: 0 -30px 60px -30px rgba(80,20,0,.45); }
.hwv .hx-eyebrow { color: var(--intigris-dark-brown, #402301); } .hwv .hx-eyebrow i { background: var(--intigris-dark-brown, #402301); }
.hwv .hx-h2 { color: #fcf7eb; } .hwv .hx-h2 em { color: var(--intigris-dark-brown, #402301); }
.hwv ::selection { background: var(--intigris-dark-brown, #402301); color: #fcf7eb; }
.hk-ico { fill: none; stroke: currentColor; stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round; }
.hwv button:focus-visible { outline: 2px solid #fcf7eb; outline-offset: 4px; }

/* M1 · switcher */
.m1-tabs { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; margin-top: clamp(40px, 5vw, 64px); }
.m1-tabs button { display: flex; flex-direction: column; gap: 14px; padding: 0 0 4px; border: 0; background: none; color: rgba(252,247,235,.6); font: inherit; font-size: clamp(24px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.03em; text-align: left; cursor: pointer; transition: color .4s ease; }
.m1-tabs button:hover { color: #fcf7eb; } .m1-tabs button.on { color: var(--intigris-dark-brown, #402301); }
.m1-tabs i { position: relative; display: block; height: 3px; border-radius: 3px; background: rgba(252,247,235,.3); overflow: hidden; }
.m1-tabs button.on i { background: rgba(64,35,1,.25); }
.m1-tabs b { position: absolute; inset: 0; background: var(--intigris-dark-brown, #402301); transform: scaleX(0); transform-origin: left; }
.m1-tabs button.on b { transform: scaleX(1); } .m1-tabs b.run { animation: m1Run 4.2s linear forwards; }
@keyframes m1Run { from { transform: scaleX(0); } to { transform: scaleX(1); } }
.m1-panel { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); align-items: center; margin-top: 28px; padding: clamp(32px, 4vw, 56px); border-radius: 26px; background: #fcf7eb; color: var(--hx-ink); box-shadow: 0 40px 80px -40px rgba(80,20,0,.7); animation: m1In .6s cubic-bezier(.16,1,.3,1); }
@keyframes m1In { from { opacity: .4; transform: translateY(10px); } to { opacity: 1; transform: none; } }
.m1-ico { display: grid; place-items: center; width: clamp(110px, 12vw, 170px); aspect-ratio: 1; border-radius: 50%; background: rgba(255,95,54,.1); color: var(--intigris-coral); }
.m1-ico .hk-ico { width: 52%; height: 52%; stroke-width: 1.8; }
.m1-panel h3 { margin: 0; font-size: clamp(30px, 3.2vw, 48px); font-weight: 500; letter-spacing: -.035em; }
.m1-m { display: block; margin-top: 8px; font-size: 15px; font-weight: 500; color: #c2401a; }
.m1-panel p { margin: 16px 0 0; max-width: 56ch; font-size: 17px; line-height: 1.6; color: var(--hx-muted); }
@media (max-width: 760px) { .m1-tabs button { font-size: 18px; } .m1-panel { grid-template-columns: 1fr; } .m1-ico { width: 88px; } }

/* M2 · time ruler */
.m2-ruler { position: relative; height: 92px; margin-top: clamp(48px, 6vw, 80px); }
.m2-line { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; background: rgba(252,247,235,.35); }
.m2-line i { position: absolute; inset: 0; background: #fcf7eb; transform: scaleX(0); transform-origin: left; transition: transform 2s cubic-bezier(.45,0,.55,1) .2s; }
.hm2.in .m2-line i { transform: scaleX(1); }
.m2-tick { position: absolute; bottom: 2px; width: 1px; height: 8px; background: rgba(252,247,235,.45); }
.m2-tick.big { height: 16px; background: rgba(252,247,235,.7); }
.m2-pin { position: absolute; bottom: 0; width: 0; }
.m2-pin::before { content: ''; position: absolute; left: -9px; bottom: -8px; width: 18px; height: 18px; border-radius: 50%; background: var(--intigris-dark-brown, #402301); box-shadow: 0 0 0 5px rgba(252,247,235,.9); transform: scale(0); transition: transform .5s cubic-bezier(.34,1.56,.64,1) calc(.5s + var(--i) * .6s); }
.hm2.in .m2-pin::before { transform: scale(1); }
.m2-pin b { position: absolute; bottom: 30px; left: 0; transform: translateX(-50%); white-space: nowrap; font-size: 14px; font-weight: 500; color: var(--intigris-dark-brown, #402301); }
.m2-pin.p0 b { transform: none; left: -9px; }
.m2-steps { list-style: none; margin: 40px 0 0; padding: 0; display: grid; grid-template-columns: 50fr 28fr 22fr; gap: 0; }
.m2-steps li { padding-right: clamp(20px, 3vw, 44px); }
.m2-steps h3 { margin: 0; font-size: clamp(24px, 2.2vw, 32px); font-weight: 500; letter-spacing: -.03em; }
.m2-m { display: block; margin-top: 6px; font-size: 14.5px; font-weight: 500; color: var(--intigris-dark-brown, #402301); }
.m2-steps p { margin: 12px 0 0; max-width: 40ch; font-size: 15.5px; line-height: 1.6; color: rgba(252,247,235,.95); }
@media (max-width: 899px) { .m2-ruler { display: none; } .m2-steps { grid-template-columns: 1fr; gap: 30px; } .m2-steps li { padding-left: 20px; border-left: 2px solid rgba(252,247,235,.5); } }

/* M3 · fold-out rows */
.m3-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(32px, 5vw, 80px); align-items: start; }
.m3-rows { border-top: 1.5px solid rgba(252,247,235,.55); }
.m3-row { border-bottom: 1px solid rgba(252,247,235,.4); }
.m3-row button { display: grid; grid-template-columns: auto minmax(0, 1fr) auto; align-items: center; gap: 20px; width: 100%; padding: 26px 0; border: 0; background: none; color: #fcf7eb; font: inherit; text-align: left; cursor: pointer; }
.m3-ico { display: grid; place-items: center; width: 54px; height: 54px; border-radius: 50%; background: #fcf7eb; color: var(--intigris-coral); transition: background .3s ease, color .3s ease; }
.m3-ico .hk-ico { width: 28px; height: 28px; }
.m3-row.open .m3-ico { background: var(--intigris-dark-brown, #402301); color: #fcf7eb; }
.m3-t { font-size: clamp(24px, 2.4vw, 34px); font-weight: 500; letter-spacing: -.03em; }
.m3-t em { display: block; margin-top: 4px; font-style: normal; font-size: 14.5px; letter-spacing: 0; color: var(--intigris-dark-brown, #402301); }
.m3-pm { position: relative; width: 22px; height: 22px; }
.m3-pm::before, .m3-pm::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 2px; margin-top: -1px; border-radius: 2px; background: #fcf7eb; transition: transform .35s ease; }
.m3-pm::after { transform: rotate(90deg); } .m3-row.open .m3-pm::after { transform: rotate(0); }
.m3-body { display: grid; grid-template-rows: 0fr; transition: grid-template-rows .5s cubic-bezier(.16,1,.3,1); }
.m3-row.open .m3-body { grid-template-rows: 1fr; }
.m3-body > div { overflow: hidden; }
.m3-body p { margin: 0 0 28px 74px; max-width: 52ch; font-size: 16.5px; line-height: 1.6; color: rgba(252,247,235,.95); }
@media (max-width: 899px) { .m3-grid { grid-template-columns: 1fr; } .m3-body p { margin-left: 0; } }

/* M4 · split */
.m4-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(36px, 6vw, 110px); align-items: start; }
.m4-side { position: sticky; top: 120px; }
.m4-lede { margin: 22px 0 0; max-width: 42ch; font-size: 18px; line-height: 1.55; color: rgba(252,247,235,.95); }
.m4-btn { margin-top: 30px; background: #fcf7eb; color: var(--hx-ink); }
.m4-btn:hover { background: var(--intigris-dark-brown, #402301); color: #fcf7eb; }
.m4-steps { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; }
.m4-steps li { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 22px; padding: 34px 0; border-top: 1px solid rgba(252,247,235,.4); opacity: .35; transform: translateY(14px); transition: opacity .7s ease calc(.15s + var(--i) * .25s), transform .8s cubic-bezier(.16,1,.3,1) calc(.15s + var(--i) * .25s); }
.m4-steps li:last-child { border-bottom: 1px solid rgba(252,247,235,.4); }
.hm4.in .m4-steps li { opacity: 1; transform: none; }
.m4-ico { display: grid; place-items: center; width: 60px; height: 60px; border-radius: 18px; background: #fcf7eb; color: var(--intigris-coral); box-shadow: 0 14px 30px -14px rgba(80,20,0,.6); }
.m4-ico .hk-ico { width: 32px; height: 32px; }
.m4-m { font-size: 14.5px; font-weight: 500; color: var(--intigris-dark-brown, #402301); }
.m4-steps h3 { margin: 4px 0 0; font-size: clamp(26px, 2.4vw, 34px); font-weight: 500; letter-spacing: -.03em; }
.m4-steps p { margin: 10px 0 0; font-size: 16px; line-height: 1.6; color: rgba(252,247,235,.95); }
@media (max-width: 899px) { .m4-grid { grid-template-columns: 1fr; } .m4-side { position: static; } }

/* M5 · pinned notes */
.m5-board { list-style: none; margin: clamp(52px, 6vw, 84px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 3vw, 44px); align-items: start; }
.m5-note { position: relative; padding: 34px 28px 30px; background: #fcf7eb; color: var(--hx-ink); border-radius: 4px; box-shadow: 0 2px 2px rgba(80,20,0,.12), 0 26px 40px -22px rgba(80,20,0,.65); transform: rotate(var(--r)) translateY(24px); opacity: 0; transition: transform .8s cubic-bezier(.16,1,.3,1) calc(.15s + var(--i) * .2s), opacity .5s ease calc(.15s + var(--i) * .2s); }
.m5-note:nth-child(2) { margin-top: 34px; } .m5-note:nth-child(3) { margin-top: 10px; }
.hm5.in .m5-note { transform: rotate(var(--r)); opacity: 1; }
.m5-note:hover { transform: rotate(0deg) translateY(-4px); transition-delay: 0s; }
.m5-pin { position: absolute; top: -9px; left: 50%; width: 18px; height: 18px; margin-left: -9px; border-radius: 50%; background: radial-gradient(circle at 35% 35%, #7a4a1c, var(--intigris-dark-brown, #402301) 70%); box-shadow: 0 3px 5px rgba(0,0,0,.35); }
.m5-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 22px; }
.m5-ico { color: var(--intigris-coral); } .m5-ico .hk-ico { width: 46px; height: 46px; }
.m5-m { font-size: 13.5px; font-weight: 500; line-height: 1.35; text-align: right; color: #c2401a; }
.m5-note h3 { margin: 0; font-size: clamp(24px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; }
.m5-note p { margin: 10px 0 0; font-size: 15.5px; line-height: 1.6; color: var(--hx-muted); }
@media (max-width: 899px) { .m5-board { grid-template-columns: 1fr; gap: 30px; } .m5-note:nth-child(n) { margin-top: 0; } }
@media (prefers-reduced-motion: reduce) { .m1-panel, .m1-tabs b.run { animation: none !important; } .m2-line i, .m2-pin::before, .m4-steps li, .m5-note { transition: none !important; } }
`;
