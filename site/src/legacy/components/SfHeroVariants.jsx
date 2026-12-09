/* Salesforce view of the home hero: TEMP design variations ?sfh=1..8 (Bing 2026-12-09).
   The switcher and 'Smarten up your <word>' stay in Hero.jsx (HeroCinematic); these only swap the background
   layer (SfBg) and the block on the right (SfSide). No switch = the current coral + call-centre photo + glass stats.
     1 · our office, duotone: the real Asterweg 71 team photo, warm and dark; stats as a vertical column
     2 · clouds: soft cream cloud shapes drifting over coral; the Salesforce products float as chips
     3 · dark editorial: dark, a coral glow that follows the mouse, a giant outlined 'Salesforce'; Summit badge + stats
     4 · cream minimal: light page, dark headline, an arch-shaped office photo with stat pills
     5 · bento: a 2x2 of photo, two stat tiles and a rating tile
     6 · live CRM: an opportunity card whose stages advance to Closed Won, plus a Field Service toast
     7 · word-matched: a card that changes with the rotating word (what we do for Sales, Field Service, ...)
     8 · split screen: coral on the left, a tall office photo filling the right half
     9 · as 1, the stats in one row under the headline; right: Summit Partner badge above the live CRM card (Bing)
     10 · as 9 without the CRM card: stats lower, the badge level with the first line of the title (Bing) */
import React from 'react';

const { useState, useEffect, useRef } = React;
const PH = (n) => '/assets/photos/office/' + n + '.webp';

/* ?sfh=n, read after mount so the server render stays the default */
export function useSfVariant() {
  const [v, setV] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(window.location.search).get('sfh'); if (n >= 1 && n <= 10) setV(n); }, []);
  return v;
}

const STATS = (tx) => [
  ['15+', tx('Years Salesforce partner', 'Jaar Salesforce-partner')],
  ['300+', tx('Projects completed', 'Projecten opgeleverd')],
  ['4.5', tx('Customer satisfaction', 'Klanttevredenheid'), true],
];
const Num = ({ n, star }) => <b>{n}{star && <><i aria-hidden="true">★</i><small>/5</small></>}</b>;

