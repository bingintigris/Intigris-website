/* TEMP variant V1 · BOLDER (Impeccable 'bolder', Bing 2026-12-08), shown with /ai-workshops?wv=1.
   Same content and brand; the page's own strongest moves at full strength: a full-width day strip,
   display-size prompt lab, Advanced as the dominant card, 'Art. 4' as a typographic anchor.
   No kicker labels above headings (Impeccable craft floor). */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import { useIn, spot, Arrow, reduced, scrollToId, NeuralCanvas, HxStyles, AiFaq, SvList, AgentGlyph } from '../home/HomeAI.jsx';
import { DAY, PKGS, HOW, WS_FAQ, HERO, LIT, useLab, Clock, People, wsCss, usePinnedLab } from './AIWorkshopsPage.jsx';

function DayStrip() {
  const rows = DAY();
  const [n, setN] = useState(reduced() ? rows.length : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    const t = setTimeout(() => setN((k) => (k >= rows.length + 1 ? 0 : k + 1)), n >= rows.length ? 3200 : 1500);
    return () => clearTimeout(t);
  }, [n]);
  return (
    <div className="wb-strip" aria-hidden="true">
      <div className="wb-strip-fill" style={{ width: (Math.min(n, rows.length) / rows.length) * 100 + '%' }} />
      {rows.map(([time, t], i) => (
        <div key={time} className={'wb-slot' + (i < n ? ' done' : i === n ? ' run' : '')}>
          <span className="hx-mono">{time}</span><b>{t}</b>
        </div>
      ))}
      <div className={'wb-slot wb-slot--rec' + (n >= rows.length ? ' run' : '')}><span className="hx-mono">12:45</span><b>{tx('AI literacy record ✓', 'AI-geletterdheidsdossier ✓')}</b></div>
    </div>
  );
}

function Hero({ onCta }) {
  const H = HERO();
  const toPk = (e) => { e.preventDefault(); scrollToId('wb-packages'); };
  return (
    <section className="hx-hero hx-hero--page wb-hero" data-look="c">
      <NeuralCanvas />
      <div className="container-wide wb-hero-in">
        <h1 className="wb-h1"><span>{H.a}</span> <em>{H.b}</em></h1>
        <div className="wb-hero-row">
          <p className="wb-lede">{H.lede}</p>
          <div className="wb-ctas">
            <a className="hx-btn hx-btn--glow" href="#wb-packages" onClick={toPk}>{H.find} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{H.call}</button>
          </div>
        </div>
        <DayStrip />
      </div>
      <HxStyles />
    </section>
  );
}

