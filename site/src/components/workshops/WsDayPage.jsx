/* TEMP variant V3 · OVERDRIVE 'scroll = workshop day' (Impeccable 'overdrive', direction A picked by Bing 2026-12-08),
   shown with /ai-workshops?wv=3. The page plays one workshop day: a clock pill runs 09:00 → 12:45 with the scroll and
   names the session you are in; the prompt lab pins while scrolling snaps in role, goal and format (clicks still win).
   Progressive: no pin on phones or with reduced motion (the lab then plays its own demo). */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import { useGsap, useIn, spot, Arrow, reduced, scrollToId, NeuralCanvas, HxStyles, AiFaq, SvList, AgentGlyph } from '../home/HomeAI.jsx';
import { PKGS, HOW, WS_FAQ, HERO, LIT, useLab, Clock, People } from './AIWorkshopsPage.jsx';

const START = 9 * 60, END = 12 * 60 + 45; /* the day: 09:00 → 12:45 */
const hhmm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
const SESSIONS = () => [
  { id: 'wd-hero', t: tx('Welcome', 'Welkom'), a: 540, b: 570 },
  { id: 'wd-lab', t: tx('Prompting essentials', 'Prompting essentials'), a: 570, b: 615 },
  { id: 'wd-pk', t: tx('Pick your workshop', 'Kies je workshop'), a: 615, b: 660 },
  { id: 'wd-how', t: tx('How it works', 'Zo werkt het'), a: 660, b: 690 },
  { id: 'wd-lit', t: tx('AI Act Art. 4', 'AI Act art. 4'), a: 690, b: 735 },
  { id: 'ws-faq', t: tx('Questions', 'Vragen'), a: 735, b: 765 },
];

/* the day clock: scroll position → time of day + the session in view */
function useDayClock() {
  const [st, setSt] = useState({ min: START, s: 0, p: 0, done: false, show: false });
  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      /* each section owns a slot of the day (the times in its gutter); the clock runs through the slot as the section passes mid-screen */
      const ses = SESSIONS();
      const y = window.scrollY, vh = window.innerHeight;
      let s = 0; ses.forEach((x, i) => { const el = document.getElementById(x.id); if (el && el.getBoundingClientRect().top < vh * .5) s = i; });
      const el = document.getElementById(ses[s].id); if (!el) return;
      const r = el.getBoundingClientRect();
      const f = Math.max(0, Math.min(1, (vh * .5 - r.top) / Math.max(1, r.height)));
      const atEnd = y + vh >= document.documentElement.scrollHeight - 4;
      const min = atEnd ? END : Math.min(END, ses[s].a + f * (ses[s].b - ses[s].a));
      setSt({ min, s, p: (min - START) / (END - START), done: atEnd || min >= END, show: y > vh * .35 });
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(read); };
    read(); window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on);
    return () => { window.removeEventListener('scroll', on); window.removeEventListener('resize', on); cancelAnimationFrame(raf); };
  }, []);
  return st;
}

function DayPill({ c }) {
  const ses = SESSIONS();
  return (
    <div className={'wd-pill' + (c.show ? ' show' : '') + (c.done ? ' done' : '')} aria-hidden="true">
      <span className="wd-pill-dot" />
      <b className="wd-pill-time">{c.done ? '12:45' : hhmm(c.min)}</b>
      <span className="wd-pill-s">{c.done ? tx('Day complete · AI literacy record ✓', 'Dag compleet · AI-geletterdheidsdossier ✓') : ses[c.s].t}</span>
      <span className="wd-pill-bar"><i style={{ transform: `scaleX(${c.p})` }} /></span>
    </div>
  );
}

const Gutter = ({ id }) => { const x = SESSIONS().find((q) => q.id === id); return <div className="wd-gutter hx-mono" aria-hidden="true"><b>{hhmm(x.a)}</b><span>{hhmm(x.b)}</span></div>; };