/* ---------- background layers ---------- */
export function SfBg({ v }) {
  const ref = useRef(null);
  /* 3: the coral light follows the mouse with a soft lag, as in the AI hero */
  useEffect(() => {
    if (v !== 3) return undefined;
    const sec = ref.current && ref.current.parentElement;
    if (!sec || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined;
    const cur = { x: 80, y: 20 }, to = { x: 80, y: 20 };
    let raf = 0;
    const tick = () => { cur.x += (to.x - cur.x) * .06; cur.y += (to.y - cur.y) * .06; sec.style.setProperty('--sx', cur.x + '%'); sec.style.setProperty('--sy', cur.y + '%'); raf = Math.abs(to.x - cur.x) + Math.abs(to.y - cur.y) > .05 ? requestAnimationFrame(tick) : 0; };
    const move = (e) => { const r = sec.getBoundingClientRect(); to.x = (e.clientX - r.left) / r.width * 100; to.y = (e.clientY - r.top) / r.height * 100; if (!raf) raf = requestAnimationFrame(tick); };
    const leave = () => { to.x = 80; to.y = 20; if (!raf) raf = requestAnimationFrame(tick); };
    sec.addEventListener('pointermove', move); sec.addEventListener('pointerleave', leave);
    return () => { sec.removeEventListener('pointermove', move); sec.removeEventListener('pointerleave', leave); cancelAnimationFrame(raf); };
  }, [v]);
  return (
    <div ref={ref} className="sfb" aria-hidden="true">
      {(v === 1 || v >= 9) && <><img src={PH('asterweg-office-team')} alt="" className="sfb1-ph" /><span className="sfb1-tint" /></>}
      {v === 2 && <>{[0, 1, 2, 3, 4].map((i) => <span key={i} className={'sfb2-cloud c' + i} />)}</>}
      {v === 3 && <><span className="sfb3-glow" /><span className="sfb3-word">salesforce</span></>}
      {v === 4 && <span className="sfb4-dots" />}
      {v === 8 && <div className="sfb8-ph"><img src={PH('asterweg-office-desks')} alt="" /></div>}
    </div>
  );
}

/* ---------- the block on the right ---------- */
const PRODUCTS = (tx) => ['Sales Cloud', 'Service Cloud', 'Field Service', 'Data Cloud', 'Agentforce', tx('Integrations', 'Integraties')];
const WORDCARD = (tx) => [
  [tx('One view of every customer', 'Eén beeld van elke klant'), tx('Sales, service and field work on one platform, set up for how you work.', 'Sales, service en buitendienst op één platform, ingericht op hoe jij werkt.'), 'Salesforce'],
  [tx('A pipeline you can trust', 'Een pipeline waar je op kunt bouwen'), tx('Sales Cloud with clear stages, forecasts and follow-ups that happen.', 'Sales Cloud met heldere fases, forecasts en opvolging die echt gebeurt.'), 'Sales Cloud'],
  [tx('The right engineer, first time right', 'De juiste monteur, in één keer goed'), tx('Planning, routes and work orders in Field Service and FieldBuddy.', 'Planning, routes en werkbonnen in Field Service en FieldBuddy.'), 'Field Service'],
  [tx('Your ERP talks to Salesforce', 'Je ERP praat met Salesforce'), tx('Orders, stock and invoices flow both ways, without retyping.', 'Orders, voorraad en facturen stromen twee kanten op, zonder overtypen.'), tx('Integrations', 'Integraties')],
  [tx('One source of truth', 'Eén bron van waarheid'), tx('Data Cloud brings your systems together into one clean customer profile.', 'Data Cloud brengt je systemen samen in één schoon klantprofiel.'), 'Data Cloud'],
  [tx('Every case answered faster', 'Elke vraag sneller beantwoord'), tx('Service Cloud routes cases to the right person, with the full history.', 'Service Cloud stuurt vragen naar de juiste persoon, met de hele historie.'), 'Service Cloud'],
  [tx('Agents that do the work', 'Agents die het werk doen'), tx('Agentforce on your own Salesforce data, with a person where it matters.', 'Agentforce op je eigen Salesforce-data, met een mens waar het telt.'), 'Agentforce'],
];
const STAGES = (tx) => [tx('Prospecting', 'Prospectie'), tx('Proposal', 'Voorstel'), tx('Negotiation', 'Onderhandeling'), 'Closed Won'];

function CrmCard({ tx }) {
  const S = STAGES(tx);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(S.length - 1); return undefined; }
    const t = setTimeout(() => setN((k) => (k + 1) % (S.length + 2)), n >= S.length - 1 ? 3200 : 1500);
    return () => clearTimeout(t);
  }, [n]);
  const s = Math.min(n, S.length - 1);
  const won = s === S.length - 1;
  return (
    <div className="sfs6">
      <div className="sfs6-card">
        <div className="sfs6-top"><span className="sfs6-ico">☁</span><div><small>{tx('Opportunity', 'Opportunity')}</small><b>Van Dijk BV · {tx('service contract', 'servicecontract')}</b></div></div>
        <ol className="sfs6-path">{S.map((x, i) => <li key={x} className={(i < s ? 'done' : '') + (i === s ? ' on' : '') + (won && i === s ? ' won' : '')}>{x}</li>)}</ol>
        <div className="sfs6-rows">
          <span><em>{tx('Next step', 'Volgende stap')}</em><b>{won ? tx('Kick-off planned', 'Kick-off gepland') : tx('Follow up on proposal', 'Voorstel opvolgen')}</b></span>
          <span><em>{tx('Owner', 'Eigenaar')}</em><b>{tx('Account manager', 'Accountmanager')}</b></span>
        </div>
      </div>
      <div className={'sfs6-toast' + (won ? ' in' : '')}><i>✓</i><div><small>Field Service</small><b>{tx('First appointment booked · Tue 10:00', 'Eerste afspraak ingepland · di 10:00')}</b></div></div>
    </div>
  );
}

