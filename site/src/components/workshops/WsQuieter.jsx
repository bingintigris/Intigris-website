/* TEMP variant V2 · QUIETER (Impeccable 'quieter', Bing 2026-12-08), shown with /ai-workshops?wv=2.
   Same content; restraint as the point of view: a calm night hero without decoration, editorial
   hairlines instead of cards, one coral accent per section, more air, gentle motion only. */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import { useIn, Arrow, reduced, scrollToId, HxStyles, AiFaq } from '../home/HomeAI.jsx';
import { DAY, PKGS, HOW, WS_FAQ, HERO, LIT, useLab } from './AIWorkshopsPage.jsx';

function Agenda() {
  const rows = DAY();
  const [n, setN] = useState(reduced() ? rows.length : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    const t = setTimeout(() => setN((k) => (k >= rows.length + 1 ? 0 : k + 1)), n >= rows.length ? 3600 : 1900);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="wq-agenda" aria-hidden="true">
      <div className="wq-agenda-top"><span>{tx('Basic · half day', 'Basis · halve dag')}</span><span>09:00 – 12:45</span></div>
      <ol>{rows.map(([time, t], i) => <li key={time} className={i < n ? 'done' : i === n ? 'run' : ''}><span>{time}</span><b>{t}</b></li>)}</ol>
      <div className={'wq-agenda-rec' + (n >= rows.length ? ' on' : '')}>{tx('AI literacy record: ready', 'AI-geletterdheidsdossier: klaar')}</div>
    </div>
  );
}

function Hero({ onCta }) {
  const H = HERO();
  const toPk = (e) => { e.preventDefault(); scrollToId('wq-packages'); };
  return (
    <section className="hx-hero wq-hero">
      <div className="container-wide wq-hero-in">
        <div>
          <h1 className="wq-h1">{H.a}<br /><em>{H.b}</em></h1>
          <p className="wq-lede">{H.lede}</p>
          <div className="wq-ctas">
            <a className="wq-btn" href="#wq-packages" onClick={toPk}>{H.find} <Arrow /></a>
            <button type="button" className="wq-link" onClick={onCta}>{H.call} <Arrow /></button>
          </div>
          <p className="wq-facts">{H.facts.join('  ·  ')}</p>
        </div>
        <Agenda />
      </div>
      <HxStyles />
    </section>
  );
}