function Lab() {
  const [ref, inV] = useIn(.3);
  const trackRef = useRef(null), secRef = useRef(null);
  const { L, on, flip, count, score, stick } = usePinnedLab(trackRef, secRef, inV);
  return (
    <div className={'pl-track' + (stick ? ' on' : '')} ref={trackRef}>
    <section className={'wb-sec wb-lab' + (inV ? ' in' : '')} ref={secRef}>
      <div className="container-wide" ref={ref}>
        <span className="hx-eyebrow wb-eyebrow"><i />{tx('A TASTE OF THE WORKSHOP', 'EEN VOORPROEFJE')}</span>
        <h2 className="hx-h2 hx-split wb-h2">{tx('Better prompts,', 'Betere prompts,')} <em>{tx('better work.', 'beter werk.')}</em></h2>
        <p className="wb-sub">{tx('Prompting essentials, one of the topics of the Basic workshop. Give AI a role, a goal and a format, and watch the answer change. Try it: click the ingredients.',
          'Prompting essentials, een van de onderwerpen van de Basis-workshop. Geef AI een rol, een doel en een vorm, en zie het antwoord veranderen. Probeer het: klik op de ingrediënten.')}</p>
        {/* Bing 2026-12-08: the current two-card lab (prompt card lights up on hover), with V1's bigger type */}
        <div className="pl-lab pl--big">
          <div className="pl-in hx-spot" onPointerMove={spot}>
            <div className="pl-bar hx-mono"><span><i /><i /><i /></span>{tx('your prompt', 'jouw prompt')}</div>
            {/* the cards reserve room for the full prompt and answer, so their size never changes while the lab plays */}
            <div className="pl-stack">
            <p className="pl-prompt pl-ghost" aria-hidden="true">
              <mark className="pl-tok pl-tok--role">{L.chips[0].t}</mark>{' '}<span>{L.base}</span>
              {L.chips.slice(1).map((c) => <React.Fragment key={c.k}>{' '}<mark className={'pl-tok pl-tok--' + c.k}>{c.t}</mark></React.Fragment>)}
            </p>
            <p className="pl-prompt">
              {on.role && <mark className="pl-tok pl-tok--role">{L.chips[0].t}</mark>}{on.role && ' '}
              <span>{L.base}</span>
              {L.chips.slice(1).map((c) => on[c.k] && <React.Fragment key={c.k}>{' '}<mark className={'pl-tok pl-tok--' + c.k}>{c.t}</mark></React.Fragment>)}
              <i className="pl-caret" aria-hidden="true" />
            </p>
            </div>
            <div className="pl-chips">
              <span className="hx-mono">{tx('Add', 'Voeg toe')}</span>
              {L.chips.map((c) => (
                <button key={c.k} type="button" className={'pl-chip pl-chip--' + c.k + (on[c.k] ? ' on' : '')} aria-pressed={on[c.k]} onClick={() => flip(c.k)}>
                  <b aria-hidden="true">{on[c.k] ? '✓' : '+'}</b>{c.l}
                </button>
              ))}
            </div>
          </div>
          <div className="pl-out" aria-live="polite">
            <div className="pl-bar hx-mono"><span className="pl-ai"><AgentGlyph /></span>{tx('answer', 'antwoord')}
              <span className={'pl-score' + (count === 3 ? ' top' : '')}><b key={score}>{score}</b>/10</span></div>
            <div className="pl-meter"><i style={{ width: score * 10 + '%' }} /></div>
            <div className="pl-stack">
            <div className="pl-mail pl-ghost" aria-hidden="true"><p>{L.out.open[1]}</p><p>{L.out.body[1]}</p><p>{L.out.close[1]}</p></div>
            <div className="pl-mail">
              <p key={'o' + on.role} className={on.role ? 'hit' : ''}>{L.out.open[on.role ? 1 : 0]}</p>
              <p key={'b' + on.goal} className={on.goal ? 'hit' : ''}>{L.out.body[on.goal ? 1 : 0]}</p>
              <p key={'c' + on.format} className={on.format ? 'hit' : ''}>{L.out.close[on.format ? 1 : 0]}</p>
            </div>
            </div>
            <div className="pl-verdict hx-mono"><i />{L.verdict[count]}</div>
          </div>
        </div>
      </div>
    </section>
    <div className="pl-runway" aria-hidden="true" />
    </div>
  );
}