/* 9, 10: the three stats in one row under the headline */
export function SfStatsRow({ tx, low = false }) {
  return <div className={'sfr' + (low ? ' sfr--low' : '')}>{STATS(tx).map(([n, l, star]) => <div key={l}><Num n={n} star={star} /><span>{l}</span></div>)}</div>;
}

/* 10: the Summit badge, right-aligned and centred on the title's first line (measured, so it follows any screen size) */
export function SfBadge({ tx }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return undefined;
    const place = () => {
      const box = el.parentElement, h1 = box && box.querySelector('h1');
      const line = h1 && h1.querySelector('.hero-line-mask');
      if (!line) return;
      const b = box.getBoundingClientRect(), r = line.getBoundingClientRect();
      el.style.top = (r.top - b.top + r.height / 2 - el.offsetHeight / 2) + 'px';
    };
    place();
    const t = setTimeout(place, 900); /* after the title's rise-in */
    window.addEventListener('resize', place);
    return () => { clearTimeout(t); window.removeEventListener('resize', place); };
  }, []);
  return <img ref={ref} className="sfb10-badge" src="/assets/salesforce-summit-partner.webp" alt={tx('Salesforce Summit Partner', 'Salesforce Summit Partner')} />;
}

export function SfSide({ v, tx, idx = 0 }) {
  const S = STATS(tx);
  if (v === 1 || v === 3) return (
    <div className={'sfs-col sfs-col--' + v}>
      {v === 3 && <img className="sfs3-badge" src="/assets/salesforce-summit-partner.webp" alt={tx('Salesforce Summit Partner', 'Salesforce Summit Partner')} />}
      {S.map(([n, l, star]) => <div key={l} className="sfs-col-row"><Num n={n} star={star} /><span>{l}</span></div>)}
    </div>
  );
  if (v === 2) return (
    <div className="sfs2" aria-label={PRODUCTS(tx).join(', ')}>
      {PRODUCTS(tx).map((p, i) => <span key={p} style={{ '--i': i }}><i aria-hidden="true">☁</i>{p}</span>)}
      <div className="sfs2-stats">{S.map(([n, l, star]) => <div key={l}><Num n={n} star={star} /><small>{l}</small></div>)}</div>
    </div>
  );
  if (v === 4) return (
    <div className="sfs4">
      <div className="sfs4-arch"><img src={PH('asterweg-office-open')} alt={tx('Our office at Asterweg 71', 'Ons kantoor aan de Asterweg 71')} /></div>
      <div className="sfs4-pills">{S.map(([n, l, star]) => <span key={l}><Num n={n} star={star} />{l}</span>)}</div>
    </div>
  );
  if (v === 5) return (
    <div className="sfs5">
      <div className="sfs5-ph"><img src={PH('asterweg-office-team')} alt={tx('The Intigris team in our meeting room', 'Het Intigris-team in onze vergaderruimte')} /></div>
      {S.map(([n, l, star], i) => <div key={l} className={'sfs5-t t' + i}><Num n={n} star={star} /><span>{l}</span></div>)}
    </div>
  );
  if (v === 6) return <CrmCard tx={tx} />;
  if (v === 9) return (
    <div className="sfs9">
      <img className="sfs9-badge" src="/assets/salesforce-summit-partner.webp" alt={tx('Salesforce Summit Partner', 'Salesforce Summit Partner')} />
      <CrmCard tx={tx} />
    </div>
  );
  if (v === 7) {
    const W = WORDCARD(tx);
    return (
      <div className="sfs7" aria-live="polite">
        {W.map(([h, p, tag], i) => (
          <div key={i} className={'sfs7-card' + (i === idx % W.length ? ' on' : '')} aria-hidden={i !== idx % W.length}>
            <span className="sfs7-tag">{tag}</span><b>{h}</b><p>{p}</p>
            <div className="sfs7-bar">{W.map((_, k) => <i key={k} className={k === idx % W.length ? 'on' : ''} />)}</div>
          </div>
        ))}
      </div>
    );
  }
  return null; /* 8 keeps the existing glass stats (rendered by Hero.jsx) */
}