function Lab() {
  const [ref, inV] = useIn(.35);
  const { L, on, flip, count, score } = useLab(inV);
  return (
    <section className="wq-sec wq-lab" ref={ref}>
      <div className="container-wide wq-split">
        <div className="wq-intro">
          <h2 className="hx-h2 hx-split wq-h2">{tx('Better prompts,', 'Betere prompts,')} <em>{tx('better work.', 'beter werk.')}</em></h2>
          <p className="wq-p">{tx('Prompting essentials, one of the topics of the Basic workshop. Give AI a role, a goal and a format, and watch the answer change. Try it: click the ingredients.',
            'Prompting essentials, een van de onderwerpen van de Basis-workshop. Geef AI een rol, een doel en een vorm, en zie het antwoord veranderen. Probeer het: klik op de ingrediënten.')}</p>
          <div className="wq-toggles">
            {L.chips.map((c) => (
              <button key={c.k} type="button" className={'wq-tg' + (on[c.k] ? ' on' : '')} aria-pressed={on[c.k]} onClick={() => flip(c.k)}>
                <i aria-hidden="true" />{c.l}<span>{c.t}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="wq-paper" aria-live="polite">
          <p className="wq-prompt"><span className="wq-lbl">{tx('Prompt', 'Prompt')}</span>
            {on.role && <span className="wq-add">{L.chips[0].t} </span>}{L.base}
            {L.chips.slice(1).map((c) => on[c.k] && <span key={c.k} className="wq-add"> {c.t}</span>)}</p>
          <div className="wq-out">
            <span className="wq-lbl">{tx('Answer', 'Antwoord')} <b>{score}/10 · {L.verdict[count]}</b></span>
            <p className={on.role ? 'hit' : ''}>{L.out.open[on.role ? 1 : 0]}</p>
            <p className={on.goal ? 'hit' : ''}>{L.out.body[on.goal ? 1 : 0]}</p>
            <p className={on.format ? 'hit' : ''}>{L.out.close[on.format ? 1 : 0]}</p>
          </div>
          <div className="wq-meter"><i style={{ transform: `scaleX(${score / 10})` }} /></div>
        </div>
      </div>
    </section>
  );
}

function Packages({ onCta }) {
  return (
    <section id="wq-packages" className="wq-sec wq-pks">
      <div className="container-wide">
        <div className="wq-head-c">
          <h2 className="hx-h2 hx-split wq-h2">{tx('From the basics', 'Van de basis')} <em>{tx('to a full programme.', 'tot een heel traject.')}</em></h2>
          <p className="wq-p">{tx('Three packages that build on each other. Max. 12 participants per group, can be extended to 20.', 'Drie pakketten die op elkaar voortbouwen. Max. 12 deelnemers per groep, uit te breiden tot 20.')}</p>
        </div>
        <div className="wq-cols">
          {PKGS().map((p) => (
            <article key={p.k} className={'wq-col' + (p.badge ? ' is-rec' : '')}>
              <div className="wq-col-top"><span>{p.tag}</span>{p.badge && <em>{p.badge}</em>}</div>
              <h3>{p.t}</h3>
              <dl className="wq-dl"><div><dt>{tx('Duration', 'Duur')}</dt><dd>{p.facts[0]}</dd></div><div><dt>{tx('Group', 'Groep')}</dt><dd>{p.facts[1]}</dd></div></dl>
              <ul className="wq-li">{p.li.map((l) => <li key={l}>{l}</li>)}</ul>
              <button type="button" className={p.badge ? 'wq-btn' : 'wq-link'} onClick={onCta}>{p.b} <Arrow /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function How() {
  return (
    <section className="wq-sec wq-how">
      <div className="container-wide wq-split">
        <h2 className="hx-h2 hx-split wq-h2">{tx('Three steps,', 'Drie stappen,')} <em>{tx('no surprises.', 'geen verrassingen.')}</em></h2>
        <ol className="wq-steps">{HOW().map((s) => <li key={s.n}><span className="wq-step-n">{s.n}</span><div><h3>{s.t} <small>{s.m}</small></h3><p>{s.d}</p></div></li>)}</ol>
      </div>
    </section>
  );
}

function Literacy() {
  const T = LIT();
  return (
    <section className="wq-sec wq-lit">
      <div className="container-wide wq-split">
        <div>
          <h2 className="hx-h2 hx-split wq-h2">{T.a} <em>{T.b}</em></h2>
          <p className="wq-p">{T.p1}</p><p className="wq-p">{T.p2}</p>
        </div>
        <div className="wq-doc">
          <span className="wq-lbl">{T.doc} · {T.docSub}</span>
          <ul>{T.rows.map((r) => <li key={r}>{r}</li>)}</ul>
          <p className="wq-fine">{T.fine}</p>
        </div>
      </div>
    </section>
  );
}

export function WsQuieter({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <Hero onCta={onCta} />
      <div className="hx-root wq-root" ref={ref}>
        <Lab />
        <Packages onCta={onCta} />
        <How />
        <Literacy />
        <AiFaq onCta={onCta} id="ws-faq" items={WS_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: WQ_CSS }} />
      </div>
    </>
  );
}

const WQ_CSS = `
/* V2 · quieter: warm paper, ink, one muted coral accent (#c9532f) per section, hairlines */
.wq-hero { position: relative; background: #17100b; color: #f4ece0; padding: clamp(150px, 20vh, 210px) 0 clamp(80px, 11vh, 130px); border-radius: 0 0 clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px); }
.wq-hero-in { width: 100%; display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(320px, .8fr); gap: clamp(40px, 6vw, 110px); align-items: end; }
.wq-h1 { margin: 0; color: #f4ece0; font-size: clamp(44px, 5.4vw, 84px); font-weight: 400; letter-spacing: -.035em; line-height: 1.02; }
.wq-h1 em { font-style: normal; color: #e48a68; }
.wq-lede { margin: 28px 0 0; max-width: 52ch; font-size: 18px; line-height: 1.6; color: rgba(244,236,224,.78); }
.wq-ctas { display: flex; flex-wrap: wrap; align-items: center; gap: 28px; margin-top: 36px; }
.wq-btn { display: inline-flex; align-items: center; gap: 10px; height: 50px; padding: 0 24px; border-radius: 999px; border: 0; background: #f4ece0; color: #17100b; font: inherit; font-size: 15.5px; font-weight: 500; text-decoration: none; cursor: pointer; transition: background .3s ease; }
.wq-btn:hover { background: #fff; }
.wq-link { display: inline-flex; align-items: center; gap: 8px; padding: 0; border: 0; background: none; color: inherit; font: inherit; font-size: 15.5px; font-weight: 500; cursor: pointer; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 6px; text-decoration-color: rgba(127,90,60,.5); transition: text-decoration-color .3s ease; }
.wq-link:hover { text-decoration-color: currentColor; }
.wq-btn .hx-arrow, .wq-link .hx-arrow { transition: transform .3s cubic-bezier(.25,1,.5,1); } .wq-btn:hover .hx-arrow, .wq-link:hover .hx-arrow { transform: translateX(4px); }
.wq-facts { margin: 30px 0 0; font-size: 13.5px; letter-spacing: .02em; color: rgba(244,236,224,.6); white-space: pre-wrap; }
.wq-agenda { border-top: 1px solid rgba(244,236,224,.22); font-size: 15px; }
.wq-agenda-top { display: flex; justify-content: space-between; padding: 14px 0; font-size: 13px; color: rgba(244,236,224,.62); border-bottom: 1px solid rgba(244,236,224,.12); }
.wq-agenda ol { list-style: none; margin: 0; padding: 0; }
.wq-agenda li { display: grid; grid-template-columns: 64px 1fr; gap: 12px; padding: 13px 0; border-bottom: 1px solid rgba(244,236,224,.12); color: rgba(244,236,224,.5); transition: color .6s ease; }
.wq-agenda li span { font-variant-numeric: tabular-nums; }
.wq-agenda li b { font-weight: 400; }
.wq-agenda li.done { color: rgba(244,236,224,.86); }
.wq-agenda li.run { color: #f4ece0; } .wq-agenda li.run b { color: #e48a68; }
.wq-agenda-rec { padding: 14px 0; font-size: 14px; color: rgba(244,236,224,.45); transition: color .6s ease; }
.wq-agenda-rec.on { color: #e48a68; }
@media (max-width: 1000px) { .wq-hero-in { grid-template-columns: 1fr; } }

.wq-sec { padding: clamp(110px, 13vw, 190px) 0; background: #f7f2ea; color: #2a1d14; }
.wq-root > .wq-sec + .wq-sec { border-top: 1px solid rgba(42,29,20,.1); }
.wq-h2 { font-size: clamp(36px, 4.2vw, 64px) !important; font-weight: 400 !important; letter-spacing: -.035em !important; line-height: 1.04 !important; color: #2a1d14 !important; max-width: 15ch; }
.wq-h2 em { font-style: normal; color: #b8502d; }
.wq-p { margin: 24px 0 0; max-width: 58ch; font-size: 17px; line-height: 1.65; color: rgba(42,29,20,.74); }
.wq-split { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(40px, 7vw, 120px); align-items: start; }
.wq-lbl { display: block; margin-bottom: 14px; font-size: 13px; color: rgba(42,29,20,.56); }
.wq-lbl b { font-weight: 500; color: #b8502d; margin-left: 8px; }

.wq-toggles { display: grid; margin-top: 40px; border-top: 1px solid rgba(42,29,20,.14); }
.wq-tg { display: grid; grid-template-columns: 18px 90px 1fr; align-items: baseline; gap: 12px; padding: 16px 0; border: 0; border-bottom: 1px solid rgba(42,29,20,.14); background: none; color: #2a1d14; font: inherit; font-size: 16px; font-weight: 500; text-align: left; cursor: pointer; }
.wq-tg i { width: 14px; height: 14px; border-radius: 50%; border: 1.5px solid rgba(42,29,20,.4); align-self: center; transition: background .3s ease, border-color .3s ease; }
.wq-tg span { font-weight: 400; font-size: 15px; color: rgba(42,29,20,.58); }
.wq-tg.on i { background: #b8502d; border-color: #b8502d; }
.wq-tg:hover span { color: #2a1d14; }
.wq-tg:focus-visible { outline: 2px solid #b8502d; outline-offset: 2px; }
.wq-paper { padding: clamp(28px, 3vw, 44px); background: #fffdf9; box-shadow: 0 1px 0 rgba(42,29,20,.08), 0 24px 48px -36px rgba(42,29,20,.3); border-radius: 6px; }
.wq-prompt { margin: 0; padding-bottom: 26px; border-bottom: 1px solid rgba(42,29,20,.1); font-size: 19px; line-height: 1.55; color: #2a1d14; }
.wq-add { color: #b8502d; animation: wqIn .6s cubic-bezier(.25,1,.5,1); }
@keyframes wqIn { from { opacity: 0; } to { opacity: 1; } }
.wq-out { padding-top: 26px; min-height: 230px; }
.wq-out p { margin: 0 0 12px; font-size: 16px; line-height: 1.6; color: rgba(42,29,20,.5); transition: color .5s ease; }
.wq-out p.hit { color: #2a1d14; }
.wq-meter { height: 1px; background: rgba(42,29,20,.12); margin-top: 18px; }
.wq-meter i { display: block; height: 1px; background: #b8502d; transform-origin: left; transition: transform .8s cubic-bezier(.25,1,.5,1); }

.wq-pks { background: #fffdf9; }
.wq-head-c { text-align: center; } .wq-head-c .wq-h2, .wq-head-c .wq-p { margin-left: auto; margin-right: auto; }
.wq-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); margin-top: clamp(56px, 6vw, 88px); border-top: 1px solid rgba(42,29,20,.16); }
.wq-col { display: flex; flex-direction: column; gap: 18px; padding: 34px clamp(20px, 2.4vw, 40px) 0; border-left: 1px solid rgba(42,29,20,.1); }
.wq-col:first-child { border-left: 0; padding-left: 0; }
.wq-col.is-rec { border-top: 2px solid #b8502d; margin-top: -1px; }
.wq-col-top { display: flex; justify-content: space-between; align-items: baseline; font-size: 14px; color: rgba(42,29,20,.6); }
.wq-col-top em { font-style: normal; color: #b8502d; font-size: 13px; }
.wq-col h3 { margin: 0; font-size: clamp(24px, 2.1vw, 32px); font-weight: 400; letter-spacing: -.03em; line-height: 1.1; color: #2a1d14; }
.wq-dl { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin: 0; padding: 14px 0; border-top: 1px solid rgba(42,29,20,.1); border-bottom: 1px solid rgba(42,29,20,.1); }
.wq-dl dt { font-size: 12.5px; color: rgba(42,29,20,.56); } .wq-dl dd { margin: 4px 0 0; font-size: 15px; color: #2a1d14; }
.wq-li { list-style: none; margin: 0 0 12px; padding: 0; display: grid; gap: 10px; font-size: 15px; line-height: 1.5; color: rgba(42,29,20,.8); }
.wq-li li { position: relative; padding-left: 20px; }
.wq-li li::before { content: ''; position: absolute; left: 0; top: .72em; width: 10px; height: 1px; background: #b8502d; }
.wq-col > .wq-btn, .wq-col > .wq-link { margin-top: auto; align-self: flex-start; }
.wq-col > .wq-btn { background: #2a1d14; color: #f7f2ea; } .wq-col > .wq-btn:hover { background: #b8502d; }
.wq-col > .wq-link { height: 50px; color: #2a1d14; }
@media (max-width: 899px) { .wq-cols { grid-template-columns: 1fr; } .wq-col { border-left: 0; padding: 30px 0; border-bottom: 1px solid rgba(42,29,20,.1); } .wq-col.is-rec { padding-top: 30px; } }

.wq-steps { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(42,29,20,.16); }
.wq-steps li { display: grid; grid-template-columns: 56px 1fr; gap: 16px; padding: 26px 0; border-bottom: 1px solid rgba(42,29,20,.1); }
.wq-step-n { font-size: 14px; color: #b8502d; font-variant-numeric: tabular-nums; padding-top: 6px; }
.wq-steps h3 { margin: 0 0 8px; font-size: 24px; font-weight: 400; letter-spacing: -.02em; color: #2a1d14; }
.wq-steps h3 small { margin-left: 10px; font-size: 13.5px; letter-spacing: 0; color: rgba(42,29,20,.56); }
.wq-steps p { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(42,29,20,.72); max-width: 56ch; }
.wq-how { background: #f7f2ea; }

.wq-lit { background: #efe7db; }
.wq-doc { padding: clamp(28px, 3vw, 44px); background: #fffdf9; border-radius: 6px; box-shadow: 0 1px 0 rgba(42,29,20,.08), 0 24px 48px -36px rgba(42,29,20,.3); }
.wq-doc ul { list-style: none; margin: 0; padding: 0; border-top: 1px solid rgba(42,29,20,.12); }
.wq-doc li { padding: 16px 0 16px 28px; position: relative; border-bottom: 1px solid rgba(42,29,20,.1); font-size: 16.5px; color: #2a1d14; }
.wq-doc li::before { content: ''; position: absolute; left: 2px; top: 22px; width: 10px; height: 6px; border-left: 1.5px solid #b8502d; border-bottom: 1.5px solid #b8502d; transform: rotate(-45deg); }
.wq-fine { margin: 20px 0 0; font-size: 13.5px; line-height: 1.55; color: rgba(42,29,20,.6); }
@media (max-width: 899px) { .wq-split { grid-template-columns: 1fr; } }

.wq-root ::selection { background: #e7c9b6; color: #2a1d14; }
@media (prefers-reduced-motion: reduce) { .wq-add { animation: none !important; } .wq-meter i, .wq-agenda li { transition: none !important; } }
`;