function Packages({ onCta }) {
  const [ref, inV] = useIn(.12);
  const [basic, adv, custom] = PKGS();
  const card = (p, big) => (
    <article key={p.k} className={'wb-pk wb-pk--' + p.tone + (big ? ' wb-pk--big' : '') + ' hx-spot'} onPointerMove={spot}>
      <div className="wb-pk-head">
        <span className="wb-pk-word">{p.tag}</span>
        {p.badge && <span className="wb-pk-badge">{p.badge}</span>}
      </div>
      <div className="wb-pk-body">
        <div className="wb-pk-main">
          <h3>{p.t}</h3>
          <div className="wb-pk-facts"><span><Clock />{p.facts[0]}</span><span><People />{p.facts[1]}</span></div>
        </div>
        <SvList li={p.li} />
      </div>
      <button type="button" className="wb-pk-bar" onClick={onCta}><span>{p.b}</span><i><Arrow /></i></button>
    </article>
  );
  return (
    <section id="wb-packages" className={'wb-sec wb-pks' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <h2 className="hx-h2 hx-split wb-h2 wb-h2--c">{tx('From the basics', 'Van de basis')} <em>{tx('to a full programme.', 'tot een heel traject.')}</em></h2>
        <p className="wb-sub wb-sub--c">{tx('Three packages that build on each other. Max. 12 participants per group, can be extended to 20.', 'Drie pakketten die op elkaar voortbouwen. Max. 12 deelnemers per groep, uit te breiden tot 20.')}</p>
        {card(adv, true)}
        <div className="wb-pk-pair">{card(basic)}{card(custom)}</div>
      </div>
    </section>
  );
}

function How() {
  const [ref, inV] = useIn(.3);
  return (
    <section className={'wb-sec wb-how' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <h2 className="hx-h2 hx-split wb-h2">{tx('Three steps,', 'Drie stappen,')} <em>{tx('no surprises.', 'geen verrassingen.')}</em></h2>
        <ol className="wb-steps">
          {HOW().map((s, i) => (
            <li key={s.n} style={{ '--i': i }}>
              <span className="wb-step-m hx-mono">{s.m}</span>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Literacy() {
  const [ref, inV] = useIn(.3);
  const T = LIT();
  return (
    <section className={'wb-sec wb-lit' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide wb-lit-grid">
        <div className="wb-art" aria-hidden="true">Art.<b>4</b></div>
        <div className="wb-lit-copy">
          <h2 className="hx-h2 hx-split wb-h2">{T.a} <em>{T.b}</em></h2>
          <p>{T.p1}</p><p>{T.p2}</p>
          <ul className="wb-rec">{T.rows.map((r, i) => <li key={r} style={{ '--i': i }}><i aria-hidden="true">✓</i>{r}</li>)}</ul>
          <p className="wb-fine">{T.fine}</p>
        </div>
      </div>
    </section>
  );
}

export function WsBolder({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <Hero onCta={onCta} />
      <div className="hx-root wb-root" ref={ref}>
        <Lab />
        <Packages onCta={onCta} />
        <How />
        <Literacy />
        <AiFaq onCta={onCta} id="ws-faq" items={WS_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: wsCss() + WB_CSS }} />
      </div>
    </>
  );
}

const WB_CSS = `
/* V1 · bolder */
.wb-hero { min-height: auto !important; padding-bottom: clamp(56px, 8vh, 96px) !important; }
.wb-hero-in { position: relative; z-index: 2; padding-top: clamp(150px, 20vh, 200px); }
.wb-h1 { margin: 0; font-size: clamp(52px, 8.6vw, 96px); font-weight: 500; letter-spacing: -.04em; line-height: .96; color: #fcf7eb; max-width: 14ch; }
.wb-h1 em { font-style: normal; color: var(--intigris-dark-brown, #402301); }
.wb-hero-row { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 24px 48px; margin-top: 34px; }
/* bigger type inside the current two-card lab */
/* Bing 2026-12-08: V1's intense ingredient colours (coral / blue / cream) in the two-card lab */
.pl--big .pl-tok { padding: 0 8px; border-radius: 10px; }
.pl--big .pl-tok--role { background: var(--hx-coral); color: #1d0e05; } .pl--big .pl-tok--goal { background: #9ab8e2; color: #10203a; } .pl--big .pl-tok--format { background: #fcf7eb; color: var(--hx-ink); }
.pl--big .pl-chip--role.on { background: var(--hx-coral); border-color: var(--hx-coral); color: #1d0e05; }
.pl--big .pl-chip--goal.on { background: #9ab8e2; border-color: #9ab8e2; color: #10203a; }
.pl--big .pl-chip--format.on { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); }
.pl--big .pl-chip.on b { background: rgba(0,0,0,.14); color: inherit; }
.pl--big .pl-prompt { font-size: clamp(28px, 2.8vw, 42px); line-height: 1.22; letter-spacing: -.025em; }
.pl--big .pl-chip { padding: 14px 22px 14px 14px; font-size: 18px; border-radius: 16px; }
.pl--big .pl-chip b { width: 26px; height: 26px; font-size: 14px; }
.pl--big .pl-score b { font-size: 56px; letter-spacing: -.05em; }
.pl--big .pl-mail p { font-size: 18px; line-height: 1.5; }
.pl--big .pl-verdict { font-size: 13px; }
@media (max-width: 899px) { .pl--big .pl-prompt { min-height: 0; font-size: 24px; } .pl--big .pl-chip { font-size: 16px; padding: 12px 16px 12px 12px; } .pl--big .pl-score b { font-size: 40px; } }
.wb-lede { margin: 0; max-width: 56ch; font-size: clamp(17px, 1.4vw, 20px); line-height: 1.55; color: #fff; }
.wb-ctas { display: flex; gap: 12px; flex-wrap: wrap; }
.wb-strip { position: relative; display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: clamp(40px, 6vh, 64px); border-radius: 22px; overflow: hidden; background: rgba(64,35,1,.28); box-shadow: inset 0 0 0 1px rgba(252,247,235,.28); }
.wb-strip-fill { position: absolute; left: 0; top: 0; bottom: 0; background: rgba(252,247,235,.16); transition: width 1.2s cubic-bezier(.16,1,.3,1); }
.wb-slot { position: relative; display: flex; flex-direction: column; gap: 8px; padding: 18px 18px 20px; color: #fcf7eb; border-left: 1px solid rgba(252,247,235,.18); opacity: .62; transition: opacity .4s ease; }
.wb-slot:first-of-type { border-left: 0; }
.wb-slot span { font-size: 12px; letter-spacing: .08em; }
.wb-slot b { font-size: 15px; font-weight: 500; line-height: 1.3; }
.wb-slot.done, .wb-slot.run { opacity: 1; }
.wb-slot.run::after { content: ''; position: absolute; left: 18px; right: 18px; bottom: 8px; height: 3px; border-radius: 3px; background: #fcf7eb; }
.wb-slot--rec b { color: #fcf7eb; }
.wb-slot--rec.run { background: #fcf7eb; } .wb-slot--rec.run b, .wb-slot--rec.run span { color: var(--intigris-dark-brown, #402301); } .wb-slot--rec.run::after { display: none; }
@media (max-width: 899px) { .wb-strip { grid-template-columns: 1fr 1fr; } .wb-slot { border-left: 0; border-top: 1px solid rgba(252,247,235,.18); } }

.wb-sec { position: relative; padding: clamp(96px, 11vw, 160px) 0; border-radius: clamp(28px, 4vw, 56px) clamp(28px, 4vw, 56px) 0 0; margin-top: calc(-1 * clamp(28px, 4vw, 56px)); }
.wb-h2 { font-size: clamp(42px, 6vw, 96px); max-width: 16ch; }
.wb-h2 em { font-style: normal; }
.wb-h2--c { margin-left: auto; margin-right: auto; text-align: center; }
.wb-sub { margin: 22px 0 0; max-width: 62ch; font-size: 18px; line-height: 1.55; }
.wb-sub--c { margin-left: auto; margin-right: auto; text-align: center; }

.wb-lab { background: var(--hx-night); color: #fcf7eb; }
/* Bing 2026-12-08: dark (not cream) behind the hero's rounded bottom corners */
.wb-hero { z-index: 3; } .wb-root .wb-sec.wb-lab { border-radius: 0; } .pl-track.on > .wb-lab { position: sticky; top: 0; z-index: 1; }
.wb-lab .wb-h2 { color: #fcf7eb; } .wb-lab .wb-h2 em { color: var(--hx-coral); }
.wb-lab .wb-sub { color: rgba(252,247,235,.74); }
.wb-eyebrow { display: inline-flex; margin-bottom: 18px; }
/* Bing 2026-12-08: 'Better prompts, better work.' on one row, subtitle below */
@media (min-width: 900px) { .wb-lab .wb-h2 { max-width: none; white-space: nowrap; font-size: clamp(44px, 5.4vw, 80px); } }
.wb-lab .wb-sub { max-width: none; }
.wb-lab-grid { display: grid; grid-template-columns: minmax(0, 1.35fr) minmax(0, 1fr); gap: clamp(28px, 4vw, 64px); margin-top: clamp(44px, 5vw, 72px); align-items: start; }
.wb-prompt { margin: 0; font-size: clamp(28px, 3.2vw, 48px); line-height: 1.18; letter-spacing: -.03em; font-weight: 500; min-height: 4.8em; }
.wb-tok { color: #fcf7eb; border-radius: 10px; padding: 0 8px; -webkit-box-decoration-break: clone; box-decoration-break: clone; animation: wbIn .6s cubic-bezier(.16,1,.3,1); }
.wb-tok--role { background: var(--hx-coral); color: #1d0e05; } .wb-tok--goal { background: #9ab8e2; color: #10203a; } .wb-tok--format { background: #fcf7eb; color: var(--hx-ink); }
@keyframes wbIn { from { opacity: 0; clip-path: inset(0 100% 0 0); } to { opacity: 1; clip-path: inset(0 0 0 0); } }
.wb-chips { display: flex; flex-wrap: wrap; gap: 12px; margin-top: 30px; }
.wb-chip { display: inline-flex; align-items: center; gap: 10px; height: 58px; padding: 0 24px 0 16px; border-radius: 999px; border: 1.5px solid rgba(252,247,235,.35); background: transparent; color: #fcf7eb; font: inherit; font-size: 18px; font-weight: 500; cursor: pointer; transition: background .3s ease, color .3s ease, border-color .3s ease, transform .3s cubic-bezier(.16,1,.3,1); }
.wb-chip b { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: rgba(252,247,235,.14); }
.wb-chip:hover { transform: translateY(-3px); border-color: #fcf7eb; }
.wb-chip--role.on { background: var(--hx-coral); border-color: var(--hx-coral); color: #1d0e05; }
.wb-chip--goal.on { background: #9ab8e2; border-color: #9ab8e2; color: #10203a; }
.wb-chip--format.on { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); }
.wb-chip.on b { background: rgba(0,0,0,.14); }
.wb-chip:focus-visible { outline: 2px solid #fcf7eb; outline-offset: 3px; }
.wb-score { display: flex; align-items: baseline; gap: 6px; line-height: .8; }
.wb-score b { font-size: clamp(96px, 11vw, 150px); font-weight: 500; letter-spacing: -.06em; color: var(--hx-coral); animation: wbPop .6s cubic-bezier(.16,1,.3,1); }
.wb-score span { font-size: 28px; color: rgba(252,247,235,.6); }
.wb-score em { margin-left: auto; align-self: center; font-style: normal; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; padding: 8px 12px; border-radius: 999px; border: 1px solid rgba(252,247,235,.3); color: #fcf7eb; }
@keyframes wbPop { from { transform: translateY(18px); opacity: 0; } to { transform: none; opacity: 1; } }
.wb-mail { position: relative; display: grid; gap: 12px; margin-top: 22px; padding: 26px 26px 26px 78px; border-radius: 24px; background: #fcf7eb; color: var(--hx-ink); font-size: 16.5px; line-height: 1.5; min-height: 236px; align-content: start; }
.wb-ai { position: absolute; left: 24px; top: 24px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 12px; background: var(--hx-coral); color: #fff; } .wb-ai svg { width: 20px; height: 20px; }
.wb-mail p { margin: 0; color: rgba(42,23,8,.62); animation: wbFade .5s ease; } .wb-mail p.hit { color: var(--hx-ink); }
@keyframes wbFade { from { opacity: 0; } to { opacity: 1; } }
@media (max-width: 899px) { .wb-lab-grid { grid-template-columns: 1fr; } .wb-prompt { min-height: 0; } .wb-chip { height: 50px; font-size: 16px; } }

.wb-pks { background: var(--hx-paper); color: var(--hx-ink); }
.wb-pks .wb-h2 { color: var(--hx-ink); } .wb-pks .wb-h2 em { color: #d8431d; }
.wb-pks .wb-sub { color: var(--hx-muted); }
/* Bing 2026-12-08: 'From the basics' / 'to a full programme.' on two rows */
.wb-pks .wb-h2 { max-width: none; } .wb-pks .wb-h2 em { display: block; }
@media (min-width: 700px) { .wb-pks .wb-h2 span, .wb-pks .wb-h2 em { white-space: nowrap; } .wb-pks .wb-h2 { font-size: clamp(42px, 5.6vw, 88px); } }
.wb-pk { position: relative; overflow: hidden; display: flex; flex-direction: column; border-radius: 32px; padding: clamp(26px, 3vw, 44px) clamp(26px, 3vw, 44px) 0; }
.wb-pk--big { margin-top: clamp(44px, 5vw, 72px); }
.wb-pk--paper { background: #fff; box-shadow: 0 30px 70px -40px rgba(42,23,8,.4), 0 0 0 1px rgba(42,23,8,.08); --ln: rgba(42,23,8,.12); --acc: #d8431d; }
.wb-pk--coral { background: linear-gradient(140deg, #f2582f 0%, #d8431d 60%, #b8360f 100%); color: #fff; box-shadow: 0 40px 80px -40px rgba(184,54,15,.8); --ln: rgba(255,255,255,.3); --acc: #fff; }
.wb-pk--night { background: var(--hx-night); color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); --ln: rgba(252,247,235,.16); --acc: var(--hx-coral); }
.wb-pk-head { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; }
.wb-pk-word { font-size: clamp(52px, 7vw, 112px); font-weight: 500; letter-spacing: -.05em; line-height: .85; color: var(--acc); }
.wb-pk:not(.wb-pk--big) .wb-pk-word { font-size: clamp(44px, 4.6vw, 72px); }
.wb-pk-badge { padding: 9px 15px; border-radius: 999px; font-size: 13px; font-weight: 600; background: #fff; color: #b8360f; }
.wb-pk-body { display: grid; gap: 24px; margin-top: 28px; }
.wb-pk--big .wb-pk-body { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(24px, 4vw, 64px); align-items: start; }
.wb-pk h3 { margin: 0; font-size: clamp(26px, 2.4vw, 38px); font-weight: 500; letter-spacing: -.035em; line-height: 1.05; color: inherit; }
.wb-pk-facts { display: flex; flex-wrap: wrap; gap: 10px 22px; margin-top: 18px; font-size: 15px; }
.wb-pk-facts span { display: inline-flex; align-items: center; gap: 8px; }
.wb-pk-facts svg { width: 19px; height: 19px; fill: none; stroke: var(--acc); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.wb-pk .sv-li { font-size: 15.5px; gap: 11px; }
.wb-pk--paper .sv-li li::before { background: #d8431d; }
.wb-pk--coral .sv-li li::before { background: #fff; box-shadow: none; }
.wb-pk--coral .sv-li li::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23b8360f' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.wb-pk-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: 28px calc(-1 * clamp(26px, 3vw, 44px)) 0; padding: 20px clamp(26px, 3vw, 44px); border: 0; border-top: 1px solid var(--ln); background: transparent; color: inherit; font: inherit; font-size: clamp(19px, 1.7vw, 25px); font-weight: 500; letter-spacing: -.02em; text-align: left; cursor: pointer; transition: background-color .3s ease, color .3s ease; margin-top: auto; }
.wb-pk-body + .wb-pk-bar { margin-top: 28px; }
.wb-pk-bar i { display: grid; place-items: center; width: 52px; height: 52px; flex: none; border-radius: 50%; transition: transform .4s cubic-bezier(.16,1,.3,1); }
.wb-pk-bar:hover i { transform: rotate(-45deg); }
.wb-pk--paper .wb-pk-bar i { background: #d8431d; color: #fff; } .wb-pk--paper .wb-pk-bar:hover { background: #d8431d; color: #fff; } .wb-pk--paper .wb-pk-bar:hover i { background: #fff; color: #d8431d; }
.wb-pk--coral .wb-pk-bar i { background: #fff; color: #b8360f; } .wb-pk--coral .wb-pk-bar:hover { background: #fff; color: #b8360f; } .wb-pk--coral .wb-pk-bar:hover i { background: #b8360f; color: #fff; }
.wb-pk--night .wb-pk-bar i { background: #fcf7eb; color: #d8431d; } .wb-pk--night .wb-pk-bar:hover { background: #d8431d; color: #fff; }
.wb-pk-pair { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-top: 18px; align-items: stretch; }
.wb-pk-pair .wb-pk-body + .wb-pk-bar { margin-top: auto; padding-top: 20px; }
.wb-pk-pair .wb-pk-body { margin-bottom: 28px; }
.wb-pk--paper.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(216,67,29,.08), transparent 60%); }
@media (max-width: 899px) { .wb-pk--big .wb-pk-body, .wb-pk-pair { grid-template-columns: 1fr; } }

.wb-how { background: var(--hx-paper-2); color: var(--hx-ink); }
.wb-how .wb-h2 { color: var(--hx-ink); } .wb-how .wb-h2 em { color: #d8431d; }
.wb-steps { list-style: none; margin: clamp(44px, 5vw, 72px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(20px, 3vw, 48px); }
.wb-steps li { position: relative; padding-top: 34px; border-top: 3px solid rgba(42,23,8,.14); }
.wb-steps li::before { content: ''; position: absolute; left: 0; top: -3px; height: 3px; width: 100%; background: #d8431d; transform: scaleX(0); transform-origin: left; transition: transform .9s cubic-bezier(.16,1,.3,1) calc(.2s + var(--i) * .45s); }
.wb-how.in .wb-steps li::before { transform: scaleX(1); }
.wb-step-m { font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: #b8360f; }
.wb-steps h3 { margin: 14px 0 14px; font-size: clamp(34px, 3.6vw, 56px); font-weight: 500; letter-spacing: -.04em; line-height: 1; color: var(--hx-ink); }
.wb-steps p { margin: 0; font-size: 16px; line-height: 1.6; color: rgba(42,23,8,.74); max-width: 40ch; }
@media (max-width: 899px) { .wb-steps { grid-template-columns: 1fr; } }

.wb-lit { background: var(--hx-night); color: #fcf7eb; }
.wb-lit-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(28px, 5vw, 96px); align-items: center; }
.wb-art { font-size: clamp(64px, 7vw, 96px); font-weight: 500; letter-spacing: -.05em; line-height: .8; color: rgba(252,247,235,.5); }
.wb-art b { display: block; font-size: clamp(220px, 30vw, 420px); font-weight: 500; letter-spacing: -.08em; line-height: .78; color: var(--hx-coral); }
.wb-lit .wb-h2 { color: #fcf7eb; font-size: clamp(38px, 4.4vw, 68px); } .wb-lit .wb-h2 em { color: var(--hx-coral); }
.wb-lit-copy > p { margin: 22px 0 0; font-size: 17px; line-height: 1.6; color: rgba(252,247,235,.8); max-width: 60ch; }
.wb-rec { list-style: none; margin: 28px 0 0; padding: 0; display: grid; gap: 10px; }
.wb-rec li { display: flex; align-items: center; gap: 14px; padding: 16px 18px; border-radius: 16px; background: rgba(252,247,235,.06); font-size: 16.5px; font-weight: 500; opacity: 0; transform: translateX(-16px); transition: opacity .5s ease calc(.5s + var(--i) * .35s), transform .6s cubic-bezier(.16,1,.3,1) calc(.5s + var(--i) * .35s); }
.wb-lit.in .wb-rec li { opacity: 1; transform: none; }
.wb-rec i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--hx-coral); color: #1d0e05; font-style: normal; font-weight: 700; font-size: 14px; }
.wb-fine { font-size: 13.5px !important; color: rgba(252,247,235,.6) !important; }
@media (max-width: 899px) { .wb-lit-grid { grid-template-columns: 1fr; } .wb-art b { font-size: 200px; } }

.wb-root ::selection { background: var(--hx-coral); color: #1d0e05; }
@media (prefers-reduced-motion: reduce) { .wb-strip-fill, .wb-rec li, .wb-steps li::before { transition: none !important; } .wb-tok, .wb-score b, .wb-mail p { animation: none !important; } .wb-rec li { opacity: 1; transform: none; } }
`;
