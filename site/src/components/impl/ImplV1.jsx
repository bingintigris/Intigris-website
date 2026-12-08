/* ==================================================================== */
/*  /ai-implementations · V1 'Agent at work' (Bing 2026-12-08)           */
/*  Closest to /ai-workshops: coral hero with a live agent run, the      */
/*  bento of live mini UIs, a one-time scroll stop for pilot →           */
/*  production → run, the plan cards of the workshops page, the          */
/*  fractional AI lead and the FAQ.                                      */
/* ==================================================================== */
import React, { useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import {
  Head, useGsap, useIn, spot, Arrow, Icon, scrollToId, NeuralCanvas, AGENT_SPOTS, AgentGlyph, HxStyles, AiFaq, SvList,
  MiniAgent, MiniFlow, MiniCrm, MiniHub, MiniDoc, MiniRouter, MiniWorkplace,
} from '../home/HomeAI.jsx';
import { wsCss } from '../workshops/AIWorkshopsPage.jsx';
import { HERO, FACTS, BUILD, TOOLS, WORKPLACE, FRAC, PATH, PLANS, PLANS_HEAD, BRIDGE, IMPL_FAQ, RUN, Ico, useCycle, useStickyProgress, IMPL_BASE_CSS } from './ImplShared.jsx';

const MINI = { agent: MiniAgent, flow: MiniFlow, crm: MiniCrm, hub: MiniHub, doc: MiniDoc, router: MiniRouter };

/* ---------- hero: coral, live invoice run on the right ---------- */
function RunCard() {
  const rows = RUN();
  const n = useCycle(rows.length);
  const pct = Math.min(n / rows.length, 1) * 100;
  return (
    <div className="ir-card" aria-hidden="true">
      <div className="ir-top"><span className="hx-mono"><i />{tx('AGENT · INVOICES', 'AGENT · FACTUREN')}</span><span className="hx-mono ir-n">{tx('LIVE', 'LIVE')}</span></div>
      <div className="ir-bar"><i style={{ width: pct + '%' }} /></div>
      <ul>
        {rows.map(([t, m], i) => (
          <li key={t} className={i < n ? 'done' : i === n ? 'run' : ''}>
            <span className="ir-dot">{i < n ? <Ico k="check" /> : <i />}</span>
            <div><b>{t}</b><span className="hx-mono">{m}</span></div>
          </li>
        ))}
      </ul>
      <div className={'ir-ok' + (n >= rows.length ? ' on' : '')}><span><Ico k="hand" /></span>{tx('Approved by Finance · booked', 'Goedgekeurd door Finance · geboekt')}</div>
    </div>
  );
}
function V1Hero({ onCta }) {
  const ref = useRef(null);
  const h = HERO();
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.hx-scan-eyebrow', { y: 14, opacity: 0, duration: .6 }, .1)
      .from('.hx-hero-lede', { y: 22, opacity: 0, duration: .8 }, '-=.6')
      .from('.hx-hero-ctas .hx-btn', { y: 16, opacity: 0, duration: .7, stagger: .08 }, '-=.55')
      .from('.ir-card', { y: 28, opacity: 0, filter: 'blur(8px)', duration: 1 }, .35)
      .from('.ir-facts li', { y: 12, opacity: 0, duration: .6, stagger: .06 }, .7)
      .from('.hx-agent', { scale: 0, opacity: 0, duration: .7, stagger: .06, ease: 'back.out(2)' }, .5);
  });
  const toBuild = (e) => { e.preventDefault(); scrollToId('ip-build'); };
  return (
    <section className="hx-hero hx-hero--page ip1-hero" data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      {AGENT_SPOTS.slice(0, 5).map(([x, y, sc], i) => (
        <span key={i} className={'hx-agent' + (i % 3 === 0 ? ' is-busy' : '')} aria-hidden="true"
          style={{ left: x + '%', top: y + '%', '--s': sc, '--d': (-i * 1.3) + 's' }}><AgentGlyph /><i /></span>
      ))}
      <div className="container-wide hx-hero-inner">
        <div className="hx-hero-copy">
          <span className="hx-eyebrow hx-scan-eyebrow"><i />{h.eyebrow}</span>
          <h1 className="hx-h1">
            <span className="hx-mask"><span className="hx-line">{h.a}</span></span>
            <span className="hx-mask"><span className="hx-line">{h.b}</span></span>
          </h1>
          <p className="hx-hero-lede">{h.lede}</p>
          <div className="hx-hero-ctas">
            <a className="hx-btn hx-btn--glow" href="#ip-build" onClick={toBuild}>{h.primary} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{h.secondary}</button>
          </div>
        </div>
        <div className="hx-hero-side">
          <RunCard />
          <ul className="hx-checks ir-facts">
            {FACTS().map(([k, t]) => <li key={t}><span className="hx-checks-ico"><Ico k={k} /></span>{t}</li>)}
          </ul>
        </div>
      </div>
      <HxStyles />
    </section>
  );
}

