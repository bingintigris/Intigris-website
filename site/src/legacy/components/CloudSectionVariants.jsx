/* ==================================================================== */
/*  TEMP (Bing 2026-12-09): product-page template, round 1.             */
/*  Three designs each for the Sales Cloud sections below the hero:     */
/*    ?w=1..6 What it is (4-6 = round 2) ?sh=1..3 Six steps ?st=1..3 Stop */
/*  Data-driven (same props as the V3 sections), so the picked design   */
/*  can become the template for every product page.                     */
/* ==================================================================== */
import React from 'react';
import { win } from '../../lib/env.js';
import { tx } from '../../lib/i18n.js';
import { CkHead } from './CloudKit.jsx';
import { SS_STEPS, Illo, SC_SHOWCASE_CSS } from './SalesShowcase.jsx';

const { useState, useEffect, useRef } = React;
const PH = (n) => `/assets/photos/office/${n}.webp`;
const pad = (i) => String(i + 1).padStart(2, '0');
const reduced = () => !!(win.matchMedia && win.matchMedia('(prefers-reduced-motion: reduce)').matches);

export function useV(key, max = 3) {
  const [v, setV] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(win.location.search).get(key); if (n >= 1 && n <= max) setV(n); }, []);
  return v;
}

/* adds .is-in to children with [data-in] once they scroll into view */
function useInView(ref) {
  useEffect(() => {
    const root = ref.current; if (!root) return undefined;
    const els = root.querySelectorAll('[data-in]');
    if (reduced() || !('IntersectionObserver' in win)) { els.forEach((e) => e.classList.add('is-in')); return undefined; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
}

/* ---------------- What it is ---------------- */
/* round 2 (Bing 2026-12-09: none of W1-W3) -> W4-W6 */
const W_ICONS = [
  <path key="0" d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8c.8-3.4 3.6-5.5 7-5.5s6.2 2.1 7 5.5" />,
  <path key="1" d="M4 5h16l-6 7.5V19l-4-2v-4.5L4 5Z" />,
  <path key="2" d="M13 3 5 13.5h6L10 21l8-10.5h-6L13 3Z" />,
  <path key="3" d="M5 20V11m5 9V5m5 15v-7m5 7V8" />,
  <path key="4" d="M5 19 19 5m0 0h-9m9 0v9" />,
];
const WIcon = ({ i }) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{W_ICONS[i % W_ICONS.length]}</svg>;
const W5_PHOTOS = ['asterweg-office-team', 'asterweg-office-desks', 'asterweg-office-open'];

export function WhatItIsV({ v, head, label, benefits }) {
  const ref = useRef(null);
  useInView(ref);
  /* W5: active benefit, auto-advances every 5s, pauses on hover */
  const [wa, setWa] = useState(0);
  const [wp, setWp] = useState(false);
  useEffect(() => {
    if (v !== 5 || wp || reduced()) return undefined;
    const t = setTimeout(() => setWa((x) => (x + 1) % benefits.length), 5000);
    return () => clearTimeout(t);
  }, [v, wa, wp]);

  if (v === 4) return (
    <section className="ck-section sv-w4" ref={ref}>
      <div className="container-wide">
        <CkHead {...head} />
        <div className="sv-w4-stage">
          <ul className="sv-w4-col sv-w4-col--l">
            {benefits.slice(0, 2).map((b, i) => (
              <li key={i} data-in style={{ '--d': (i * 0.08) + 's' }}><i>{pad(i)}</i><b>{b.t}</b><span>{b.d}</span></li>
            ))}
          </ul>
          <div className="sv-w4-screen" data-in>
            <div className="sv-w4-label">{label}</div>
            <Illo kind="account" />
          </div>
          <ul className="sv-w4-col sv-w4-col--r">
            {benefits.slice(2).map((b, i) => (
              <li key={i} data-in style={{ '--d': ((i + 2) * 0.08) + 's' }}><i>{pad(i + 2)}</i><b>{b.t}</b><span>{b.d}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: SC_SHOWCASE_CSS }} />
    </section>
  );
  if (v === 5) {
    const b = benefits[wa];
    return (
      <section className="ck-section sv-w5" ref={ref}>
        <div className="container-wide sv-w5-grid" onMouseEnter={() => setWp(true)} onMouseLeave={() => setWp(false)}>
          <div>
            <CkHead {...head} />
            <div className="sv-w5-label">{label}</div>
            <ul className="sv-w5-list">
              {benefits.map((x, i) => (
                <li key={i}>
                  <button type="button" className={i === wa ? 'on' : ''} aria-pressed={i === wa} onClick={() => setWa(i)} onMouseEnter={() => setWa(i)}>
                    <i>{pad(i)}</i><b>{x.t}</b><span className="sv-w5-arrow" aria-hidden>→</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <figure className="sv-w5-photo">
            {W5_PHOTOS.map((p, k) => <img key={p} src={PH(p)} alt="" loading="lazy" className={k === wa % W5_PHOTOS.length ? 'on' : ''} />)}
            <figcaption key={'c' + wa}>
              <i>{pad(wa)} / {pad(benefits.length - 1)}</i>
              <b>{b.t}</b>
              <p>{b.d}</p>
              {!wp && !reduced() && <span className="sv-w5-bar" key={'b' + wa} />}
            </figcaption>
          </figure>
        </div>
      </section>
    );
  }
  if (v === 6) return (
    <section className="ck-section sv-w6" ref={ref}>
      <div className="container-wide">
        <CkHead {...head} />
        <figure className="sv-w6-photo"><img src={PH('asterweg-office-open')} alt="" loading="lazy" /><figcaption>{label}</figcaption></figure>
        <ul className="sv-w6-dock">
          {benefits.map((b, i) => (
            <li key={i} data-in style={{ '--d': (i * 0.07) + 's' }}>
              <span className="sv-w6-ico"><WIcon i={i} /></span>
              <b>{b.t}</b><span>{b.d}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
  if (v === 1) return (
    <section className="ck-section sv-w1" ref={ref}>
      <div className="container-wide">
        <CkHead {...head} />
        <div className="sv-w1-grid">
          <figure className="sv-w1-photo" data-in><img src={PH('asterweg-office-team')} alt="" loading="lazy" /><figcaption>{label}</figcaption></figure>
          {benefits.map((b, i) => (
            <div key={i} className={'sv-w1-tile sv-w1-t' + i} data-in style={{ '--d': (i * 0.07) + 's' }}>
              <i>{pad(i)}</i><b>{b.t}</b><span>{b.d}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
  if (v === 2) return (
    <section className="ck-section sv-w2" ref={ref}>
      <div className="container-wide sv-w2-grid">
        <div className="sv-w2-side">
          <CkHead {...head} />
          <figure className="sv-w2-photo"><img src={PH('asterweg-office-desks')} alt="" loading="lazy" /></figure>
        </div>
        <div>
          <div className="sv-w2-label">{label}</div>
          <ol className="sv-w2-list">
            {benefits.map((b, i) => (
              <li key={i} data-in><i>{pad(i)}</i><div><b>{b.t}</b><p>{b.d}</p></div></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
  return (
    <section className="sv-w3" ref={ref}>
      <figure className="sv-w3-photo"><img src={PH('asterweg-office-open')} alt="" loading="lazy" /><span /></figure>
      <div className="sv-w3-body">
        <CkHead {...head} />
        <div className="sv-w3-label">{label}</div>
        <ul className="sv-w3-list">
          {benefits.map((b, i) => (
            <li key={i} data-in style={{ '--d': (i * 0.06) + 's' }}><span className="sv-w3-tick" aria-hidden>✓</span><div><b>{b.t}</b><p>{b.d}</p></div></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------------- Six steps ---------------- */
function useAuto(n, ms = 6000) {
  const [a, setA] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused || reduced()) return undefined; const t = setTimeout(() => setA((x) => (x + 1) % n), ms); return () => clearTimeout(t); }, [a, paused]);
  return { a, setA, paused, pause: () => setPaused(true), play: () => setPaused(false) };
}

const Detail = ({ s, cls }) => (
  <div className={cls} key={'d' + s.num}>
    <h3>{s.title}</h3>
    <p>{s.body}</p>
    <ul>{s.points.map((p, j) => <li key={j}>{p}</li>)}</ul>
  </div>
);

export function StepsV({ v, head }) {
  const steps = SS_STEPS();
  const p = useAuto(steps.length);
  const s = steps[p.a];
  const ref = useRef(null);
  /* 3: the step whose block is in the middle of the screen becomes active */
  const [sa, setSa] = useState(0);
  useEffect(() => {
    if (v !== 3 || !ref.current || !('IntersectionObserver' in win)) return undefined;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setSa(+e.target.dataset.i); }), { rootMargin: '-45% 0px -45% 0px' });
    ref.current.querySelectorAll('.sv-s3-step').forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [v]);

  if (v === 1) return (
    <section id="how" className="ck-section ck-section--dark sv-s1">
      <div className="container-wide">
        <CkHead {...head} />
        <div onMouseEnter={p.pause} onMouseLeave={p.play}>
          <div className="sv-s1-track" role="tablist">
            {steps.map((st, i) => (
              <button key={st.num} type="button" role="tab" aria-selected={i === p.a} className={i === p.a ? 'on' : i < p.a ? 'done' : ''} onClick={() => p.setA(i)}>
                <span className="sv-s1-dot">{st.num}</span><span className="sv-s1-t">{st.title}</span>
                {i === p.a && <span className={'sv-s1-bar' + (p.paused ? ' is-paused' : '')} key={'b' + p.a} />}
              </button>
            ))}
          </div>
          <div className="sv-s1-stage">
            <Detail s={s} cls="sv-s1-detail" />
            <div className="sv-s1-screen" key={s.num}><Illo kind={s.illo} /></div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: SC_SHOWCASE_CSS }} />
    </section>
  );
  if (v === 2) return (
    <section id="how" className="ck-section sv-s2">
      <div className="container-wide">
        <CkHead {...head} />
        <div onMouseEnter={p.pause} onMouseLeave={p.play}>
          <div className="sv-s2-pills" role="tablist">
            {steps.map((st, i) => (
              <button key={st.num} type="button" role="tab" aria-selected={i === p.a} className={i === p.a ? 'on' : ''} onClick={() => p.setA(i)}>
                <i>{st.num}</i>{st.title}
              </button>
            ))}
          </div>
          <div className="sv-s2-stage">
            <Detail s={s} cls="sv-s2-detail" />
            <div className="sv-s2-screen" key={s.num}><Illo kind={s.illo} /></div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: SC_SHOWCASE_CSS }} />
    </section>
  );
  return (
    <section id="how" className="ck-section sv-s3">
      <div className="container-wide">
        <CkHead {...head} lede={tx('Scroll through the six steps and see each one in Salesforce.', 'Scroll door de zes stappen en zie elke stap in Salesforce.')} />
        <div className="sv-s3-grid" ref={ref}>
          <div className="sv-s3-steps">
            {steps.map((st, i) => (
              <div key={st.num} className={'sv-s3-step' + (i === sa ? ' on' : '')} data-i={i}>
                <i>{st.num}</i>
                <Detail s={st} cls="sv-s3-detail" />
                <div className="sv-s3-inline"><Illo kind={st.illo} /></div>
              </div>
            ))}
          </div>
          <div className="sv-s3-sticky">
            <div className="sv-s3-screen" key={sa}><Illo kind={steps[sa].illo} /></div>
            <div className="sv-s3-prog" aria-hidden>{steps.map((st, i) => <span key={i} className={i <= sa ? 'on' : ''} />)}</div>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: SC_SHOWCASE_CSS }} />
    </section>
  );
}

/* ---------------- Stop … statement ---------------- */
export function StatementV({ v, lead, words }) {
  const ref = useRef(null);
  useInView(ref);
  const [i, setI] = useState(0);
  useEffect(() => {
    if (v !== 2 || reduced()) return undefined;
    const t = setTimeout(() => setI((x) => (x + 1) % words.length), 3600);
    return () => clearTimeout(t);
  }, [v, i]);
  if (v === 1) return (
    <section className="sv-t1" ref={ref}>
      <div className="container-wide">
        {words.map((w, k) => (
          <div key={k} className="sv-t1-row" data-in style={{ '--d': (k * 0.08) + 's' }}>
            <h3><span>{lead}</span> {w.w}</h3><p>{w.d}</p>
          </div>
        ))}
      </div>
    </section>
  );
  if (v === 2) {
    const w = words[i];
    return (
      <section className="sv-t2">
        <div className="container-wide">
          <h3 className="sv-t2-line" aria-live="polite"><span>{lead}</span> <em key={'w' + i}>{w.w}<s aria-hidden /></em></h3>
          <p className="sv-t2-out" key={'o' + i}>→ {w.d}</p>
          <div className="sv-t2-dots" aria-hidden>{words.map((x, k) => <button key={k} type="button" tabIndex={-1} className={k === i ? 'on' : ''} onClick={() => setI(k)} />)}</div>
        </div>
      </section>
    );
  }
  const run = [...words, ...words];
  return (
    <section className="sv-t3" ref={ref}>
      <div className="sv-t3-marq" aria-hidden>
        <div className="sv-t3-track">{run.map((w, k) => <span key={k} className={k % 2 ? 'o' : ''}>{lead} {w.w}</span>)}</div>
      </div>
      <div className="container-wide sv-t3-grid">
        {words.map((w, k) => <div key={k} data-in style={{ '--d': (k * 0.08) + 's' }}><b>{lead} {w.w}</b><p>{w.d}</p></div>)}
      </div>
    </section>
  );
}

export const CLOUD_VARIANTS_CSS = `
/* shared reveal */
[data-in] { opacity: 0; transform: translateY(22px); transition: opacity .7s cubic-bezier(.22,.61,.36,1) var(--d, 0s), transform .7s cubic-bezier(.22,.61,.36,1) var(--d, 0s); }
[data-in].is-in { opacity: 1; transform: none; }

/* W1 · bento */
.sv-w1-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 14px; margin-top: clamp(32px, 4vw, 52px); }
.sv-w1-photo { grid-column: 1 / 3; grid-row: 1 / 3; margin: 0; position: relative; border-radius: 28px; overflow: hidden; min-height: 380px; }
.sv-w1-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.sv-w1-photo figcaption { position: absolute; left: 18px; bottom: 18px; padding: 8px 14px; border-radius: 999px; background: rgba(252,247,235,.92); color: var(--intigris-dark-brown); font-size: 13px; font-weight: 600; backdrop-filter: blur(6px); }
.sv-w1-tile { display: flex; flex-direction: column; gap: 8px; padding: 24px; border-radius: 24px; background: #fff; border: 1px solid rgba(64,35,1,.08); }
.sv-w1-tile i { font-style: normal; font-size: 12px; font-weight: 600; letter-spacing: .1em; color: var(--intigris-coral); margin-bottom: auto; padding-bottom: 18px; }
.sv-w1-tile b { font-size: clamp(19px, 1.6vw, 23px); font-weight: 500; letter-spacing: -.02em; color: var(--intigris-dark-brown); }
.sv-w1-tile span { font-size: 14.5px; line-height: 1.5; color: rgba(64,35,1,.68); }
.sv-w1-t0 { grid-column: 3 / 5; background: var(--intigris-coral); border-color: transparent; }
.sv-w1-t0 i, .sv-w1-t0 b { color: #fcf7eb; } .sv-w1-t0 span { color: rgba(252,247,235,.88); }
.sv-w1-t3 { grid-column: 1 / 3; } .sv-w1-t4 { grid-column: 3 / 5; background: var(--intigris-dark-brown); }
.sv-w1-t4 b { color: #fcf7eb; } .sv-w1-t4 span { color: rgba(252,247,235,.75); }
@media (max-width: 860px) { .sv-w1-grid { grid-template-columns: 1fr; } .sv-w1-grid > * { grid-column: auto !important; grid-row: auto !important; } .sv-w1-photo { min-height: 260px; } }

/* W2 · sticky editorial */
.sv-w2-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr); gap: clamp(40px, 6vw, 96px); align-items: start; }
.sv-w2-side { position: sticky; top: 110px; }
.sv-w2-photo { margin: 32px 0 0; border-radius: 28px; overflow: hidden; aspect-ratio: 4 / 3; }
.sv-w2-photo img { width: 100%; height: 100%; object-fit: cover; }
.sv-w2-label { font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--intigris-coral); padding-bottom: 14px; border-bottom: 1px solid rgba(64,35,1,.15); }
.sv-w2-list { list-style: none; margin: 0; padding: 0; }
.sv-w2-list li { display: grid; grid-template-columns: 72px 1fr; gap: 12px; padding: clamp(24px, 3vw, 40px) 0; border-bottom: 1px solid rgba(64,35,1,.15); }
.sv-w2-list i { font-style: normal; font-size: clamp(28px, 2.6vw, 40px); font-weight: 500; letter-spacing: -.03em; color: var(--intigris-coral); line-height: 1; }
.sv-w2-list b { display: block; font-size: clamp(24px, 2.4vw, 34px); font-weight: 500; letter-spacing: -.025em; line-height: 1.1; color: var(--intigris-dark-brown); }
.sv-w2-list p { margin: 10px 0 0; font-size: 16px; line-height: 1.55; color: rgba(64,35,1,.7); max-width: 46ch; }
@media (max-width: 860px) { .sv-w2-grid { grid-template-columns: 1fr; } .sv-w2-side { position: static; } .sv-w2-list li { grid-template-columns: 48px 1fr; } }

/* W3 · dark brown with coral-toned office photo */
.sv-w3 .ck-h2, .sv-s1 .ck-h2 { color: #fcf7eb; } .sv-w3 .ck-h2 span, .sv-s1 .ck-h2 span { color: var(--intigris-coral); }
.sv-w3 .eyebrow, .sv-s1 .eyebrow { color: rgba(252,247,235,.7); } .sv-w3 .ck-lede, .sv-s1 .ck-lede { color: rgba(252,247,235,.75); }
.sv-w3 { display: grid; grid-template-columns: minmax(0, .9fr) minmax(0, 1.1fr); background: var(--intigris-dark-brown); color: #fcf7eb; }
.sv-w3-photo { margin: 0; position: relative; min-height: 640px; overflow: hidden; border-radius: 0 40px 40px 0; }
.sv-w3-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; filter: grayscale(1) contrast(1.05); }
.sv-w3-photo span { position: absolute; inset: 0; background: linear-gradient(160deg, rgba(255,95,54,.75), rgba(120,45,10,.65)); mix-blend-mode: multiply; }
.sv-w3-body { padding: clamp(64px, 8vw, 120px) clamp(24px, 6vw, 104px); }
.sv-w3-label { margin-top: 34px; font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--intigris-coral); }
.sv-w3-list { list-style: none; margin: 16px 0 0; padding: 0; display: grid; gap: 22px; }
.sv-w3-list li { display: grid; grid-template-columns: 36px 1fr; gap: 16px; }
.sv-w3-tick { width: 36px; height: 36px; border-radius: 11px; background: var(--intigris-coral); color: #fcf7eb; display: grid; place-items: center; font-size: 16px; font-weight: 700; }
.sv-w3-list b { font-size: clamp(19px, 1.7vw, 23px); font-weight: 500; letter-spacing: -.02em; }
.sv-w3-list p { margin: 4px 0 0; font-size: 15px; line-height: 1.5; color: rgba(252,247,235,.7); }
@media (max-width: 860px) { .sv-w3 { grid-template-columns: 1fr; } .sv-w3-photo { min-height: 280px; border-radius: 0 0 32px 32px; } }

/* W4 · product-led: benefits as callouts around a live Salesforce account screen */
.sv-w4-stage { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr) minmax(0, 1fr); gap: clamp(20px, 2.6vw, 40px); align-items: center; margin-top: clamp(36px, 4vw, 60px); }
.sv-w4-col { list-style: none; margin: 0; padding: 0; display: grid; gap: clamp(22px, 2.6vw, 36px); }
.sv-w4-col li { position: relative; display: grid; gap: 6px; }
.sv-w4-col i { font-style: normal; justify-self: start; padding: 4px 10px; border-radius: 999px; background: rgba(255,95,54,.12); color: var(--intigris-coral); font-size: 11.5px; font-weight: 700; letter-spacing: .08em; }
.sv-w4-col b { font-size: clamp(18px, 1.5vw, 21px); font-weight: 500; letter-spacing: -.018em; line-height: 1.2; color: var(--intigris-dark-brown); }
.sv-w4-col span { font-size: 14.5px; line-height: 1.5; color: rgba(64,35,1,.66); }
.sv-w4-col--l { text-align: right; } .sv-w4-col--l i { justify-self: end; }
.sv-w4-col li::after { content: ''; position: absolute; top: 12px; width: clamp(12px, 1.6vw, 26px); height: 1.5px; background: var(--intigris-coral); }
.sv-w4-col li::before { content: ''; position: absolute; top: 9px; width: 8px; height: 8px; border-radius: 50%; background: var(--intigris-coral); }
.sv-w4-col--l li::after { right: calc(-1 * clamp(20px, 2.6vw, 40px)); } .sv-w4-col--l li::before { right: calc(-1 * clamp(20px, 2.6vw, 40px) - 4px); }
.sv-w4-col--r li::after { left: calc(-1 * clamp(20px, 2.6vw, 40px)); } .sv-w4-col--r li::before { left: calc(-1 * clamp(20px, 2.6vw, 40px) - 4px); }
.sv-w4-screen { position: relative; padding: clamp(14px, 1.6vw, 22px); border-radius: 28px; background: var(--intigris-coral); box-shadow: 0 50px 90px -50px rgba(120,45,10,.7); color: #181818; min-width: 0; overflow: hidden; }
.sv-w4-screen .sf { max-width: none; width: 100%; }
.sv-w4-label { margin: 0 0 12px 4px; font-size: 11.5px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; color: #fcf7eb; }
@media (max-width: 960px) { .sv-w4-stage { grid-template-columns: 1fr; } .sv-w4-screen { order: -1; } .sv-w4-col--l { text-align: left; } .sv-w4-col--l i { justify-self: start; } .sv-w4-col li::before, .sv-w4-col li::after { display: none; } }

/* W5 · interactive: big benefit titles left, office photo with the explanation right */
.sv-w5-grid { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: clamp(32px, 5vw, 88px); align-items: stretch; }
.sv-w5-label { margin-top: clamp(28px, 3vw, 40px); font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--intigris-coral); }
.sv-w5-list { list-style: none; margin: 10px 0 0; padding: 0; }
.sv-w5-list button { all: unset; box-sizing: border-box; cursor: pointer; width: 100%; display: grid; grid-template-columns: 44px 1fr 24px; align-items: center; gap: 8px; padding: clamp(14px, 1.5vw, 20px) 0; border-bottom: 1px solid rgba(64,35,1,.14); color: rgba(64,35,1,.38); transition: color .3s; }
.sv-w5-list li:first-child button { border-top: 1px solid rgba(64,35,1,.14); }
.sv-w5-list button:hover, .sv-w5-list button.on { color: var(--intigris-dark-brown); }
.sv-w5-list button:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.sv-w5-list i { font-style: normal; font-size: 12px; font-weight: 600; letter-spacing: .1em; }
.sv-w5-list button.on i { color: var(--intigris-coral); }
.sv-w5-list b { font-size: clamp(22px, 2.2vw, 32px); font-weight: 500; letter-spacing: -.025em; line-height: 1.1; }
.sv-w5-arrow { color: var(--intigris-coral); opacity: 0; transform: translateX(-8px); transition: opacity .3s, transform .3s; font-size: 20px; }
.sv-w5-list button.on .sv-w5-arrow { opacity: 1; transform: none; }
.sv-w5-photo { position: relative; margin: 0; min-height: 520px; border-radius: 32px; overflow: hidden; background: var(--intigris-dark-brown); }
.sv-w5-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0; transform: scale(1.06); transition: opacity .8s, transform 6s linear; }
.sv-w5-photo img.on { opacity: 1; transform: scale(1); }
.sv-w5-photo figcaption { position: absolute; left: 18px; right: 18px; bottom: 18px; overflow: hidden; padding: 22px 24px 24px; border-radius: 22px; background: rgba(252,247,235,.95); backdrop-filter: blur(8px); color: var(--intigris-dark-brown); animation: svIn .5s cubic-bezier(.22,.61,.36,1) both; }
.sv-w5-photo figcaption i { font-style: normal; font-size: 12px; font-weight: 600; letter-spacing: .1em; color: var(--intigris-coral); }
.sv-w5-photo figcaption b { display: block; margin-top: 8px; font-size: clamp(20px, 1.8vw, 26px); font-weight: 500; letter-spacing: -.02em; }
.sv-w5-photo figcaption p { margin: 8px 0 0; font-size: 15.5px; line-height: 1.5; color: rgba(64,35,1,.72); }
.sv-w5-bar { position: absolute; left: 0; right: 0; bottom: 0; height: 3px; background: var(--intigris-coral); transform-origin: left; animation: svBar 5s linear both; }
@media (max-width: 860px) { .sv-w5-grid { grid-template-columns: 1fr; } .sv-w5-photo { min-height: 420px; } }

/* W6 · wide office photo with a white dock of five benefits overlapping it */
.sv-w6-photo { position: relative; margin: clamp(32px, 4vw, 52px) 0 0; border-radius: 32px; overflow: hidden; aspect-ratio: 21 / 8; }
.sv-w6-photo img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.sv-w6-photo::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(64,35,1,0) 40%, rgba(64,35,1,.45)); }
.sv-w6-photo figcaption { position: absolute; z-index: 1; left: 24px; top: 24px; padding: 8px 14px; border-radius: 999px; background: var(--intigris-coral); color: #fcf7eb; font-size: 13px; font-weight: 600; }
.sv-w6-dock { list-style: none; position: relative; z-index: 1; margin: calc(-1 * clamp(56px, 7vw, 110px)) clamp(12px, 2.4vw, 40px) 0; padding: clamp(10px, 1.2vw, 16px); display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); background: #fff; border-radius: 28px; box-shadow: 0 40px 80px -50px rgba(64,35,1,.55); }
.sv-w6-dock li { display: flex; flex-direction: column; gap: 8px; padding: clamp(16px, 1.8vw, 26px); border-left: 1px solid rgba(64,35,1,.1); }
.sv-w6-dock li:first-child { border-left: 0; }
.sv-w6-ico { display: grid; place-items: center; width: 46px; height: 46px; margin-bottom: 10px; border-radius: 14px; background: rgba(255,95,54,.1); color: var(--intigris-coral); transition: background .25s, color .25s, transform .25s; }
.sv-w6-dock li:hover .sv-w6-ico { background: var(--intigris-coral); color: #fcf7eb; transform: translateY(-3px); }
.sv-w6-dock b { font-size: clamp(17px, 1.35vw, 20px); font-weight: 500; letter-spacing: -.018em; line-height: 1.2; color: var(--intigris-dark-brown); }
.sv-w6-dock span { font-size: 14px; line-height: 1.5; color: rgba(64,35,1,.66); }
@media (max-width: 1100px) { .sv-w6-dock { grid-template-columns: repeat(2, minmax(0, 1fr)); } .sv-w6-dock li { border-left: 0; border-top: 1px solid rgba(64,35,1,.1); } .sv-w6-dock li:nth-child(-n+2) { border-top: 0; } }
@media (max-width: 640px) { .sv-w6-photo { aspect-ratio: 4 / 3; } .sv-w6-dock { grid-template-columns: 1fr; margin-left: 0; margin-right: 0; } .sv-w6-dock li:nth-child(2) { border-top: 1px solid rgba(64,35,1,.1); } }

/* shared step detail */
.sv-s1-detail h3, .sv-s2-detail h3, .sv-s3-detail h3 { margin: 0; font-size: clamp(26px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.025em; line-height: 1.08; }
.sv-s1-detail p, .sv-s2-detail p, .sv-s3-detail p { margin: 14px 0 0; font-size: 16px; line-height: 1.55; max-width: 44ch; }
.sv-s1-detail ul, .sv-s2-detail ul, .sv-s3-detail ul { list-style: none; margin: 18px 0 0; padding: 0; display: grid; gap: 8px; font-size: 14.5px; }
.sv-s1-detail li::before, .sv-s2-detail li::before, .sv-s3-detail li::before { content: '✓'; margin-right: 10px; color: var(--intigris-coral); font-weight: 700; }
.sv-s1-detail, .sv-s2-detail { animation: svIn .5s cubic-bezier(.22,.61,.36,1) both; }
.sv-s1-screen, .sv-s2-screen, .sv-s3-screen { animation: svIn .6s .08s cubic-bezier(.22,.61,.36,1) both; }
@keyframes svIn { from { opacity: 0; transform: translateY(14px); } }

/* phones: grid children may shrink, the Salesforce screens scale down inside their frame */
.sv-s1-stage > *, .sv-s2-stage > *, .sv-s3-grid > *, .sv-s3-step > * { min-width: 0; }
.sv-s1-screen, .sv-s2-screen, .sv-s3-screen, .sv-s3-inline { overflow: hidden; }

/* SH1 · dark, horizontal step track with a progress bar */
.sv-s1-track { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); margin-top: clamp(36px, 4vw, 56px); border-top: 1px solid rgba(252,247,235,.18); }
.sv-s1-track button { all: unset; cursor: pointer; position: relative; display: grid; gap: 10px; padding: 20px 14px 22px 0; color: rgba(252,247,235,.5); transition: color .25s; }
.sv-s1-track button:hover, .sv-s1-track button.done { color: rgba(252,247,235,.8); }
.sv-s1-track button.on { color: #fcf7eb; }
.sv-s1-track button:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.sv-s1-dot { font-size: 12px; font-weight: 600; letter-spacing: .1em; color: var(--intigris-coral); }
.sv-s1-t { font-size: 16px; font-weight: 500; line-height: 1.25; }
.sv-s1-bar { position: absolute; left: 0; right: 14px; top: -1px; height: 2px; background: var(--intigris-coral); transform-origin: left; animation: svBar 6s linear both; }
.sv-s1-bar.is-paused { animation-play-state: paused; }
@keyframes svBar { from { transform: scaleX(0); } }
.sv-s1-stage { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 80px); align-items: center; margin-top: clamp(28px, 3vw, 44px); }
.sv-s1-detail h3 { color: #fcf7eb; } .sv-s1-detail p { color: rgba(252,247,235,.75); } .sv-s1-detail ul { color: #fcf7eb; }
.sv-s1-screen { border-radius: 22px; padding: 14px; background: rgba(252,247,235,.06); border: 1px solid rgba(252,247,235,.12); box-shadow: 0 40px 80px -40px rgba(0,0,0,.7); color: #181818; }
@media (max-width: 960px) { .sv-s1-track { grid-template-columns: repeat(3, minmax(0, 1fr)); } .sv-s1-stage { grid-template-columns: 1fr; } }

/* SH2 · step pills above a coral stage */
.sv-s2-pills { display: flex; flex-wrap: wrap; gap: 8px; margin-top: clamp(32px, 4vw, 48px); }
.sv-s2-pills button { all: unset; cursor: pointer; display: inline-flex; align-items: center; gap: 10px; padding: 11px 18px 11px 12px; border-radius: 999px; border: 1px solid rgba(64,35,1,.15); background: #fff; font-size: 15px; font-weight: 500; color: var(--intigris-dark-brown); transition: background .25s, color .25s, border-color .25s; }
.sv-s2-pills button i { font-style: normal; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: rgba(255,95,54,.12); color: var(--intigris-coral); font-size: 11.5px; font-weight: 700; }
.sv-s2-pills button:hover:not(.on) { border-color: var(--intigris-coral); }
.sv-s2-pills button.on { background: var(--intigris-dark-brown); border-color: var(--intigris-dark-brown); color: #fcf7eb; }
.sv-s2-pills button.on i { background: var(--intigris-coral); color: #fcf7eb; }
.sv-s2-pills button:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.sv-s2-stage { display: grid; grid-template-columns: minmax(0, .75fr) minmax(0, 1.25fr); gap: clamp(28px, 4vw, 64px); align-items: center; margin-top: 18px; padding: clamp(28px, 4vw, 56px); border-radius: 36px; background: var(--intigris-coral); color: #fcf7eb; overflow: hidden; }
.sv-s2-detail h3 { color: #fcf7eb; } .sv-s2-detail p { color: rgba(252,247,235,.9); } .sv-s2-detail li::before { color: var(--intigris-dark-brown); }
.sv-s2-screen { border-radius: 18px; box-shadow: 0 40px 70px -30px rgba(64,35,1,.6); color: #181818; transform: rotate(-1deg); }
@media (max-width: 960px) { .sv-s2-stage { grid-template-columns: 1fr; } .sv-s2-screen { transform: none; } }

/* SH3 · scroll story with a pinned screen */
.sv-s3-grid { display: grid; grid-template-columns: minmax(0, .8fr) minmax(0, 1.2fr); gap: clamp(32px, 5vw, 80px); margin-top: clamp(24px, 3vw, 40px); }
.sv-s3-step { min-height: 62vh; display: flex; flex-direction: column; justify-content: center; gap: 12px; opacity: .3; transition: opacity .4s; }
.sv-s3-step.on { opacity: 1; }
.sv-s3-step > i { font-style: normal; font-size: 13px; font-weight: 600; letter-spacing: .1em; color: var(--intigris-coral); }
.sv-s3-detail p { color: rgba(64,35,1,.7); }
.sv-s3-inline { display: none; }
.sv-s3-sticky { position: sticky; top: calc(50vh - 260px); align-self: start; height: max-content; }
.sv-s3-screen { border-radius: 22px; padding: 14px; background: #fff; border: 1px solid rgba(64,35,1,.08); box-shadow: 0 40px 80px -46px rgba(64,35,1,.5); color: #181818; }
.sv-s3-prog { display: flex; gap: 6px; margin-top: 16px; }
.sv-s3-prog span { flex: 1; height: 3px; border-radius: 3px; background: rgba(64,35,1,.12); transition: background .3s; }
.sv-s3-prog span.on { background: var(--intigris-coral); }
@media (max-width: 960px) { .sv-s3-grid { grid-template-columns: 1fr; } .sv-s3-sticky { display: none; } .sv-s3-step { min-height: 0; opacity: 1; padding: 28px 0; border-top: 1px solid rgba(64,35,1,.12); } .sv-s3-inline { display: block; margin-top: 14px; color: #181818; } }

/* ST1 · four 'Stop …' lines stacked on coral */
.sv-t1 { background: var(--intigris-coral); color: var(--intigris-dark-brown); padding: clamp(56px, 7vw, 104px) 0; }
.sv-t1-row { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: 24px; align-items: center; padding: clamp(14px, 1.6vw, 22px) 0; border-bottom: 1px solid rgba(64,35,1,.2); }
.sv-t1-row:first-child { border-top: 1px solid rgba(64,35,1,.2); }
.sv-t1-row h3 { margin: 0; font-size: clamp(40px, 6vw, 92px); font-weight: 500; letter-spacing: -.04em; line-height: 1; color: #fcf7eb; }
.sv-t1-row h3 span { color: var(--intigris-dark-brown); }
.sv-t1-row p { margin: 0; font-size: clamp(15px, 1.25vw, 18px); line-height: 1.45; max-width: 34ch; justify-self: end; }
@media (max-width: 760px) { .sv-t1-row { grid-template-columns: 1fr; } .sv-t1-row p { justify-self: start; } }

/* ST2 · dark, the word struck through in coral and replaced by the outcome */
.sv-t2 { background: var(--intigris-dark-brown); color: #fcf7eb; padding: clamp(72px, 9vw, 132px) 0; text-align: center; }
.sv-t2-line { margin: 0; font-size: clamp(48px, 8vw, 128px); font-weight: 500; letter-spacing: -.045em; line-height: 1; }
.sv-t2-line span { color: rgba(252,247,235,.55); }
.sv-t2-line em { position: relative; font-style: italic; color: #fcf7eb; display: inline-block; animation: svWord .6s cubic-bezier(.22,.61,.36,1) both; }
.sv-t2-line s { position: absolute; left: -2%; right: -2%; top: 54%; height: .08em; background: var(--intigris-coral); border-radius: 99px; transform-origin: left; animation: svStrike .55s 1.1s cubic-bezier(.65,0,.35,1) both; }
@keyframes svWord { from { opacity: 0; transform: translateY(.3em); } }
@keyframes svStrike { from { transform: scaleX(0); } }
.sv-t2-out { margin: 26px auto 0; font-size: clamp(18px, 1.7vw, 24px); color: var(--intigris-coral); max-width: 40ch; animation: svWord .6s 1.5s cubic-bezier(.22,.61,.36,1) both; }
.sv-t2-dots { display: flex; justify-content: center; gap: 8px; margin-top: 34px; }
.sv-t2-dots button { all: unset; cursor: pointer; width: 28px; height: 3px; border-radius: 3px; background: rgba(252,247,235,.25); }
.sv-t2-dots button.on { background: var(--intigris-coral); }

/* ST3 · big marquee + a row of outcomes */
.sv-t3 { background: var(--intigris-off-white); padding: clamp(48px, 6vw, 88px) 0; overflow: hidden; }
.sv-t3-marq { overflow: hidden; border-top: 1px solid rgba(64,35,1,.12); border-bottom: 1px solid rgba(64,35,1,.12); padding: clamp(10px, 1.4vw, 20px) 0; }
.sv-t3-track { display: flex; gap: .6em; width: max-content; font-size: clamp(56px, 8.5vw, 136px); font-weight: 500; letter-spacing: -.045em; line-height: 1.05; white-space: nowrap; animation: svMarq 34s linear infinite; }
.sv-t3-track span { color: var(--intigris-dark-brown); }
.sv-t3-track span.o { color: transparent; -webkit-text-stroke: 1.5px var(--intigris-coral); }
.sv-t3-track span::after { content: '✦'; color: var(--intigris-coral); -webkit-text-stroke: 0; font-size: .35em; vertical-align: .6em; margin-left: .6em; }
@keyframes svMarq { to { transform: translateX(-50%); } }
.sv-t3-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: clamp(20px, 3vw, 44px); margin-top: clamp(32px, 4vw, 52px); }
.sv-t3-grid b { display: block; font-size: 13px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; color: var(--intigris-coral); }
.sv-t3-grid p { margin: 10px 0 0; font-size: 17px; line-height: 1.45; color: var(--intigris-dark-brown); }
@media (max-width: 860px) { .sv-t3-grid { grid-template-columns: 1fr 1fr; } }
@media (prefers-reduced-motion: reduce) { .sv-t3-track { animation: none; } }
`;