function Hero({ onCta, c }) {
  const H = HERO();
  const toPk = (e) => { e.preventDefault(); scrollToId('wd-pk'); };
  return (
    <section id="wd-hero" className="hx-hero hx-hero--page wd-hero" data-look="c">
      <NeuralCanvas />
      <div className="container-wide wd-hero-in">
        <div>
          <h1 className="wd-h1">{H.a}<br /><em>{H.b}</em></h1>
          <p className="wd-lede">{H.lede}</p>
          <div className="wd-ctas">
            <a className="hx-btn hx-btn--glow" href="#wd-pk" onClick={toPk}>{H.find} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{H.call}</button>
          </div>
        </div>
        <div className="wd-clock" aria-hidden="true">
          <span className="wd-clock-lbl">{tx('Your workshop day', 'Jouw workshopdag')}</span>
          <b>{hhmm(c.min)}</b>
          <span className="wd-clock-hint">{tx('Scroll to start the day', 'Scroll om de dag te starten')} ↓</span>
          <div className="wd-clock-facts">{H.facts.map((f) => <span key={f}>{f}</span>)}</div>
        </div>
      </div>
      <HxStyles />
    </section>
  );
}

function Lab() {
  const ref = useRef(null);
  const [pinned, setPinned] = useState(false);
  const [ioRef, inV] = useIn(.3);
  const { L, on, flip, count, score, manual, setCount } = useLab(inV, !pinned);
  const manualRef = useRef(false); manualRef.current = manual;
  const lastRef = useRef(-1);
  useGsap(ref, ({ gsap, ScrollTrigger }) => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1000px)', () => {
      setPinned(true);
      const st = ScrollTrigger.create({
        trigger: ref.current, start: 'top top', end: '+=160%', pin: true, pinSpacing: true,
        onUpdate: (self) => {
          if (manualRef.current) return;
          const p = self.progress, n = p > .72 ? 3 : p > .46 ? 2 : p > .2 ? 1 : 0;
          if (n !== lastRef.current) { lastRef.current = n; setCount(n); }
        },
      });
      return () => { st.kill(); setPinned(false); };
    });
  });
  return (
    <section id="wd-lab" className="wd-sec wd-lab" ref={ref}>
      <div className="container-wide wd-row" ref={ioRef}>
        <Gutter id="wd-lab" />
        <div className="wd-main">
          <h2 className="hx-h2 hx-split wd-h2">{tx('Better prompts,', 'Betere prompts,')} <em>{tx('better work.', 'beter werk.')}</em></h2>
          <p className="wd-sub">{tx('Prompting essentials, one of the topics of the Basic workshop. Give AI a role, a goal and a format, and watch the answer change. Try it: click the ingredients.',
            'Prompting essentials, een van de onderwerpen van de Basis-workshop. Geef AI een rol, een doel en een vorm, en zie het antwoord veranderen. Probeer het: klik op de ingrediënten.')}</p>
          <div className="wd-lab-grid">
            <div className="wd-prompt-box">
              <p className="wd-prompt">
                {on.role && <mark className="wd-tok wd-tok--role">{L.chips[0].t}</mark>}{on.role && ' '}
                <span>{L.base}</span>
                {L.chips.slice(1).map((c) => on[c.k] && <React.Fragment key={c.k}>{' '}<mark className={'wd-tok wd-tok--' + c.k}>{c.t}</mark></React.Fragment>)}
              </p>
              <div className="wd-steps3">
                {L.chips.map((c, i) => (
                  <button key={c.k} type="button" className={'wd-chip wd-chip--' + c.k + (on[c.k] ? ' on' : '')} aria-pressed={on[c.k]} onClick={() => flip(c.k)}>
                    <span className="hx-mono">{String(i + 1).padStart(2, '0')}</span>{c.l}
                  </button>
                ))}
              </div>
            </div>
            <div className="wd-ans" aria-live="polite">
              <div className="wd-ans-top"><span className="wd-ai"><AgentGlyph /></span><span className="wd-verdict">{L.verdict[count]}</span><b key={score}>{score}<small>/10</small></b></div>
              <div className="wd-gauge"><i style={{ transform: `scaleX(${score / 10})` }} /></div>
              <p className={on.role ? 'hit' : ''}>{L.out.open[on.role ? 1 : 0]}</p>
              <p className={on.goal ? 'hit' : ''}>{L.out.body[on.goal ? 1 : 0]}</p>
              <p className={on.format ? 'hit' : ''}>{L.out.close[on.format ? 1 : 0]}</p>
            </div>
          </div>
          {pinned && !manual && <p className="wd-scrollhint hx-mono" aria-hidden="true">{tx('Keep scrolling: the prompt builds itself', 'Blijf scrollen: de prompt bouwt zichzelf op')}</p>}
        </div>
      </div>
    </section>
  );
}