/* ---------- what we build: bento of live mini UIs ---------- */
function V1Build() {
  const ref = useRef(null);
  const B = BUILD();
  const span = { agent: 2, route: 1 };
  const W = WORKPLACE();
  useGsap(ref, ({ gsap }) => {
    gsap.from('.hx-bento-card', { y: 70, opacity: 0, scale: .96, duration: 1, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.hx-bento', start: 'top 82%' } });
  });
  return (
    <section id="ip-build" className="hx-sheet hx-light hx-build ip1-build" ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('WHAT WE BUILD', 'WAT WE BOUWEN')} a={tx('System-independent,', 'Systeemonafhankelijk,')} b={tx('built on what you have.', 'gebouwd op wat je hebt.')}
          lede={tx('Six things we build, in your own environment and with the tools you already pay for.', 'Zes dingen die we bouwen, in je eigen omgeving en met de tools waar je al voor betaalt.')} />
        <div className="hx-bento">
          {B.map((b) => {
            const M = MINI[b.mini];
            return (
              <div key={b.k} className={'hx-bento-card hx-spot' + (span[b.k] ? ' span-' + span[b.k] : '')} onPointerMove={spot}>
                <div className="hx-bento-visual"><M /></div>
                <div className="hx-bento-text"><span className="hx-ico"><Icon k={b.k} /></span><div><h3>{b.t}</h3><p>{b.d}</p></div></div>
              </div>
            );
          })}
          <div className="hx-bento-card hx-spot span-2" onPointerMove={spot}>
            <div className="hx-bento-visual"><MiniWorkplace /></div>
            <div className="hx-bento-text"><span className="hx-ico"><Icon k="team" /></span><div><h3>{tx('The AI workplace', 'De AI-werkplek')}</h3><p>{W.lede}</p></div></div>
          </div>
        </div>
      </div>
      <div className="hx-marquee">
        <span className="hx-mono hx-marquee-label">{tx('We work with what you already use', 'We werken met wat je al gebruikt')}</span>
        {[0, 1].map((row) => (
          <div key={row} className={'hx-marquee-row' + (row ? ' rev' : '')} aria-hidden="true">
            <div>{[...TOOLS(), ...TOOLS()].map((t, i) => <em key={i}>{t}</em>)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- pilot → production → run: one-time scroll stop on a lit rail ---------- */
function V1Path() {
  const trackRef = useRef(null), secRef = useRef(null), railRef = useRef(null);
  const [step, setStep] = useState(-1);
  const P = PATH();
  const { stick } = useStickyProgress(trackRef, secRef, (q) => {
    if (railRef.current) railRef.current.style.transform = `scaleY(${Math.min(1, q * 1.08)})`;
    const n = q >= .97 ? 2 : q > .4 ? 1 : q > .02 ? 0 : -1;
    setStep((s) => (n > s ? n : s));
  });
  const [ioRef, inV] = useIn(.3);
  const shown = stick ? step : inV ? 2 : -1;
  return (
    <div className={'ip-track' + (stick ? ' on' : '')} ref={trackRef} style={{ '--run': '140vh' }}>
      <section id="ip-path" className="hx-sheet hx-dark ip-stick ip1-path" ref={secRef}>
        <div className="container-wide ip1-path-grid" ref={ioRef}>
          <div className="ip1-path-copy">
            <Head eyebrow={tx('HOW WE GET THERE', 'ZO PAKKEN WE HET AAN')} a={tx('Pilot, production,', 'Pilot, productie,')} b={tx('run & improve.', 'beheer.')}
              lede={tx('Small first, measured, then scaled. You decide at every step whether we go on.', 'Eerst klein, gemeten, dan opschalen. Bij elke stap beslis je of we doorgaan.')} />
          </div>
          <ol className="ip1-rail">
            <li className="ip1-rail-line" aria-hidden="true"><i ref={railRef} /></li>
            {P.map((s, i) => (
              <li key={s.k} className={'ip1-step' + (i <= shown ? ' on' : '') + (i === shown ? ' now' : '')}>
                <span className="ip1-node" aria-hidden="true">{i < shown ? <Ico k="check" /> : <i />}</span>
                <div className="ip1-card">
                  <span className="hx-mono ip1-m">{s.m}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                  {s.link && <a className="ip1-link" href={s.link[0]} onClick={s.link[0][0] === '#' ? (e) => { e.preventDefault(); scrollToId('manage'); } : undefined}>{s.link[1]} <Arrow /></a>}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
      <div className="ip-runway" aria-hidden="true" />
    </div>
  );
}

/* ---------- run & improve: the workshops page's plan cards ---------- */
function V1Plans({ onCta }) {
  const [ref, inV] = useIn(.15);
  const H = PLANS_HEAD();
  return (
    <section id="manage" className={'hx-sheet hx-light wp ip1-plans' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head center eyebrow={H.eyebrow} a={H.a} b={H.b} lede={H.lede} />
        <div className="wp-grid">
          {PLANS().map((p, i) => (
            <div key={p.k} className="wp-cell" style={{ '--i': i }}>
              {p.badge && <span className="wp-badge hx-mono">{p.badge}</span>}
              <article className={'wp-card wp-card--' + p.tone + ' hx-spot'} style={{ '--i': i }} onPointerMove={spot}>
                <div className="wp-top">
                  <span className="wp-lvl" aria-label={tx(`Level ${p.lvl} of 3`, `Niveau ${p.lvl} van 3`)}>{[1, 2, 3].map((x) => <i key={x} className={x <= p.lvl ? 'on' : ''} style={{ '--j': x }} />)}</span>
                  <span className="hx-mono wp-tag">{p.tag}</span>
                </div>
                <h3>{p.t}</h3>
                <SvList li={p.li} />
                <button type="button" className="wp-bar" onClick={onCta}><span>{H.cta}</span><i><Arrow /></i></button>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- AI workplace + fractional AI lead + Salesforce bridge ---------- */
function V1Lead({ onCta }) {
  const ref = useRef(null);
  const W = WORKPLACE(), F = FRAC(), B = BRIDGE();
  useGsap(ref, ({ gsap }) => {
    gsap.from('.ip1-wp li', { x: -20, opacity: 0, duration: .7, stagger: .08, ease: 'power3.out', scrollTrigger: { trigger: '.ip1-wp', start: 'top 80%' } });
    gsap.from('.hx-frac', { y: 80, opacity: 0, scale: .97, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.hx-frac', start: 'top 85%' } });
    gsap.from('.hx-week-days > div', { y: 24, opacity: 0, duration: .6, stagger: .07, ease: 'power3.out', scrollTrigger: { trigger: '.hx-week', start: 'top 85%' } });
  });
  return (
    <section id="ip-workplace" className="hx-sheet hx-light hx-light--2 hx-run ip1-lead" ref={ref}>
      <div className="container-wide">
        <div className="ip1-wp">
          <Head eyebrow={W.eyebrow} a={W.a} b={W.b} lede={W.lede} />
          <ul>{W.li.map((l) => <li key={l}><span><Ico k="check" /></span>{l}</li>)}</ul>
        </div>
        <div id="fractional-ai-lead" className="hx-frac" onPointerMove={spot}>
          <div className="hx-frac-copy">
            <span className="hx-eyebrow"><i />{F.tag}</span>
            <h3>{F.a} <em>{F.b}</em></h3>
            <p>{F.p}</p>
            <button type="button" className="hx-btn hx-btn--glow" onClick={onCta}>{F.b2} <Arrow /></button>
          </div>
          <div className="hx-week" aria-hidden="true">
            <div className="hx-week-days">{F.days.map((d, i) => <div key={d} className={i === 2 ? 'on' : ''}><span className="hx-mono">{d}</span>{i === 2 && <em>{tx('AI lead', 'AI-lead')}</em>}</div>)}</div>
            <div className="hx-week-stats">{F.stats.map(([b, s]) => <div key={s}><b>{b}</b><span>{s}</span></div>)}</div>
          </div>
        </div>
        <div className="hx-bridge">
          <div><span className="hx-mono hx-tag">{B.tag}</span><b>{B.a} <em>{B.b}</em></b><p>{B.p}</p></div>
          <div className="hx-bridge-actions"><a className="hx-btn hx-btn--dark" href={B.href}>{B.btn} <Arrow /></a></div>
        </div>
      </div>
    </section>
  );
}

export function ImplV1({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  return (
    <>
      <V1Hero onCta={onCta} />
      <div className="hx-root hx-root--ip" ref={ref}>
        <V1Build />
        <V1Path />
        <V1Plans onCta={onCta} />
        <V1Lead onCta={onCta} />
        <AiFaq onCta={onCta} id="ip-faq" items={IMPL_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: wsCss() + IMPL_BASE_CSS + V1_CSS }} />
      </div>
    </>
  );
}

const V1_CSS = `
/* hero */
.ip1-hero .hx-h1 { font-size: clamp(44px, 5.4vw, 96px); }
@media (min-width: 1101px) { .ip1-hero .hx-hero-side { align-self: center; margin-top: 0; transform: translateY(-30px); } }
.ir-card { position: relative; z-index: 2; width: min(420px, 100%); padding: 22px; border-radius: 24px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.32); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 30px 60px -30px rgba(80,20,0,.55), inset 0 1px 0 rgba(255,255,255,.35); color: #fcf7eb; }
.ir-top { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; letter-spacing: .12em; margin-bottom: 14px; }
.ir-top i { display: inline-block; width: 8px; height: 8px; margin-right: 8px; border-radius: 50%; background: #fcf7eb; box-shadow: 0 0 10px #fff; animation: hxPulse 1.8s ease-in-out infinite; }
.ir-n { padding: 3px 8px; border-radius: 999px; background: rgba(252,247,235,.18); }
.ir-bar { height: 4px; border-radius: 4px; background: rgba(252,247,235,.2); overflow: hidden; margin-bottom: 14px; }
.ir-bar i { display: block; height: 100%; border-radius: 4px; background: #fcf7eb; box-shadow: 0 0 10px rgba(255,255,255,.8); transition: width 1.1s cubic-bezier(.16,1,.3,1); }
.ir-card ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.ir-card li { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 12px; padding: 10px 12px; border-radius: 14px; background: rgba(252,247,235,.06); opacity: .62; transition: background .5s ease, opacity .5s ease; }
.ir-card li b { display: block; font-weight: 500; font-size: 15px; }
.ir-card li .hx-mono { font-size: 11px; letter-spacing: .06em; opacity: .8; }
.ir-card li.run { background: rgba(252,247,235,.2); opacity: 1; }
.ir-card li.done { opacity: 1; }
.ir-dot { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; border: 1px solid rgba(252,247,235,.4); }
.ir-dot i { width: 6px; height: 6px; border-radius: 50%; background: rgba(252,247,235,.6); }
.ir-card li.run .ir-dot i { background: #fcf7eb; animation: hxPulse 1.1s ease-in-out infinite; }
.ir-card li.done .ir-dot { background: #fcf7eb; border-color: #fcf7eb; color: var(--intigris-coral); }
.ir-dot svg { width: 15px; height: 15px; }
.ir-ok { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 500; background: #fcf7eb; color: var(--hx-ink); opacity: .35; transform: translateY(4px); transition: opacity .5s ease, transform .5s cubic-bezier(.16,1,.3,1); }
.ir-ok span { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; background: var(--intigris-coral); color: #fff; }
.ir-ok svg { width: 15px; height: 15px; }
.ir-ok.on { opacity: 1; transform: none; }
.hx-checks.ir-facts { margin-top: 22px; display: grid; grid-template-columns: repeat(2, max-content); gap: 14px 28px; }
.ir-facts .hx-checks-ico svg { width: 18px; height: 18px; }
@media (max-width: 420px) { .hx-checks.ir-facts { grid-template-columns: 1fr 1fr; gap: 12px 14px; } .hx-checks.ir-facts li { font-size: 14px; } }

/* build */
.ip1-build .hx-head { max-width: none; } .ip1-build .hx-h2 em { display: block; }

/* path: sticky stop */
.ip1-path { border-radius: 0; }
.ip-track:has(.ip1-path) { background: var(--hx-night); }
.ip1-path-grid { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); gap: clamp(32px, 6vw, 96px); align-items: center; }
.ip1-path .hx-h2 em { display: block; }
.ip1-rail { position: relative; list-style: none; margin: 0; padding: 0 0 0 54px; display: grid; gap: 14px; }
.ip1-rail-line { position: absolute; left: 17px; top: 18px; bottom: 18px; width: 2px; background: rgba(252,247,235,.12); border-radius: 2px; }
.ip1-rail-line i { position: absolute; inset: 0; display: block; background: linear-gradient(var(--intigris-coral), #ffb08f); transform-origin: top; transform: scaleY(0); border-radius: 2px; box-shadow: 0 0 14px rgba(255,95,54,.6); }
.ip1-step { position: relative; }
.ip1-node { position: absolute; left: -54px; top: 22px; display: grid; place-items: center; width: 36px; height: 36px; border-radius: 50%; background: var(--hx-night); border: 1px solid rgba(252,247,235,.25); color: #fff; transition: background .6s ease, border-color .6s ease, box-shadow .6s ease; }
.ip1-node i { width: 8px; height: 8px; border-radius: 50%; background: rgba(252,247,235,.4); transition: background .6s ease; }
.ip1-node svg { width: 17px; height: 17px; }
.ip1-step.on .ip1-node { background: var(--intigris-coral); border-color: var(--intigris-coral); }
.ip1-step.now .ip1-node { box-shadow: 0 0 0 8px rgba(255,95,54,.18); }
.ip1-step.now .ip1-node i { background: #fff; }
.ip1-card { padding: 22px 26px; border-radius: 22px; background: rgba(252,247,235,.04); border: 1px solid rgba(252,247,235,.08); opacity: .42; transform: translateX(10px); transition: opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1), background .7s ease, border-color .7s ease; }
.ip1-step.on .ip1-card { opacity: 1; transform: none; }
.ip1-step.now .ip1-card { background: rgba(252,247,235,.09); border-color: rgba(255,95,54,.45); }
.ip1-card h3 { margin: 6px 0 6px; font-size: clamp(22px, 2vw, 28px); font-weight: 500; letter-spacing: -.02em; color: #fcf7eb; }
.ip1-card p { margin: 0; color: rgba(252,247,235,.72); font-size: 16px; line-height: 1.55; max-width: 52ch; }
.ip1-m { font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-coral); }
.ip1-link { display: inline-flex; gap: 8px; margin-top: 12px; color: #fcf7eb; font-weight: 500; font-size: 15px; text-decoration: underline; text-decoration-color: rgba(255,95,54,.7); text-underline-offset: 5px; }
.ip1-link:hover { text-decoration-color: #fcf7eb; }
@media (max-width: 899px) { .ip1-path-grid { grid-template-columns: 1fr; } }

/* plans: title on two rows */
.ip1-plans .hx-head { max-width: none; } .ip1-plans .hx-h2 em { display: block; }

/* workplace + lead */
.ip1-wp { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(24px, 5vw, 80px); align-items: end; margin-bottom: clamp(36px, 4vw, 56px); }
.ip1-wp .hx-head { margin-bottom: 0; }
.ip1-wp ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ip1-wp li { display: flex; align-items: center; gap: 14px; padding: 14px 18px; border-radius: 16px; background: #fff; border: 1px solid rgba(42,23,8,.08); font-weight: 500; color: var(--hx-ink); }
.ip1-wp li span { flex: none; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: var(--intigris-coral); color: #fff; }
.ip1-wp li svg { width: 16px; height: 16px; }
@media (max-width: 899px) { .ip1-wp { grid-template-columns: 1fr; } }
`;