export const SF_HERO_CSS = `
/* shared: a variant replaces the inline coral; layers sit under the content */
.sf-hero.sfv { background: linear-gradient(90deg, #ff9166 0%, var(--intigris-coral) 44%, var(--intigris-coral-700) 80%, #9e300d 100%); }
.sfb { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
.sfb img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.sfs-col, .sfs2, .sfs4, .sfs5, .sfs6, .sfs7 { animation: sfIn .9s .3s cubic-bezier(.22,.61,.36,1) both; }
@keyframes sfIn { from { opacity: 0; transform: translateY(18px); } }
.sfs-col-row b, .sfs2-stats b, .sfs4-pills b, .sfs5-t b { font-weight: 500; letter-spacing: -.03em; }
.sfv b i { font-style: normal; color: var(--intigris-coral); font-size: .5em; margin-left: 4px; vertical-align: .35em; }
.sfv b small { font-size: .55em; opacity: .55; font-weight: 400; }
/* 1 · office duotone */
.sf-hero.sfv1 { background: #2a1405; }
.sfb1-ph { object-position: 70% 55%; filter: grayscale(1) contrast(1.05); mix-blend-mode: luminosity; opacity: .55; }
.sfb1-tint { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(64,35,1,.96) 0%, rgba(120,45,10,.82) 38%, rgba(255,95,54,.45) 75%, rgba(255,95,54,.3) 100%); mix-blend-mode: normal; }
.sfs-col { display: grid; gap: 0; justify-self: end; width: 100%; max-width: 300px; }
.sfs-col-row { display: grid; gap: 4px; padding: 18px 0; border-top: 1px solid rgba(252,247,235,.28); color: #fcf7eb; }
.sfs-col-row:last-child { border-bottom: 1px solid rgba(252,247,235,.28); }
.sfs-col-row b { font-size: clamp(40px, 3.6vw, 54px); line-height: 1; }
.sfs-col-row span { font-size: 13.5px; color: rgba(252,247,235,.75); }
/* 2 · clouds */
.sfb2-cloud { position: absolute; border-radius: 999px; background: radial-gradient(closest-side, rgba(255,240,228,.55), rgba(255,240,228,0)); filter: blur(6px); animation: sfDrift 26s ease-in-out infinite alternate; }
.sfb2-cloud.c0 { width: 620px; height: 260px; right: -80px; top: 12%; }
.sfb2-cloud.c1 { width: 420px; height: 180px; right: 22%; top: 46%; animation-duration: 32s; }
.sfb2-cloud.c2 { width: 340px; height: 150px; right: 4%; bottom: 6%; animation-duration: 22s; }
.sfb2-cloud.c3 { width: 300px; height: 120px; left: 38%; top: 6%; opacity: .6; animation-duration: 36s; }
.sfb2-cloud.c4 { width: 520px; height: 200px; left: -120px; bottom: -40px; opacity: .5; animation-duration: 40s; }
@keyframes sfDrift { to { transform: translateX(-60px) translateY(10px); } }
.sfs2 { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 10px; max-width: 460px; justify-self: end; }
.sfs2 > span { display: inline-flex; align-items: center; gap: 8px; padding: 11px 18px; border-radius: 999px; background: #fcf7eb; color: var(--intigris-dark-brown); font-size: 15px; font-weight: 500; box-shadow: 0 18px 34px -18px rgba(64,35,1,.55); animation: sfBob 5s ease-in-out infinite; animation-delay: calc(var(--i) * -.8s); }
.sfs2 > span i { font-style: normal; color: #0b8ad8; }
@keyframes sfBob { 50% { transform: translateY(-6px); } }
.sfs2-stats { display: flex; gap: 22px; width: 100%; justify-content: flex-end; margin-top: 18px; color: #fcf7eb; }
.sfs2-stats div { display: grid; }
.sfs2-stats b { font-size: 30px; line-height: 1; }
.sfs2-stats small { font-size: 12px; opacity: .85; }
/* 3 · dark editorial */
.sf-hero.sfv3 { background: #120a04; }
.sfb3-glow { position: absolute; inset: 0; background: radial-gradient(55% 65% at var(--sx, 80%) var(--sy, 20%), rgba(255,95,54,.38), transparent 62%), radial-gradient(45% 55% at 0% 100%, rgba(255,95,54,.14), transparent 60%); }
.sfb3-word { position: absolute; left: 50%; bottom: -.18em; transform: translateX(-50%); font-size: clamp(120px, 19vw, 300px); font-weight: 500; letter-spacing: -.06em; line-height: 1; white-space: nowrap; color: transparent; -webkit-text-stroke: 1.2px rgba(252,247,235,.1); }
.sfv3 .hero-line span[style*="--intigris-coral"] { }
.sfs-col--3 { max-width: 280px; }
.sfs3-badge { width: 120px; height: auto; margin-bottom: 18px; filter: drop-shadow(0 10px 24px rgba(0,0,0,.5)); }
/* 4 · cream minimal */
.sf-hero.sfv4 { background: var(--intigris-off-white, #fcf7eb); }
.sfv4 .display-stack { color: var(--intigris-dark-brown) !important; }
.sfb4-dots { position: absolute; inset: 0; background-image: radial-gradient(rgba(64,35,1,.12) 1px, transparent 1.4px); background-size: 22px 22px; -webkit-mask-image: linear-gradient(90deg, transparent 30%, #000 80%); mask-image: linear-gradient(90deg, transparent 30%, #000 80%); }
.sfs4 { position: relative; justify-self: end; width: 100%; max-width: 400px; }
.sfs4-arch { position: relative; aspect-ratio: 4 / 5; border-radius: 999px 999px 28px 28px; overflow: hidden; background: var(--intigris-coral); box-shadow: 0 40px 80px -40px rgba(64,35,1,.55); }
.sfs4-arch img { width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%; }
.sfs4-pills { position: absolute; left: -48px; bottom: 28px; display: grid; gap: 8px; }
.sfs4-pills span { display: inline-flex; align-items: baseline; gap: 10px; justify-self: start; padding: 10px 16px; border-radius: 999px; background: #fff; color: var(--intigris-dark-brown); font-size: 13px; box-shadow: 0 16px 34px -16px rgba(64,35,1,.45); }
.sfs4-pills b { font-size: 22px; color: var(--intigris-coral); }
/* 5 · bento */
.sfs5 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; justify-self: end; width: 100%; max-width: 460px; }
.sfs5-ph { grid-column: 1 / -1; aspect-ratio: 16 / 9; border-radius: 22px; overflow: hidden; position: relative; box-shadow: 0 30px 60px -36px rgba(64,35,1,.7); }
.sfs5-ph img { width: 100%; height: 100%; object-fit: cover; object-position: 80% 60%; }
.sfs5-t { display: grid; gap: 4px; padding: 16px 18px; border-radius: 20px; }
.sfs5-t b { font-size: 36px; line-height: 1; }
.sfs5-t span { font-size: 12.5px; }
.sfs5-t.t0 { background: #fcf7eb; color: var(--intigris-dark-brown); }
.sfs5-t.t1 { background: var(--intigris-dark-brown); color: #fcf7eb; }
.sfs5-t.t2 { grid-column: 1 / -1; grid-template-columns: auto 1fr; align-items: center; gap: 14px; background: rgba(252,247,235,.16); border: 1px solid rgba(252,247,235,.35); color: #fcf7eb; -webkit-backdrop-filter: blur(14px); backdrop-filter: blur(14px); }
/* 6 · live CRM */
.sfs6 { position: relative; justify-self: end; width: 100%; max-width: 440px; padding-bottom: 46px; }
.sfs6-card { padding: 20px; border-radius: 22px; background: #fff; color: #181818; box-shadow: 0 40px 80px -36px rgba(64,35,1,.75); font-family: inherit; }
.sfs6-top { display: flex; gap: 12px; align-items: center; }
.sfs6-ico { display: grid; place-items: center; width: 38px; height: 38px; border-radius: 10px; background: #0b8ad8; color: #fff; font-size: 20px; }
.sfs6-top small { display: block; font-size: 11px; letter-spacing: .06em; text-transform: uppercase; color: #706e6b; }
.sfs6-top b { font-size: 16px; font-weight: 600; }
.sfs6-path { list-style: none; margin: 18px 0 16px; padding: 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 3px; }
.sfs6-path li { padding: 9px 6px; text-align: center; font-size: 11.5px; font-weight: 600; color: #706e6b; background: #eef1f6; clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%, 8px 50%); transition: background .4s ease, color .4s ease; }
.sfs6-path li:first-child { clip-path: polygon(0 0, calc(100% - 8px) 0, 100% 50%, calc(100% - 8px) 100%, 0 100%); border-radius: 8px 0 0 8px; }
.sfs6-path li.done { background: #d4e8f8; color: #0b5cab; }
.sfs6-path li.on { background: #0b5cab; color: #fff; }
.sfs6-path li.won { background: #2e844a; }
.sfs6-rows { display: grid; gap: 8px; }
.sfs6-rows span { display: flex; justify-content: space-between; gap: 12px; padding: 10px 12px; border-radius: 10px; background: #f6f7f9; font-size: 13px; }
.sfs6-rows em { font-style: normal; color: #706e6b; }
.sfs6-toast { position: absolute; right: -18px; bottom: 0; display: flex; gap: 12px; align-items: center; padding: 12px 16px; border-radius: 16px; background: var(--intigris-dark-brown); color: #fcf7eb; box-shadow: 0 24px 44px -20px rgba(0,0,0,.6); opacity: 0; transform: translateY(12px); transition: opacity .5s ease, transform .5s cubic-bezier(.22,.61,.36,1); }
.sfs6-toast.in { opacity: 1; transform: none; }
.sfs6-toast i { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; background: #2e844a; font-style: normal; font-size: 14px; }
.sfs6-toast small { display: block; font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; opacity: .65; }
.sfs6-toast b { font-size: 13.5px; font-weight: 500; }
/* 7 · word-matched card */
.sfs7 { position: relative; justify-self: end; width: 100%; max-width: 420px; min-height: 212px; }
.sfs7-card { position: absolute; inset: 0; display: grid; align-content: start; gap: 10px; padding: 26px; border-radius: 26px; background: rgba(252,247,235,.95); color: var(--intigris-dark-brown); box-shadow: 0 40px 80px -40px rgba(64,35,1,.7); opacity: 0; transform: translateY(14px) scale(.98); transition: opacity .6s ease, transform .7s cubic-bezier(.22,.61,.36,1); }
.sfs7-card.on { opacity: 1; transform: none; }
.sfs7-tag { justify-self: start; padding: 6px 12px; border-radius: 999px; background: #0b8ad8; color: #fff; font-size: 12px; font-weight: 600; }
.sfs7-card b { font-size: clamp(26px, 2.4vw, 34px); font-weight: 500; letter-spacing: -.03em; line-height: 1.05; }
.sfs7-card p { margin: 0; font-size: 15px; line-height: 1.5; color: rgba(64,35,1,.72); }
.sfs7-bar { display: flex; gap: 5px; margin-top: 8px; }
.sfs7-bar i { flex: 1; height: 3px; border-radius: 3px; background: rgba(64,35,1,.12); }
.sfs7-bar i.on { background: var(--intigris-coral); }
/* 9 · office duotone, stats row under the headline, badge + CRM card on the right */
.sf-hero.sfv9 { background: #2a1405; }
.sfr { display: flex; align-items: stretch; margin-top: clamp(28px, 4vh, 44px); color: #fcf7eb; animation: sfIn .9s .4s cubic-bezier(.22,.61,.36,1) both; }
.sfr > div { display: grid; gap: 4px; padding: 0 clamp(18px, 2.4vw, 34px); border-left: 1px solid rgba(252,247,235,.35); }
.sfr > div:first-child { padding-left: 0; border-left: 0; }
.sfr b { font-size: clamp(32px, 3vw, 44px); font-weight: 500; letter-spacing: -.03em; line-height: 1; }
.sfr span { font-size: 13.5px; color: rgba(252,247,235,.78); }
.sfs9 { display: flex; flex-direction: column; align-items: flex-end; gap: 18px; justify-self: end; width: 100%; max-width: 420px; animation: sfIn .9s .3s cubic-bezier(.22,.61,.36,1) both; }
.sfs9-badge { width: 112px; height: auto; filter: drop-shadow(0 12px 26px rgba(0,0,0,.5)); }
.sfs9 .sfs6 { animation: none; max-width: none; }
@media (max-width: 620px) { .sfr > div { padding: 0 12px; } .sfr b { font-size: 26px; } .sfr span { font-size: 11.5px; } .sfs9 { align-items: flex-start; } .sfs9-badge { width: 88px; } }
/* 10 · as 9, no card: the stats lower, the badge level with the title's first line */
.sf-hero.sfv10 { background: #2a1405; }
.sfv10 .hero-cine-top { position: relative; }
.sfr.sfr--low { margin-top: clamp(56px, 9vh, 104px); }
.sfb10-badge { position: absolute; right: 0; top: 0; width: 112px; height: auto; filter: drop-shadow(0 12px 26px rgba(0,0,0,.5)); animation: sfIn .9s .3s cubic-bezier(.22,.61,.36,1) both; }
@media (max-width: 860px) { .sfb10-badge { width: 80px; } }
/* stars on coral: cream instead of coral */
.sfs2-stats b i, .sfs5-t.t2 b i { color: #fcf7eb; }
/* 4 on cream: the transparent header and the switcher go dark while this variation is shown */
body:has(.sfv4) header a:not(.header-cta-cine), body:has(.sfv4) header button:not(.header-cta-cine) { color: var(--intigris-dark-brown) !important; }
body:has(.sfv4) header img[src*="logo-off-white"] { content: url(/assets/logo-dark-brown.png); }
body:has(.sfv4) header [class*="lang"], body:has(.sfv4) header a[href="#"] { border-color: rgba(64,35,1,.2) !important; }
.sfv4 .mode-opt:not(.is-active) { color: var(--intigris-dark-brown) !important; text-shadow: none !important; }
.sfv4 .mode-toggle { background: rgba(64,35,1,.06) !important; border-color: rgba(64,35,1,.14) !important; }
/* 8 · split screen */
.sfb8-ph { position: absolute; top: 0; bottom: 0; right: 0; width: 44%; border-radius: 0 0 clamp(24px, 4vw, 56px) clamp(56px, 7vw, 110px); overflow: hidden; }
.sfb8-ph img { object-position: 45% 50%; }
.sfb8-ph::after { content: ''; position: absolute; inset: 0; background: linear-gradient(0deg, rgba(64,35,1,.55), transparent 45%); }
@media (max-width: 860px) {
  .sfs-col, .sfs2, .sfs4, .sfs5, .sfs6, .sfs7 { justify-self: start; }
  .sfs2 { justify-content: flex-start; } .sfs2-stats { justify-content: flex-start; }
  .sfs4 { max-width: 300px; } .sfs4-pills { left: auto; right: -12px; }
  .sfs6-toast { right: 0; }
  .sfb8-ph { width: 100%; top: auto; height: 38%; border-radius: 0 0 clamp(24px, 4vw, 56px) clamp(24px, 4vw, 56px); opacity: .9; }
  .sfb3-word { font-size: 34vw; }
}
@media (prefers-reduced-motion: reduce) { .sfr, .sfs9, .sfb2-cloud, .sfs2 > span, .sfs-col, .sfs2, .sfs4, .sfs5, .sfs6, .sfs7 { animation: none; } }
`;