function Packages({ onCta }) {
  const [ref, inV] = useIn(.15);
  return (
    <section id="wd-pk" className={'wd-sec wd-pk' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide wd-row">
        <Gutter id="wd-pk" />
        <div className="wd-main">
          <h2 className="hx-h2 hx-split wd-h2">{tx('From the basics', 'Van de basis')} <em>{tx('to a full programme.', 'tot een heel traject.')}</em></h2>
          <p className="wd-sub">{tx('Three packages that build on each other. Max. 12 participants per group, can be extended to 20.', 'Drie pakketten die op elkaar voortbouwen. Max. 12 deelnemers per groep, uit te breiden tot 20.')}</p>
          <div className="wd-pk-grid">
            {PKGS().map((p, i) => (
              <article key={p.k} className={'wd-card wd-card--' + p.tone + ' hx-spot'} style={{ '--i': i }} onPointerMove={spot}>
                <div className="wd-card-top"><span className="wd-dur">{p.facts[0]}</span>{p.badge && <span className="wd-badge">{p.badge}</span>}</div>
                <span className="wd-tag">{p.tag}</span>
                <h3>{p.t}</h3>
                <span className="wd-grp"><People />{p.facts[1]}</span>
                <SvList li={p.li} />
                <button type="button" className="wd-bar" onClick={onCta}><span>{p.b}</span><i><Arrow /></i></button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function How() {
  const [ref, inV] = useIn(.3);
  return (
    <section id="wd-how" className={'wd-sec wd-how' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide wd-row">
        <Gutter id="wd-how" />
        <div className="wd-main">
          <h2 className="hx-h2 hx-split wd-h2">{tx('Three steps,', 'Drie stappen,')} <em>{tx('no surprises.', 'geen verrassingen.')}</em></h2>
          <ol className="wd-tl">
            {HOW().map((s, i) => (
              <li key={s.n} style={{ '--i': i }}>
                <span className="wd-tl-dot" aria-hidden="true" />
                <span className="wd-tl-m hx-mono">{s.m}</span>
                <h3>{s.t}</h3><p>{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Literacy() {
  const [ref, inV] = useIn(.3);
  const T = LIT();
  return (
    <section id="wd-lit" className={'wd-sec wd-lit' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide wd-row">
        <Gutter id="wd-lit" />
        <div className="wd-main wd-lit-grid">
          <div>
            <h2 className="hx-h2 hx-split wd-h2">{T.a} <em>{T.b}</em></h2>
            <p className="wd-sub">{T.p1}</p><p className="wd-sub">{T.p2}</p>
            <p className="wd-fine">{T.fine}</p>
          </div>
          <div className="wd-doc">
            <div className="wd-doc-top"><span className="wd-file" aria-hidden="true">PDF</span><div><b>{T.doc}</b><span>{T.docSub}</span></div></div>
            <ul>{T.rows.map((r, i) => <li key={r} style={{ '--i': i }}><i aria-hidden="true">✓</i>{r}</li>)}</ul>
            <div className="wd-stamp hx-mono" aria-hidden="true">{T.stamp}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WsDayPage({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  const c = useDayClock();
  return (
    <>
      <Hero onCta={onCta} c={c} />
      <div className="hx-root wd-root" ref={ref}>
        <Lab />
        <Packages onCta={onCta} />
        <How />
        <Literacy />
        <AiFaq onCta={onCta} id="ws-faq" items={WS_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <DayPill c={c} />
        <style dangerouslySetInnerHTML={{ __html: WD_CSS }} />
      </div>
    </>
  );
}

const WD_CSS = `
/* V3 · overdrive: the workshop day */
.wd-hero-in { position: relative; z-index: 2; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(300px, .75fr); gap: clamp(32px, 5vw, 80px); align-items: end; padding-top: clamp(140px, 19vh, 190px); }
.wd-h1 { margin: 0; font-size: clamp(46px, 6.4vw, 96px); font-weight: 500; letter-spacing: -.04em; line-height: .98; color: #fcf7eb; }
.wd-h1 em { font-style: normal; color: var(--intigris-dark-brown, #402301); }
.wd-lede { margin: 26px 0 0; max-width: 54ch; font-size: 18px; line-height: 1.55; color: #fff; }
.wd-ctas { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.wd-clock { display: flex; flex-direction: column; gap: 10px; padding: 26px 28px; border-radius: 28px; background: rgba(64,35,1,.3); box-shadow: inset 0 0 0 1px rgba(252,247,235,.28), 0 30px 60px -30px rgba(64,35,1,.6); color: #fcf7eb; }
.wd-clock-lbl { font-size: 13px; letter-spacing: .02em; opacity: .85; }
.wd-clock b { font-size: clamp(72px, 8vw, 120px); font-weight: 500; letter-spacing: -.05em; line-height: .9; font-variant-numeric: tabular-nums; }
.wd-clock-hint { font-size: 14px; opacity: .85; }
.wd-clock-facts { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
.wd-clock-facts span { padding: 6px 11px; border-radius: 999px; font-size: 12.5px; background: rgba(252,247,235,.14); }
@media (max-width: 999px) { .wd-hero-in { grid-template-columns: 1fr; } }

.wd-sec { position: relative; padding: clamp(96px, 10vw, 150px) 0; background: var(--hx-night); color: #fcf7eb; }
.wd-root > .wd-sec + .wd-sec { box-shadow: inset 0 1px 0 rgba(252,247,235,.08); }
.wd-row { display: grid; grid-template-columns: 120px minmax(0, 1fr); gap: clamp(20px, 3vw, 48px); }
.wd-gutter { position: sticky; top: 120px; align-self: start; display: flex; flex-direction: column; gap: 6px; padding-top: 10px; }
.wd-gutter b { font-size: 22px; font-weight: 500; color: var(--hx-coral); letter-spacing: 0; }
.wd-gutter span { font-size: 13px; color: rgba(252,247,235,.5); }
.wd-gutter span::before { content: '→ '; }
.wd-h2 { font-size: clamp(38px, 4.8vw, 72px) !important; color: #fcf7eb !important; max-width: 16ch; }
.wd-h2 em { font-style: normal; color: var(--hx-coral); }
.wd-sub { margin: 20px 0 0; max-width: 62ch; font-size: 17px; line-height: 1.6; color: rgba(252,247,235,.74); }
@media (max-width: 899px) { .wd-row { grid-template-columns: 1fr; } .wd-gutter { position: static; flex-direction: row; gap: 10px; align-items: baseline; } }

.wd-lab { min-height: 100vh; display: flex; align-items: center; padding: clamp(110px, 12vh, 140px) 0 60px; }
.wd-lab > .container-wide { width: 100%; }
.wd-lab .wd-h2 { font-size: clamp(36px, 4vw, 60px) !important; }
.wd-lab-grid { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr); gap: 20px; margin-top: 34px; }
.wd-prompt-box { display: flex; flex-direction: column; gap: 26px; padding: 30px; border-radius: 26px; background: rgba(252,247,235,.05); box-shadow: inset 0 0 0 1px rgba(252,247,235,.12); }
.wd-prompt { margin: 0; font-size: clamp(22px, 2.1vw, 30px); line-height: 1.3; letter-spacing: -.02em; min-height: 5.2em; }
.wd-tok { border-radius: 8px; padding: 0 6px; -webkit-box-decoration-break: clone; box-decoration-break: clone; animation: wdIn .7s cubic-bezier(.16,1,.3,1); }
.wd-tok--role { background: var(--hx-coral); color: #1d0e05; } .wd-tok--goal { background: #9ab8e2; color: #10203a; } .wd-tok--format { background: #fcf7eb; color: var(--hx-ink); }
@keyframes wdIn { from { clip-path: inset(0 100% 0 0); filter: blur(4px); } to { clip-path: inset(0 0 0 0); filter: none; } }
.wd-steps3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; margin-top: auto; }
.wd-chip { display: flex; flex-direction: column; align-items: flex-start; gap: 6px; padding: 14px 16px; border-radius: 16px; border: 1px solid rgba(252,247,235,.2); background: transparent; color: #fcf7eb; font: inherit; font-size: 17px; font-weight: 500; text-align: left; cursor: pointer; transition: background .35s ease, border-color .35s ease, color .35s ease; }
.wd-chip span { font-size: 11.5px; letter-spacing: .1em; opacity: .7; }
.wd-chip--role.on { background: var(--hx-coral); border-color: var(--hx-coral); color: #1d0e05; }
.wd-chip--goal.on { background: #9ab8e2; border-color: #9ab8e2; color: #10203a; }
.wd-chip--format.on { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); }
.wd-chip:focus-visible { outline: 2px solid #fcf7eb; outline-offset: 2px; }
.wd-ans { display: flex; flex-direction: column; gap: 12px; padding: 28px; border-radius: 26px; background: #fcf7eb; color: var(--hx-ink); }
.wd-ans-top { display: flex; align-items: center; gap: 12px; }
.wd-ai { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 11px; background: var(--hx-coral); color: #fff; } .wd-ai svg { width: 19px; height: 19px; }
.wd-verdict { font-size: 14px; font-weight: 500; color: rgba(42,23,8,.7); }
.wd-ans-top b { margin-left: auto; font-size: 44px; font-weight: 500; letter-spacing: -.04em; line-height: 1; color: #c8411a; animation: wdPop .5s cubic-bezier(.16,1,.3,1); }
.wd-ans-top small { font-size: 16px; color: rgba(42,23,8,.5); letter-spacing: 0; }
@keyframes wdPop { from { transform: translateY(10px); opacity: 0; } to { transform: none; opacity: 1; } }
.wd-gauge { height: 6px; border-radius: 6px; background: rgba(42,23,8,.08); overflow: hidden; }
.wd-gauge i { display: block; height: 100%; background: linear-gradient(90deg, #ffb08f, #c8411a); transform-origin: left; transition: transform .7s cubic-bezier(.16,1,.3,1); }
.wd-ans p { margin: 0; font-size: 16px; line-height: 1.5; color: rgba(42,23,8,.55); transition: color .5s ease; } .wd-ans p.hit { color: var(--hx-ink); }
.wd-scrollhint { margin: 18px 0 0; font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: rgba(252,247,235,.55); }
@media (max-width: 999px) { .wd-lab { min-height: 0; } .wd-lab-grid { grid-template-columns: 1fr; } .wd-prompt { min-height: 0; } }

.wd-pk-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; margin-top: clamp(36px, 4vw, 56px); }
.wd-card { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 14px; padding: 26px 26px 0; border-radius: 26px; opacity: 0; transform: translateY(40px) rotate(calc((var(--i) - 1) * 2deg)); transition: opacity .7s ease calc(var(--i) * .12s), transform 1s cubic-bezier(.16,1,.3,1) calc(var(--i) * .12s); }
.wd-pk.in .wd-card { opacity: 1; transform: none; }
.wd-card--paper { background: #fcf7eb; color: var(--hx-ink); --acc: #c8411a; --ln: rgba(42,23,8,.12); }
.wd-card--coral { background: linear-gradient(150deg, #f2582f, #c8411a); color: #fff; --acc: #fff; --ln: rgba(255,255,255,.3); }
.wd-card--night { background: #1d1410; color: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(252,247,235,.12); --acc: var(--hx-coral); --ln: rgba(252,247,235,.14); }
.wd-card-top { display: flex; justify-content: space-between; align-items: center; gap: 10px; }
.wd-dur { font-size: 13px; font-weight: 600; padding: 6px 11px; border-radius: 999px; box-shadow: inset 0 0 0 1px var(--ln); }
.wd-badge { font-size: 12.5px; font-weight: 600; padding: 6px 11px; border-radius: 999px; background: #fff; color: #c8411a; }
.wd-tag { font-size: 14px; font-weight: 600; color: var(--acc); }
.wd-card h3 { margin: 0; font-size: clamp(24px, 2.1vw, 32px); font-weight: 500; letter-spacing: -.03em; line-height: 1.06; color: inherit; }
.wd-grp { display: inline-flex; align-items: center; gap: 8px; font-size: 14px; } .wd-grp svg { width: 18px; height: 18px; fill: none; stroke: var(--acc); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.wd-card .sv-li { font-size: 14.5px; gap: 10px; margin-bottom: 8px; }
.wd-card--paper .sv-li li::before { background: #c8411a; }
.wd-card--coral .sv-li li::before { background: #fff; box-shadow: none; }
.wd-card--coral .sv-li li::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23c8411a' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.wd-bar { display: flex; align-items: center; justify-content: space-between; gap: 14px; margin: auto -26px 0; padding: 18px 26px; border: 0; border-top: 1px solid var(--ln); background: transparent; color: inherit; font: inherit; font-size: 19px; font-weight: 500; text-align: left; cursor: pointer; transition: background .3s ease, color .3s ease; }
.wd-bar i { display: grid; place-items: center; width: 46px; height: 46px; flex: none; border-radius: 50%; background: var(--acc); color: #fff; transition: transform .4s cubic-bezier(.16,1,.3,1); }
.wd-card--coral .wd-bar i { color: #c8411a; } .wd-card--night .wd-bar i { color: #1d0e05; }
.wd-bar:hover i { transform: rotate(-45deg); }
.wd-card--paper .wd-bar:hover { background: #c8411a; color: #fff; } .wd-card--paper .wd-bar:hover i { background: #fff; color: #c8411a; }
.wd-card--coral .wd-bar:hover { background: #fff; color: #c8411a; } .wd-card--coral .wd-bar:hover i { background: #c8411a; color: #fff; }
.wd-card--night .wd-bar:hover { background: var(--hx-coral); color: #1d0e05; } .wd-card--night .wd-bar:hover i { background: #1d0e05; color: var(--hx-coral); }
@media (max-width: 1099px) { .wd-pk-grid { grid-template-columns: 1fr; } }

.wd-tl { position: relative; list-style: none; margin: clamp(36px, 4vw, 56px) 0 0; padding: 0 0 0 34px; display: grid; gap: 34px; }
.wd-tl::before { content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: rgba(252,247,235,.12); }
.wd-tl::after { content: ''; position: absolute; left: 7px; top: 8px; bottom: 8px; width: 2px; background: var(--hx-coral); transform: scaleY(0); transform-origin: top; transition: transform 1.6s cubic-bezier(.45,0,.55,1) .3s; }
.wd-how.in .wd-tl::after { transform: scaleY(1); }
.wd-tl li { position: relative; }
.wd-tl-dot { position: absolute; left: -34px; top: 4px; width: 16px; height: 16px; border-radius: 50%; background: var(--hx-night); box-shadow: inset 0 0 0 2px rgba(252,247,235,.3); transition: background .4s ease calc(.3s + var(--i) * .55s), box-shadow .4s ease calc(.3s + var(--i) * .55s); }
.wd-how.in .wd-tl-dot { background: var(--hx-coral); box-shadow: inset 0 0 0 2px var(--hx-coral), 0 0 0 6px rgba(255,95,54,.16); }
.wd-tl-m { font-size: 12px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.wd-tl h3 { margin: 8px 0 8px; font-size: clamp(26px, 2.4vw, 36px); font-weight: 500; letter-spacing: -.03em; color: #fcf7eb; }
.wd-tl p { margin: 0; max-width: 58ch; font-size: 16px; line-height: 1.6; color: rgba(252,247,235,.72); }

.wd-lit-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(28px, 4vw, 64px); align-items: center; }
.wd-fine { margin: 22px 0 0; padding-top: 16px; border-top: 1px solid rgba(252,247,235,.14); font-size: 13.5px; line-height: 1.55; color: rgba(252,247,235,.6); max-width: 60ch; }
.wd-doc { position: relative; padding: 28px 28px 74px; border-radius: 26px; background: #fcf7eb; color: var(--hx-ink); transform: rotate(1.5deg); }
.wd-doc-top { display: flex; align-items: center; gap: 14px; padding-bottom: 18px; border-bottom: 1px dashed rgba(42,23,8,.2); }
.wd-file { display: grid; place-items: center; width: 44px; height: 54px; border-radius: 8px 14px 8px 8px; background: #c8411a; color: #fff; font-size: 12px; font-weight: 700; }
.wd-doc-top b { display: block; font-size: 19px; font-weight: 500; } .wd-doc-top span { font-size: 13px; color: rgba(42,23,8,.62); }
.wd-doc ul { list-style: none; margin: 8px 0 0; padding: 0; }
.wd-doc li { display: flex; align-items: center; gap: 12px; padding: 14px 0; border-bottom: 1px solid rgba(42,23,8,.08); font-size: 16px; }
.wd-doc li i { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; font-style: normal; font-size: 13px; font-weight: 700; background: rgba(42,23,8,.08); color: transparent; transition: background .4s ease calc(.6s + var(--i) * .5s), color .4s ease calc(.6s + var(--i) * .5s); }
.wd-lit.in .wd-doc li i { background: #c8411a; color: #fff; }
.wd-stamp { position: absolute; right: 22px; bottom: 22px; padding: 8px 13px; border: 2px solid #c8411a; border-radius: 10px; color: #c8411a; font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; transform: rotate(-8deg) scale(1.5); opacity: 0; transition: transform .5s cubic-bezier(.16,1,.3,1) 2.2s, opacity .3s ease 2.2s; }
.wd-lit.in .wd-stamp { transform: rotate(-8deg) scale(1); opacity: 1; }
@media (max-width: 999px) { .wd-lit-grid { grid-template-columns: 1fr; } }

.wd-pill { position: fixed; z-index: 50; left: 50%; bottom: 22px; display: flex; align-items: center; gap: 12px; padding: 10px 16px 10px 14px; border-radius: 999px; background: rgba(23,16,11,.86); color: #fcf7eb; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 18px 40px -16px rgba(0,0,0,.6), inset 0 0 0 1px rgba(252,247,235,.14); transform: translate(-50%, 140%); opacity: 0; transition: transform .6s cubic-bezier(.16,1,.3,1), opacity .4s ease, background .5s ease; pointer-events: none; }
.wd-pill.show { transform: translate(-50%, 0); opacity: 1; }
.wd-pill-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--hx-coral); }
.wd-pill-time { font-size: 18px; font-weight: 500; font-variant-numeric: tabular-nums; letter-spacing: -.01em; }
.wd-pill-s { font-size: 14px; color: rgba(252,247,235,.8); white-space: nowrap; }
.wd-pill-bar { width: 110px; height: 3px; border-radius: 3px; background: rgba(252,247,235,.16); overflow: hidden; }
.wd-pill-bar i { display: block; height: 100%; background: var(--hx-coral); transform-origin: left; }
.wd-pill.done { background: #c8411a; } .wd-pill.done .wd-pill-dot { background: #fcf7eb; } .wd-pill.done .wd-pill-s { color: #fff; } .wd-pill.done .wd-pill-bar i { background: #fcf7eb; }
@media (max-width: 699px) { .wd-pill { left: 12px; right: 12px; bottom: 12px; transform: translateY(140%); justify-content: flex-start; } .wd-pill.show { transform: none; } .wd-pill-bar { display: none; } .wd-pill-s { overflow: hidden; text-overflow: ellipsis; } }

.wd-root ::selection { background: var(--hx-coral); color: #1d0e05; }
@media (prefers-reduced-motion: reduce) { .wd-card, .wd-tl::after, .wd-tl-dot, .wd-doc li i, .wd-stamp, .wd-gauge i, .wd-pill { transition: none !important; } .wd-tok, .wd-ans-top b { animation: none !important; } .wd-card { opacity: 1; transform: none; } }
`;
