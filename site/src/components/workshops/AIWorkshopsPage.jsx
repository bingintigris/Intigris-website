/* ==================================================================== */
/*  AI workshops page (/ai-workshops, Bing 2026-12-08)                    */
/*  The Agentris workshops page (three packages, AI literacy, FAQ)       */
/*  rebuilt in the design of the AI home and the AI-ify scan page, with  */
/*  a live workshop-day card in the hero and an interactive prompt lab.  */
/*  No prices (agreed 19-11-2026), informal 'je' in Dutch.               */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { tx } from '../../lib/i18n.js';
import { useHeadingReveal } from '../../lib/headingReveal.js';
import { WsBolder } from './WsBolder.jsx';
import { WsQuieter } from './WsQuieter.jsx';
import { WsDayPage } from './WsDayPage.jsx';
import {
  Head, useGsap, useIn, spot, Arrow, reduced, scrollToId, NeuralCanvas, AGENT_SPOTS, AgentGlyph,
  HxStyles, AiFaq, SvList,
} from '../home/HomeAI.jsx';

/* ---------- 1 · hero: coral page hero + a live 'workshop day' agenda ---------- */
const DAY = () => [
  ['09:00', tx('What AI can and can’t do', 'Wat AI wel en niet kan')],
  ['09:45', tx('The right tool per task', 'De juiste tool per taak')],
  ['10:30', tx('Prompting essentials', 'Prompting essentials')],
  ['11:15', tx('AI Act Art. 4 & GDPR', 'AI Act art. 4 & AVG')],
  ['11:45', tx('Hands-on with your own tasks', 'Hands-on met je eigen taken')],
];
function WsDay() {
  const rows = DAY();
  const [n, setN] = useState(reduced() ? rows.length : 0);
  useEffect(() => {
    if (reduced()) return undefined;
    const t = setTimeout(() => setN((k) => (k >= rows.length + 1 ? 0 : k + 1)), n >= rows.length ? 3200 : 1500);
    return () => clearTimeout(t);
  }, [n]);
  const pct = Math.min(n / rows.length, 1) * 100;
  return (
    <div className="wh-card" aria-hidden="true">
      <div className="wh-top"><span className="hx-mono"><i />{tx('WORKSHOP · BASIC', 'WORKSHOP · BASIS')}</span><span className="hx-mono wh-n">{tx('½ DAY', '½ DAG')}</span></div>
      <div className="wh-bar"><i style={{ width: pct + '%' }} /></div>
      <ul>
        {rows.map(([time, t], i) => (
          <li key={time} className={i < n ? 'done' : i === n ? 'run' : ''}>
            <span className="hx-mono wh-time">{time}</span><b>{t}</b>
            <em>{i < n ? <span className="wh-ok">✓</span> : i === n ? <span className="wh-now hx-mono">{tx('now', 'nu')}</span> : ''}</em>
          </li>
        ))}
      </ul>
      <div className={'wh-rec' + (n >= rows.length ? ' on' : '')}><i>✓</i>{tx('AI literacy record: ready', 'AI-geletterdheidsdossier: klaar')}</div>
    </div>
  );
}
function WsHero({ onCta }) {
  const ref = useRef(null);
  useGsap(ref, ({ gsap }) => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.from('.hx-h1 .hx-line', { yPercent: 110, duration: 1, stagger: .12 })
      .from('.hx-scan-eyebrow', { y: 14, opacity: 0, duration: .6 }, .1)
      .from('.hx-hero-lede', { y: 22, opacity: 0, duration: .8 }, '-=.6')
      .from('.hx-hero-ctas .hx-btn', { y: 16, opacity: 0, duration: .7, stagger: .08 }, '-=.55')
      .from('.wh-facts li', { y: 12, opacity: 0, duration: .6, stagger: .06 }, .7)
      .from('.wh-card', { y: 28, opacity: 0, duration: 1 }, .35)
      .from('.hx-agent', { scale: 0, opacity: 0, duration: .7, stagger: .06, ease: 'back.out(2)' }, .5);
  });
  const toPk = (e) => { e.preventDefault(); scrollToId('ws-packages'); };
  return (
    <section className="hx-hero hx-hero--page wh" data-look="c" ref={ref}>
      <NeuralCanvas />
      <div className="hx-grid-bg" aria-hidden="true" />
      {AGENT_SPOTS.slice(0, 5).map(([x, y, sc], i) => (
        <span key={i} className={'hx-agent' + (i % 3 === 0 ? ' is-busy' : '')} aria-hidden="true"
          style={{ left: x + '%', top: y + '%', '--s': sc, '--d': (-i * 1.3) + 's' }}><AgentGlyph /><i /></span>
      ))}
      <div className="container-wide hx-hero-inner">
        <div className="hx-hero-copy">
          <span className="hx-eyebrow hx-scan-eyebrow"><i />{tx('WORKSHOPS · STEP 1 · LEARN', 'WORKSHOPS · STAP 1 · LEREN')}</span>
          <h1 className="hx-h1">
            <span className="hx-mask"><span className="hx-line">{tx('Get your team', 'Zet je team')}</span></span>
            <span className="hx-mask"><span className="hx-line">{tx('working with AI.', 'aan het werk met AI.')}</span></span>
          </h1>
          <p className="hx-hero-lede">{tx('Safe, practical and useful the next morning. Three packages, from AI basics to a tailored programme. On site or online via Google Meet, in Dutch or English.',
            'Veilig, praktisch en de volgende ochtend al bruikbaar. Drie pakketten, van AI-basiskennis tot een traject op maat. Op locatie of online via Google Meet, in het Nederlands of Engels.')}</p>
          <div className="hx-hero-ctas">
            <a className="hx-btn hx-btn--glow" href="#ws-packages" onClick={toPk}>{tx('Find your workshop', 'Vind je workshop')} <Arrow /></a>
            <button type="button" className="hx-btn hx-btn--ghost" onClick={onCta}>{tx('Plan a call', 'Plan een kennismaking')}</button>
          </div>
        </div>
        <div className="hx-hero-side">
          <WsDay />
          {/* Bing 2026-12-08: the four facts under the card, in the AI Solutions hero style (icon tile + text) */}
          <ul className="hx-checks wh-facts">
            <li><span className="hx-checks-ico"><People /></span>{tx('Up to 12 people', 'Max. 12 deelnemers')}</li>
            <li><span className="hx-checks-ico"><FiPlace /></span>{tx('On site or online', 'Op locatie of online')}</li>
            <li><span className="hx-checks-ico"><FiLang /></span>{tx('Dutch or English', 'Nederlands of Engels')}</li>
            <li><span className="hx-checks-ico"><FiShield /></span>{tx('AI Act Art. 4', 'AI Act art. 4')}</li>
          </ul>
        </div>
      </div>
      <HxStyles />
    </section>
  );
}

/* shared copy for the TEMP ?wv= variants (Bing 2026-12-08) */
const HERO = () => ({
  a: tx('Get your team', 'Zet je team'), b: tx('working with AI.', 'aan het werk met AI.'),
  lede: tx('Safe, practical and useful the next morning. Three packages, from AI basics to a tailored programme. On site or online via Google Meet, in Dutch or English.',
    'Veilig, praktisch en de volgende ochtend al bruikbaar. Drie pakketten, van AI-basiskennis tot een traject op maat. Op locatie of online via Google Meet, in het Nederlands of Engels.'),
  find: tx('Find your workshop', 'Vind je workshop'), call: tx('Plan a call', 'Plan een kennismaking'),
  facts: [tx('Up to 12 people', 'Max. 12 deelnemers'), tx('On site or online', 'Op locatie of online'), 'NL · EN', tx('AI Act Art. 4', 'AI Act art. 4')],
});
const LIT = () => ({
  a: tx('Make AI literacy', 'Maak AI-geletterdheid'), b: tx('demonstrable.', 'aantoonbaar.'),
  p1: tx('Organisations that use AI systems take measures to support the AI literacy of their staff (Art. 4 AI Act, as amended by Regulation (EU) 2026/1744). That includes business use of ChatGPT or Copilot.',
    'Organisaties die AI-systemen inzetten, nemen maatregelen om de AI-geletterdheid van hun medewerkers te ondersteunen (art. 4 AI Act, zoals gewijzigd bij Verordening (EU) 2026/1744). Dat geldt ook voor zakelijk gebruik van ChatGPT of Copilot.'),
  p2: tx('A certificate isn’t required, but recording what you do is wise. That’s why every workshop delivers a record for your own files.',
    'Een certificaat is niet vereist, maar vastleggen wat je doet is wel verstandig. Elke workshop levert daarom een dossier op voor je eigen administratie.'),
  fine: tx('The record supports your measures under Art. 4 AI Act; it is not an official certification or quality mark.', 'Het dossier ondersteunt je maatregelen onder art. 4 AI Act; het is geen officiële certificering of keurmerk.'),
  doc: tx('AI literacy record', 'AI-geletterdheidsdossier'), docSub: tx('included with every workshop', 'bij elke workshop inbegrepen'),
  rows: [tx('Programme and topics covered', 'Programma en behandelde onderwerpen'), tx('Attendance list', 'Presentielijst'), tx('Proof of attendance per employee', 'Bewijs van deelname per medewerker')],
  stamp: tx('Record complete', 'Dossier compleet'),
});

/* ---------- 2 · prompt lab: a taste of the workshop, click role / goal / format ---------- */
const LAB = () => ({
  base: tx('Write an email to a customer about a late delivery.', 'Schrijf een mail aan een klant over een late levering.'),
  chips: [
    { k: 'role', l: tx('Role', 'Rol'), t: tx('You are our customer service lead.', 'Je bent onze teamleider klantenservice.') },
    { k: 'goal', l: tx('Goal', 'Doel'), t: tx('Keep the customer and offer a new delivery date.', 'Behoud de klant en bied een nieuwe leverdatum aan.') },
    { k: 'format', l: tx('Format', 'Vorm'), t: tx('Max. 5 sentences, friendly, end with one clear next step.', 'Max. 5 zinnen, vriendelijk, sluit af met één duidelijke volgende stap.') },
  ],
  out: {
    open: [tx('Dear customer,', 'Geachte klant,'), tx('Hi Sanne, this is Mark, I lead our customer service.', 'Hoi Sanne, met Mark, ik leid onze klantenservice.')],
    body: [tx('There may be a delay with your order. We apologise for any inconvenience this may cause.', 'Er is mogelijk vertraging met je bestelling. Onze excuses voor het eventuele ongemak.'),
      tx('Your order is a week late, and that’s on us. It now arrives on Thursday, and the shipping is on us.', 'Je bestelling is een week te laat, en dat ligt bij ons. Hij komt nu donderdag, en de verzending is voor onze rekening.')],
    close: [tx('Kind regards, the team', 'Met vriendelijke groet, het team'), tx('Does Thursday work for you? Reply to this email and I’ll confirm it today.', 'Past donderdag? Antwoord op deze mail en ik bevestig het vandaag nog.')],
  },
  verdict: [tx('Generic', 'Algemeen'), tx('Better', 'Beter'), tx('Good', 'Goed'), tx('Ready to send', 'Klaar om te versturen')],
});
/* the lab's state: demo mode snaps the ingredients in one by one until someone clicks */
function useLab(inV, drive = true) {
  const L = LAB();
  const [on, setOn] = useState({ role: false, goal: false, format: false });
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!drive || !inV || manual || reduced()) return undefined;
    const order = ['role', 'goal', 'format'];
    const cnt = order.filter((k) => on[k]).length;
    const t = setTimeout(() => {
      if (cnt < 3) setOn((o) => ({ ...o, [order[cnt]]: true }));
      else setOn({ role: false, goal: false, format: false });
    }, cnt === 0 ? 1400 : cnt === 3 ? 3600 : 1700);
    return () => clearTimeout(t);
  }, [inV, manual, on, drive]);
  const flip = (k) => { setManual(true); setOn((o) => ({ ...o, [k]: !o[k] })); };
  const setCount = (n) => setOn({ role: n > 0, goal: n > 1, format: n > 2 });
  const count = Object.values(on).filter(Boolean).length;
  return { L, on, flip, count, score: 3 + count * 2, manual, setCount };
}

/* Bing 2026-12-08: on wide screens the lab stops while you scroll; Role, Goal and Format switch on one by one, then the page moves on.
   A click on an ingredient hands control to the visitor. */
function usePinnedLab(pinRef, inV) {
  const [pinned, setPinned] = useState(false);
  const lab = useLab(inV, !pinned);
  const manualRef = useRef(false); manualRef.current = lab.manual;
  const lastRef = useRef(-1);
  const setRef = useRef(lab.setCount); setRef.current = lab.setCount;
  useGsap(pinRef, ({ gsap, ScrollTrigger }) => {
    if (reduced()) return undefined;
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1000px) and (min-height: 700px)', () => {
      setPinned(true); lastRef.current = -1;
      const el = pinRef.current;
      const st = ScrollTrigger.create({
        trigger: el, start: () => (el.offsetHeight > window.innerHeight ? 'bottom bottom' : 'top top'), end: '+=120%', pin: true, pinSpacing: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (manualRef.current || lastRef.current === 3) return; /* Bing 2026-12-08: once complete, it stays complete */
          const q = self.progress, n = q > .78 ? 3 : q > .5 ? 2 : q > .22 ? 1 : 0; /* format at ~78%, then the page moves on shortly after */
          if (n !== lastRef.current) { lastRef.current = n; setRef.current(n); }
        },
      });
      return () => { st.kill(); setPinned(false); };
    });
    return () => mm.revert();
  });
  return lab;
}
function PromptLab() {
  const [ref, inV] = useIn(.35);
  const pinRef = useRef(null);
  const { L, on, flip, count, score } = usePinnedLab(pinRef, inV);
  return (
    <section id="ws-lab" className={'hx-sheet hx-dark pl' + (inV ? ' in' : '')} ref={pinRef}>
      <div className="container-wide" ref={ref}>
        <Head eyebrow={tx('A TASTE OF THE WORKSHOP', 'EEN VOORPROEFJE')} a={tx('Better prompts,', 'Betere prompts,')} b={tx('better work.', 'beter werk.')}
          lede={tx('Prompting essentials, one of the topics of the Basic workshop. Give AI a role, a goal and a format, and watch the answer change. Try it: click the ingredients.',
            'Prompting essentials, een van de onderwerpen van de Basis-workshop. Geef AI een rol, een doel en een vorm, en zie het antwoord veranderen. Probeer het: klik op de ingrediënten.')} />
        <div className="pl-lab">
          <div className="pl-in hx-spot" onPointerMove={spot}>
            <div className="pl-bar hx-mono"><span><i /><i /><i /></span>{tx('your prompt', 'jouw prompt')}</div>
            <p className="pl-prompt">
              {on.role && <mark className="pl-tok pl-tok--role">{L.chips[0].t}</mark>}{on.role && ' '}
              <span>{L.base}</span>
              {L.chips.slice(1).map((c) => on[c.k] && <React.Fragment key={c.k}>{' '}<mark className={'pl-tok pl-tok--' + c.k}>{c.t}</mark></React.Fragment>)}
              <i className="pl-caret" aria-hidden="true" />
            </p>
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
            <div className="pl-mail">
              <p key={'o' + on.role} className={on.role ? 'hit' : ''}>{L.out.open[on.role ? 1 : 0]}</p>
              <p key={'b' + on.goal} className={on.goal ? 'hit' : ''}>{L.out.body[on.goal ? 1 : 0]}</p>
              <p key={'c' + on.format} className={on.format ? 'hit' : ''}>{L.out.close[on.format ? 1 : 0]}</p>
            </div>
            <div className="pl-verdict hx-mono"><i />{L.verdict[count]}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 3 · the three workshops (no prices) ---------- */
const PKGS = () => [
  { k: 'basic', tone: 'paper', lvl: 1, tag: tx('Basic', 'Basis'), t: tx('AI Foundations & AI Literacy', 'AI-fundamenten & AI-geletterdheid'),
    facts: [tx('½ day · ± 4 hours', '½ dag · ± 4 uur'), tx('Up to 12 people', 'Max. 12 deelnemers')],
    li: [tx('Intake call (30 min) beforehand', 'Intakecall (30 min) vooraf'), tx('What LLMs and agents are, what AI can and can’t do', 'Wat LLM’s en agents zijn, wat AI wel en niet kan'),
      tx('The right tool per task: ChatGPT, Claude, Copilot, Gemini', 'De juiste tool per taak: ChatGPT, Claude, Copilot, Gemini'), tx('Prompting essentials', 'Prompting essentials'),
      tx('AI Act Art. 4: data & GDPR, hallucinations, AI policy', 'AI Act art. 4: data & AVG, hallucinaties, AI-beleid'), tx('Hands-on block with your own tasks (± 1 hour)', 'Hands-on oefenblok met eigen taken (± 1 uur)'),
      tx('AI literacy record', 'AI-geletterdheidsdossier'), tx('Slides, handout and prompt card', 'Slides, handout en promptkaart')],
    b: tx('Ask about Basic', 'Vraag Basis aan') },
  { k: 'adv', tone: 'coral', lvl: 2, badge: tx('Recommended', 'Aanbevolen'), tag: 'Advanced', t: tx('AI Process Automation', 'AI-procesautomatisering'),
    facts: [tx('1 day · ± 7 hours', '1 dag · ± 7 uur'), tx('Up to 12 people', 'Max. 12 deelnemers')],
    li: [tx('Everything in Basic', 'Alles uit Basis'), tx('Process analysis of 2–3 of your own processes, in advance', 'Procesanalyse vooraf van 2–3 eigen processen'),
      tx('Find opportunities for agents and automation together', 'Samen kansen vinden voor agents en automatisering'), tx('System-independent: from email to CRM and ERP', 'Systeemonafhankelijk: van mail tot CRM en ERP'),
      tx('You leave with a top-5 use-case roadmap with an impact/effort score', 'Oplevering: top-5 use-case-roadmap met impact/effort-score')],
    b: tx('Ask about Advanced', 'Vraag Advanced aan') },
  { k: 'custom', tone: 'night', lvl: 3, tag: tx('Custom', 'Op maat'), t: tx('Custom AI Programme', 'AI-traject op maat'),
    facts: [tx('Programme', 'Traject'), tx('Several teams', 'Meerdere teams')],
    li: [tx('A series of workshops per team or role', 'Reeks workshops per team of rol'), tx('Combined with the AI-ify scan', 'Gecombineerd met de AI-ify-scan'),
      tx('Your first use case live (proof of concept)', 'Eerste use case live (PoC)'), tx('Training AI champions', 'AI-champions opleiden'), tx('AI policy and your AI Act obligations', 'AI-beleid en invulling AI Act-verplichtingen')],
    b: tx('Discuss your programme', 'Bespreek je traject') },
];
const FiPlace = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.4" /></svg>;
const FiLang = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.4 2.4 3.4 5.3 3.4 8.5s-1 6.1-3.4 8.5c-2.4-2.4-3.4-5.3-3.4-8.5s1-6.1 3.4-8.5z" /></svg>;
const FiShield = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 5 6v5.4c0 4.3 3 7.9 7 9.4 4-1.5 7-5.1 7-9.4V6z" /><path d="m9 12 2.2 2.2L15.2 10" /></svg>;
const Clock = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>;
const People = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="9" r="3.2" /><path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6" /><circle cx="16.5" cy="8" r="2.6" /><path d="M15.5 13.2c2.6-.3 4.5 1.2 5 4" /></svg>;
/* the 'Recommended' badge: current pill, or a TEMP variant (?rb=1..4) */
const Star = () => <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1.6l1.9 3.9 4.3.6-3.1 3 .7 4.3L8 11.4l-3.8 2 .7-4.3-3.1-3 4.3-.6z" /></svg>;
function Badge({ v, t }) {
  if (v === 1) return <span className="rb-pill"><Star />{t}</span>;
  if (v === 2) return <span className="rb-tab">{t}</span>;
  if (v === 3) return <span className="rb-band"><Star />{t}</span>;
  if (v === 4) {
    const word = (t + ' · ').toUpperCase();
    return (
      <span className="rb-seal" aria-label={t}>
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <defs><path id="rbc" d="M50 50m-36 0a36 36 0 1 1 72 0a36 36 0 1 1 -72 0" /></defs>
          <g className="rb-spin"><text><textPath href="#rbc" textLength="224">{word + word}</textPath></text></g>
        </svg>
        <i><Star /></i>
      </span>
    );
  }
  return <span className="wp-badge hx-mono">{t}</span>;
}
function WsPackages({ onCta }) {
  /* TEMP (Bing 2026-12-08): ?rb=1..4 variants of the 'Recommended' badge */
  const [rb, setRb] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(location.search).get('rb'); if (n >= 1 && n <= 4) setRb(n); }, []);
  const [ref, inV] = useIn(.15);
  return (
    <section id="ws-packages" className={'hx-sheet hx-light wp' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head center eyebrow={tx('THE WORKSHOPS', 'DE WORKSHOPS')} a={tx('From the basics', 'Van de basis')} b={tx('to a full programme.', 'tot een heel traject.')}
          lede={tx('Three packages that build on each other. Max. 12 participants per group, can be extended to 20.', 'Drie pakketten die op elkaar voortbouwen. Max. 12 deelnemers per groep, uit te breiden tot 20.')} />
        <div className={'wp-grid' + (rb ? ' rb' + rb : '')}>
          {PKGS().map((p, i) => (
            <div key={p.k} className="wp-cell" style={{ '--i': i }}>
            {/* Bing 2026-12-08: badge on the card's top edge, right-aligned (outside the card so overflow doesn't clip it) */}
            {p.badge && <Badge v={rb} t={p.badge} />}
            <article className={'wp-card wp-card--' + p.tone + ' hx-spot'} style={{ '--i': i }} onPointerMove={spot}>
              <div className="wp-top">
                <span className="wp-lvl" aria-label={tx(`Level ${p.lvl} of 3`, `Niveau ${p.lvl} van 3`)}>{[1, 2, 3].map((x) => <i key={x} className={x <= p.lvl ? 'on' : ''} style={{ '--j': x }} />)}</span>
                <span className="hx-mono wp-tag">{p.tag}</span>
              </div>
              <h3>{p.t}</h3>
              <div className="wp-facts"><span><Clock />{p.facts[0]}</span><span><People />{p.facts[1]}</span></div>
              <SvList li={p.li} />
              <button type="button" className="wp-bar" onClick={onCta}><span>{p.b}</span><i><Arrow /></i></button>
            </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 4 · how a workshop works: three steps on a track ---------- */
const HOW = () => [
  { n: '01', t: tx('Intake call', 'Intakecall'), m: tx('30 min, beforehand', '30 min, vooraf'),
    d: tx('We tune the level and the examples to your team and the tools you already use. For Advanced, you send us 2–3 written-out processes.', 'We stemmen het niveau en de voorbeelden af op je team en de tools die je al gebruikt. Voor Advanced lever je 2–3 uitgeschreven processen aan.') },
  { n: '02', t: tx('The workshop', 'De workshop'), m: tx('½ day or 1 day', '½ dag of 1 dag'),
    d: tx('On site or online via Google Meet, in Dutch or English. On site has our preference: more interaction in the group.', 'Op locatie of online via Google Meet, in het Nederlands of Engels. Op locatie heeft onze voorkeur: meer interactie in de groep.') },
  { n: '03', t: tx('Take it home', 'Mee naar huis'), m: tx('The same day', 'Dezelfde dag'),
    d: tx('Slides, handout and prompt card, plus the AI literacy record for your own files. After Advanced: your top-5 use-case roadmap.', 'Slides, handout en promptkaart, plus het AI-geletterdheidsdossier voor je eigen administratie. Na Advanced: je top-5 use-case-roadmap.') },
];
function WsHow() {
  const [ref, inV] = useIn(.3);
  return (
    <section id="ws-how" className={'hx-sheet hw' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide">
        <Head eyebrow={tx('HOW IT WORKS', 'ZO WERKT HET')} a={tx('Three steps,', 'Drie stappen,')} b={tx('no surprises.', 'geen verrassingen.')} />
        <ol className="hw-track">
          <li className="hw-line" aria-hidden="true"><i /></li>
          {HOW().map((s, i) => (
            <li key={s.n} className="hw-step" style={{ '--i': i }}>
              <span className="hw-node hx-mono">{s.n}</span>
              <div className="hw-card hx-spot" onPointerMove={spot}>
                <span className="hx-mono hw-m">{s.m}</span>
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

/* ---------- 5 · AI literacy (AI Act Art. 4): the record builds itself ---------- */
function WsLiteracy() {
  const [ref, inV] = useIn(.35);
  const rows = [tx('Programme and topics covered', 'Programma en behandelde onderwerpen'), tx('Attendance list', 'Presentielijst'), tx('Proof of attendance per employee', 'Bewijs van deelname per medewerker')];
  return (
    <section id="ws-literacy" className={'hx-sheet hx-dark wl' + (inV ? ' in' : '')} ref={ref}>
      <div className="container-wide wl-grid">
        <div className="wl-copy">
          <Head eyebrow={tx('AI LITERACY · AI ACT ART. 4', 'AI-GELETTERDHEID · AI ACT ART. 4')} a={tx('Make AI literacy', 'Maak AI-geletterdheid')} b={tx('demonstrable.', 'aantoonbaar.')} />
          <p className="wl-p">{tx('Organisations that use AI systems take measures to support the AI literacy of their staff (Art. 4 AI Act, as amended by Regulation (EU) 2026/1744). That includes business use of ChatGPT or Copilot.',
            'Organisaties die AI-systemen inzetten, nemen maatregelen om de AI-geletterdheid van hun medewerkers te ondersteunen (art. 4 AI Act, zoals gewijzigd bij Verordening (EU) 2026/1744). Dat geldt ook voor zakelijk gebruik van ChatGPT of Copilot.')}</p>
          <p className="wl-p">{tx('A certificate isn’t required, but recording what you do is wise. That’s why every workshop delivers a record for your own files.',
            'Een certificaat is niet vereist, maar vastleggen wat je doet is wel verstandig. Elke workshop levert daarom een dossier op voor je eigen administratie.')}</p>
          <p className="wl-fine">{tx('The record supports your measures under Art. 4 AI Act; it is not an official certification or quality mark.', 'Het dossier ondersteunt je maatregelen onder art. 4 AI Act; het is geen officiële certificering of keurmerk.')}</p>
        </div>
        <div className="wl-doc hx-spot" onPointerMove={spot}>
          <div className="wl-doc-top"><span className="wl-file" aria-hidden="true">PDF</span><div><b>{tx('AI literacy record', 'AI-geletterdheidsdossier')}</b><span className="hx-mono">{tx('included with every workshop', 'bij elke workshop inbegrepen')}</span></div></div>
          <ul>{rows.map((r, i) => <li key={r} style={{ '--i': i }}><i aria-hidden="true">✓</i><span>{r}</span><em aria-hidden="true" /></li>)}</ul>
          <div className="wl-stamp hx-mono" aria-hidden="true">{tx('Record complete', 'Dossier compleet')}</div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 6 · FAQ (+ the shared contact card) ---------- */
const WS_FAQ = () => [
  { label: tx('Level', 'Niveau'), q: tx('Do my employees need technical knowledge?', 'Moeten mijn medewerkers technische kennis hebben?'),
    a: tx('No. The Basic workshop is for anyone who works, or will work, with AI tools. We tune the level during the intake call.', 'Nee. De Basis-workshop is voor iedereen die met AI-tools werkt of gaat werken. We stemmen het niveau af tijdens de intakecall.') },
  { label: tx('Systems', 'Systemen'), q: tx('Do you work with specific systems?', 'Werken jullie met specifieke systemen?'),
    a: tx('No, we’re system-independent. The workshops are about AI across your organisation: email, documents, CRM, ERP, finance and back office, with the systems you already use.', 'Nee, we zijn systeemonafhankelijk. De workshops gaan over AI in je hele organisatie: mail, documenten, CRM, ERP, finance en back-office, met de systemen die je al gebruikt.') },
  { label: tx('Online', 'Online'), q: tx('Can the workshop be online?', 'Kan de workshop online?'),
    a: tx('Yes, via Google Meet. On site has our preference: it gives more interaction in the group.', 'Ja, via Google Meet. Op locatie heeft onze voorkeur: dat geeft meer interactie in de groep.') },
  { label: tx('Advanced vs scan', 'Advanced vs scan'), q: tx('What’s the difference between the Advanced workshop and the AI-ify scan?', 'Wat is het verschil tussen de Advanced-workshop en de AI-ify-scan?'),
    a: tx('The Advanced workshop is a day with your team in which we find opportunities together. The AI-ify scan is a deeper analysis by our consultants, with interviews, time measurements and a business case per use case.', 'De Advanced-workshop is een dag met je team waarin we samen kansen vinden. De AI-ify-scan is een diepere analyse door onze consultants, met interviews, tijdsmetingen en een business case per use case.') },
  { label: tx('Processes', 'Processen'), q: tx('Our processes aren’t written down yet. Can we still do Advanced?', 'Onze processen staan nog niet op papier. Kan de Advanced-workshop dan wel?'),
    a: tx('For the Advanced workshop you send us 2–3 written-out processes in advance; writing them out is up to you. Is that knowledge mostly in people’s heads? Then we can provide templates, at extra cost, that make writing them out easier.', 'Voor de Advanced-workshop lever je vooraf 2–3 uitgeschreven processen aan; het uitschrijven doe je zelf. Zit die kennis nu vooral in de hoofden van mensen? Dan kunnen we tegen meerprijs templates aanleveren die het uitschrijven makkelijker maken.') },
  { label: tx('AI Act', 'AI Act'), q: tx('What exactly is the AI literacy duty?', 'Wat is de AI-geletterdheidsplicht precies?'),
    a: tx('Article 4 of the AI Act asks organisations to take measures to support the AI literacy of their staff. There is no mandatory level and no mandatory certificate. A documented training is a practical way to meet it.', 'Artikel 4 van de AI Act vraagt organisaties maatregelen te nemen om de AI-geletterdheid van medewerkers te ondersteunen. Er geldt geen verplicht niveau en geen verplicht certificaat. Een gedocumenteerde training is een praktische manier om dit in te vullen.') },
];

function SiteAIWorkshopsPage({ onCta }) {
  const ref = useRef(null);
  useHeadingReveal(ref, '.hx-split');
  /* TEMP (Bing 2026-12-08): ?wv=1 bolder, 2 quieter, 3 overdrive 'workshop day'; no param = current page */
  const [wv, setWv] = useState(0);
  useEffect(() => { const n = +new URLSearchParams(location.search).get('wv'); if (n >= 1 && n <= 3) setWv(n); }, []);
  if (wv) { const V = [WsBolder, WsQuieter, WsDayPage][wv - 1]; return <V onCta={onCta} />; }
  return (
    <>
      <WsHero onCta={onCta} />
      <div className="hx-root hx-root--ws" ref={ref}>
        <PromptLab />
        <WsPackages onCta={onCta} />
        <WsHow />
        <WsLiteracy />
        <AiFaq onCta={onCta} id="ws-faq" items={WS_FAQ()} a={tx('Good to', 'Goed om')} b={tx('know.', 'te weten.')} />
        <style dangerouslySetInnerHTML={{ __html: WS_CSS }} />
      </div>
    </>
  );
}
export { SiteAIWorkshopsPage, DAY, LAB, PKGS, HOW, WS_FAQ, HERO, LIT, useLab, Clock, People, WsDay };
export const wsCss = () => WS_CSS;
export { usePinnedLab };

const WS_CSS = `
/* ---------- hero ---------- */
.hx-hero.wh .hx-h1 { font-size: clamp(44px, 5.6vw, 100px); }
@media (min-width: 1101px) { .hx-hero.wh .hx-hero-side { align-self: center; margin-top: 0; transform: translateY(-36px); } }
.hx-checks.wh-facts { margin-top: 22px; display: grid; grid-template-columns: repeat(2, max-content); gap: 14px 28px; } /* Bing 2026-12-08: two columns, two rows */
@media (max-width: 420px) { .hx-checks.wh-facts { grid-template-columns: 1fr 1fr; gap: 12px 14px; } .hx-checks.wh-facts li { font-size: 14px; } }
.wh-facts .hx-checks-ico svg { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.wh-card { position: relative; z-index: 2; width: min(420px, 100%); padding: 22px; border-radius: 24px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.32); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 30px 60px -30px rgba(80,20,0,.55), inset 0 1px 0 rgba(255,255,255,.35); color: #fcf7eb; }
.wh-top { display: flex; justify-content: space-between; align-items: center; font-size: 11.5px; letter-spacing: .12em; margin-bottom: 14px; }
.wh-top i { display: inline-block; width: 8px; height: 8px; margin-right: 8px; border-radius: 50%; background: #fcf7eb; box-shadow: 0 0 10px #fff; animation: hxPulse 1.8s ease-in-out infinite; }
.wh-n { opacity: .75; }
.wh-bar { height: 4px; border-radius: 4px; background: rgba(252,247,235,.2); overflow: hidden; margin-bottom: 14px; }
.wh-bar i { display: block; height: 100%; border-radius: 4px; background: #fcf7eb; box-shadow: 0 0 10px rgba(255,255,255,.8); transition: width 1.2s cubic-bezier(.45,0,.55,1); }
.wh-card ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 6px; }
.wh-card li { display: grid; grid-template-columns: 46px 1fr auto; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px; background: rgba(252,247,235,.06); transition: background .4s ease, opacity .4s ease; font-size: 14.5px; opacity: .7; }
.wh-card li b { font-weight: 500; }
.wh-time { font-size: 11.5px; letter-spacing: .06em; opacity: .85; }
.wh-card li.run { background: rgba(252,247,235,.2); opacity: 1; }
.wh-card li.done { opacity: 1; }
.wh-ok { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: #fcf7eb; color: var(--intigris-coral); font-size: 12px; font-weight: 700; }
.wh-now { padding: 3px 8px; border-radius: 999px; background: #fcf7eb; color: var(--intigris-coral); font-size: 10.5px; letter-spacing: .1em; text-transform: uppercase; animation: hxPulse 1.2s ease-in-out infinite; }
.wh-rec { display: flex; align-items: center; gap: 10px; margin-top: 12px; padding: 12px; border-radius: 14px; font-size: 14px; font-weight: 500; background: #fcf7eb; color: var(--hx-ink); opacity: .35; transform: translateY(4px); transition: opacity .5s ease, transform .5s ease; }
.wh-rec i { font-style: normal; display: grid; place-items: center; width: 24px; height: 24px; border-radius: 50%; background: var(--intigris-coral); color: #fff; font-size: 12px; }
.wh-rec.on { opacity: 1; transform: none; }

/* ---------- prompt lab ---------- */
.hx-root--ws > .hx-sheet.hx-dark:first-child { background: var(--hx-night); } /* the home makes the first sheet off-white */
/* Bing 2026-12-08: dark (not cream) behind the hero's rounded bottom corners */
.hx-hero.wh { z-index: 3; }
.hx-root--ws::before { content: ''; display: block; height: 56px; margin-top: -56px; background: var(--hx-night); }
/* Bing 2026-12-08: 'From the basics' / 'to a full programme.' on two rows */
.wp .hx-head { max-width: none; } .wp .hx-h2 em { display: block; }
@media (min-width: 700px) { .wp .hx-h2 { white-space: nowrap; } }
#ws-lab { border-radius: 0; } /* Bing 2026-12-08: square top corners, no cream peeking through */
/* smoother switches while the lab is pinned */
.pl-chip { transition: background .6s cubic-bezier(.22,.61,.36,1), border-color .6s ease, color .6s ease, transform .3s ease; }
.pl-meter i { transition: width .9s cubic-bezier(.22,.61,.36,1) !important; }
.pl .hx-head { max-width: none; } /* Bing 2026-12-08: title on one row, subtitle across the full width */
.pl .hx-head .hx-lede { max-width: none; }
@media (min-width: 900px) { .pl .hx-head .hx-h2 { white-space: nowrap; } }
.pl-lab { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 18px; margin-top: clamp(36px, 4vw, 56px); }
.pl-in, .pl-out { position: relative; overflow: hidden; border-radius: 28px; padding: clamp(22px, 2.4vw, 32px); display: flex; flex-direction: column; gap: 20px; }
.pl-in { background: rgba(252,247,235,.05); box-shadow: 0 0 0 1px rgba(252,247,235,.1); }
.pl-in.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.18), transparent 60%); }
.pl-out { background: #fcf7eb; color: var(--hx-ink); box-shadow: 0 40px 80px -40px rgba(255,95,54,.45); }
.pl-bar { display: flex; align-items: center; gap: 12px; font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; opacity: .75; }
.pl-bar > span:first-child { display: inline-flex; gap: 5px; } .pl-bar > span:first-child i { width: 9px; height: 9px; border-radius: 50%; background: rgba(252,247,235,.28); }
.pl-out .pl-bar { opacity: 1; color: var(--hx-muted); }
/* Bing 2026-12-08: dots, 'your prompt' and 'add' in coral */
.pl-in .pl-bar, .pl-in .pl-chips > span { opacity: 1; color: var(--hx-coral); } .pl-in .pl-bar > span:first-child i { background: var(--hx-coral); }
.pl-ai { display: grid; place-items: center; width: 30px; height: 30px; border-radius: 10px; background: var(--intigris-coral); color: #fff; }
.pl-ai svg { width: 18px; height: 18px; }
.pl-score { margin-left: auto; font-size: 13px; letter-spacing: .04em; color: var(--hx-ink); }
.pl-score b { display: inline-block; font-size: 30px; font-weight: 500; letter-spacing: -.03em; color: var(--intigris-coral); animation: plPop .5s cubic-bezier(.22,.61,.36,1); font-family: var(--font-sans, inherit); }
@keyframes plPop { from { transform: translateY(8px) scale(.8); opacity: 0; } to { transform: none; opacity: 1; } }
.pl-meter { height: 8px; border-radius: 8px; background: rgba(42,23,8,.08); overflow: hidden; }
.pl-meter i { display: block; height: 100%; border-radius: 8px; background: linear-gradient(90deg, #ffb08f, var(--intigris-coral)); transition: width .8s cubic-bezier(.22,.61,.36,1); }
.pl-prompt { margin: 0; min-height: 150px; font-size: clamp(22px, 2.1vw, 30px); line-height: 1.38; letter-spacing: -.01em; color: #fcf7eb; }
.pl-tok { display: inline; padding: 1px 4px; margin-right: 2px; border-radius: 6px; color: #fcf7eb; animation: plIn .7s ease-out; -webkit-box-decoration-break: clone; box-decoration-break: clone; }
/* Bing 2026-12-08: solid colours, no shades */
.pl-tok--role { background: var(--hx-coral); color: #1d0e05; } .pl-tok--goal { background: #9ab8e2; color: #10203a; } .pl-tok--format { background: #fcf7eb; color: var(--hx-ink); }
@keyframes plIn { from { opacity: 0; } to { opacity: 1; } }
.pl-caret { display: inline-block; width: 2px; height: 1.1em; margin-left: 3px; vertical-align: -.15em; background: var(--intigris-coral); animation: plBlink 1s steps(1) infinite; }
@keyframes plBlink { 50% { opacity: 0; } }
.pl-chips { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: auto; }
.pl-chips > span { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; opacity: .6; margin-right: 4px; }
.pl-chip { display: inline-flex; align-items: center; gap: 8px; padding: 11px 16px 11px 12px; border-radius: 14px; border: 1px solid rgba(252,247,235,.28); background: transparent; color: #fcf7eb; font: inherit; font-size: 15px; font-weight: 500; cursor: pointer; transition: background .3s ease, border-color .3s ease, transform .3s ease; }
.pl-chip b { display: grid; place-items: center; width: 22px; height: 22px; border-radius: 50%; background: rgba(252,247,235,.14); font-size: 13px; }
.pl-chip:hover { transform: translateY(-2px); border-color: rgba(252,247,235,.6); }
.pl-chip--role.on { background: var(--hx-coral); border-color: var(--hx-coral); color: #1d0e05; }
.pl-chip--goal.on { background: #9ab8e2; border-color: #9ab8e2; color: #10203a; }
.pl-chip--format.on { background: #fcf7eb; border-color: #fcf7eb; color: var(--hx-ink); }
.pl-chip.on b { background: rgba(0,0,0,.14); color: inherit; }
.pl-chip:focus-visible { outline: 2px solid var(--intigris-coral); outline-offset: 2px; }
.pl-mail { display: grid; gap: 12px; padding: 20px 22px; border-radius: 18px; background: #fff; box-shadow: 0 0 0 1px rgba(42,23,8,.07); font-size: 16px; line-height: 1.5; min-height: 210px; align-content: start; }
.pl-mail p { margin: 0; color: var(--hx-muted); animation: plIn .6s cubic-bezier(.22,.61,.36,1); }
.pl-mail p.hit { color: var(--hx-ink); }
.pl-verdict { display: flex; align-items: center; gap: 10px; font-size: 12px; letter-spacing: .14em; text-transform: uppercase; color: var(--hx-muted); }
.pl-verdict i { width: 10px; height: 10px; border-radius: 50%; background: var(--intigris-coral); box-shadow: 0 0 0 4px rgba(255,95,54,.18); }
@media (max-width: 899px) { .pl-lab { grid-template-columns: 1fr; } .pl-prompt { min-height: 0; } }

/* ---------- the three workshops ---------- */
.wp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; align-items: stretch; margin-top: 8px; }
.wp-card { position: relative; overflow: hidden; display: flex; flex-direction: column; gap: 20px; padding: clamp(26px, 2.6vw, 36px) clamp(26px, 2.6vw, 36px) 0; border-radius: 30px; opacity: 0; transform: translateY(28px);
  transition: opacity .7s ease calc(var(--i) * 120ms), transform .8s cubic-bezier(.22,.61,.36,1) calc(var(--i) * 120ms); }
.wp.in .wp-card { opacity: 1; transform: none; }
.wp-card--paper { background: #fff; color: var(--hx-ink); box-shadow: 0 30px 70px -40px rgba(42,23,8,.4), 0 0 0 1px rgba(42,23,8,.07); --acc: var(--intigris-coral); --ln: rgba(42,23,8,.1); }
.wp-card--coral { background: linear-gradient(150deg, #ff9166 0%, var(--intigris-coral) 50%, #c8411a 100%); color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(200,65,26,.75); --acc: #fcf7eb; --ln: rgba(252,247,235,.3); }
.wp-card--night { background: radial-gradient(90% 70% at 85% 0%, rgba(255,95,54,.3), transparent 60%), var(--hx-night); color: #fcf7eb; box-shadow: 0 40px 80px -40px rgba(14,8,4,.6); --acc: var(--hx-coral); --ln: rgba(252,247,235,.16); }
.wp-card--paper.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.1), transparent 60%); }
.wp-card--coral.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.24), transparent 60%); }
.wp-card--night.hx-spot::before { background: radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.22), transparent 60%); }
/* Bing 2026-12-08: all three cards on one line (the middle one is no longer raised) */
.wp-cell { position: relative; display: flex; } .wp-cell > .wp-card { flex: 1; }
.wp-top { display: flex; align-items: center; gap: 12px; min-height: 34px; }
.wp-lvl { display: inline-flex; gap: 4px; }
.wp-lvl i { width: 18px; height: 6px; border-radius: 3px; background: var(--ln); }
.wp-lvl i.on { background: var(--acc); }
.wp.in .wp-lvl i.on { animation: wpLvl .5s ease both; animation-delay: calc(.4s + var(--i) * .12s + var(--j) * .12s); }
@keyframes wpLvl { from { transform: scaleX(0); transform-origin: left; } to { transform: none; } }
.wp-tag { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--acc); }
.wp-badge { position: absolute; z-index: 2; top: 0; right: clamp(26px, 2.6vw, 36px); transform: translateY(-50%); padding: 7px 14px; border-radius: 999px; font-size: 11.5px; letter-spacing: .12em; text-transform: uppercase; background: var(--hx-ink); color: #fcf7eb; box-shadow: 0 8px 20px -8px rgba(42,23,8,.5); opacity: 0; transition: opacity .6s ease .5s; }
.wp.in .wp-badge { opacity: 1; }
/* TEMP badge variants (?rb=1..4) */
.rb-pill, .rb-tab, .rb-band, .rb-seal { position: absolute; z-index: 2; opacity: 0; transition: opacity .6s ease .5s, transform .6s cubic-bezier(.16,1,.3,1) .5s; }
.wp.in .rb-pill, .wp.in .rb-tab, .wp.in .rb-band, .wp.in .rb-seal { opacity: 1; }
/* R1 cream star pill on the edge */
.rb-pill { top: 0; right: clamp(26px, 2.6vw, 36px); transform: translateY(-50%); display: inline-flex; align-items: center; gap: 7px; padding: 9px 16px 9px 13px; border-radius: 999px; background: #fcf7eb; color: #c2401a; font-size: 14px; font-weight: 600; letter-spacing: -.005em; box-shadow: 0 10px 24px -10px rgba(120,35,5,.55), 0 0 0 4px rgba(255,95,54,.18); }
.rb-pill svg { width: 15px; height: 15px; fill: var(--intigris-coral); }
/* R2 folder tab growing out of the card's top-right */
.rb1, .rb2, .rb3, .rb4 { }
.rb2 .wp-cell:nth-child(2) { margin-top: 0; }
.rb-tab { bottom: calc(100% - 2px); right: 30px; padding: 10px 20px 9px; border-radius: 14px 14px 0 0; background: #ff8a5f; color: #fff; font-size: 14px; font-weight: 600; box-shadow: 0 -6px 18px -10px rgba(120,35,5,.5); }
.rb2 .wp-cell:has(.rb-tab) .wp-card { border-top-right-radius: 30px; }
/* R3 dark band attached across the top of the card */
.rb-band { left: 0; right: 0; bottom: calc(100% - 30px); height: 72px; padding: 0 26px; border-radius: 30px 30px 0 0; display: flex; align-items: flex-start; justify-content: center; gap: 8px; padding-top: 12px; background: var(--intigris-dark-brown, #402301); color: #fcf7eb; font-size: 14px; font-weight: 600; z-index: 0; }
.rb-band svg { width: 15px; height: 15px; fill: var(--intigris-coral); margin-top: 1px; }
.rb3 .wp-cell:has(.rb-band) { margin-top: 0; }
.rb3 .wp-cell:has(.rb-band) .wp-card { position: relative; z-index: 1; }
@media (min-width: 1100px) { .rb3 .wp-grid, .wp-grid.rb3 { padding-top: 42px; } }
@media (max-width: 1099px) { .wp-grid.rb3 .wp-cell:has(.rb-band) { margin-top: 42px; } }
/* R4 round seal on the corner, text running around, slowly turning */
.rb-seal { top: -34px; right: -18px; width: 96px; height: 96px; border-radius: 50%; background: #fcf7eb; box-shadow: 0 14px 30px -12px rgba(120,35,5,.6); display: grid; place-items: center; transform: rotate(-8deg) scale(.8); }
.wp.in .rb-seal { transform: rotate(-8deg); }
.rb-seal svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.rb-seal text { font-size: 10.5px; font-weight: 600; letter-spacing: .06em; fill: #c2401a; }
.rb-spin { transform-origin: 50px 50px; animation: rbSpin 24s linear infinite; }
@keyframes rbSpin { to { transform: rotate(360deg); } }
.rb-seal i { display: grid; place-items: center; width: 40px; height: 40px; border-radius: 50%; background: var(--intigris-coral); }
.rb-seal i svg { position: static; width: 20px; height: 20px; fill: #fcf7eb; }
@media (max-width: 1099px) { .rb-seal { right: 6px; } }
@media (prefers-reduced-motion: reduce) { .rb-spin { animation: none; } }
.wp-card h3 { margin: 0; font-size: clamp(28px, 2.5vw, 38px); font-weight: 500; letter-spacing: -.035em; line-height: 1.05; color: inherit; text-wrap: balance; }
.wp-facts { display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--ln); border-bottom: 1px solid var(--ln); }
.wp-facts span { display: flex; align-items: center; gap: 9px; padding: 13px 0; font-size: 14px; }
.wp-facts span + span { padding-left: 16px; border-left: 1px solid var(--ln); }
.wp-facts svg { width: 18px; height: 18px; flex: none; fill: none; stroke: var(--acc); stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }
.wp-card .sv-li { font-size: 15px; gap: 11px; margin-bottom: 8px; }
.wp-card--paper .sv-li { color: var(--hx-ink); }
.wp-card--coral .sv-li li::before { background: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1.5px 0 #fff, 0 2px 6px -1px rgba(80,20,0,.3); }
.wp-card--coral .sv-li li::after { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12'%3E%3Cpath d='M2.4 6.3l2.3 2.3 4.9-5' fill='none' stroke='%23ff5f36' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E"); }
.wp-bar { display: flex; align-items: center; justify-content: space-between; gap: 16px; margin: auto calc(-1 * clamp(26px, 2.6vw, 36px)) 0; padding: 20px clamp(26px, 2.6vw, 36px); border: 0; border-top: 1px solid var(--ln); background: transparent; color: inherit; font: inherit; font-size: clamp(19px, 1.6vw, 23px); font-weight: 500; letter-spacing: -.02em; text-align: left; cursor: pointer; transition: background-color .3s ease, color .3s ease; }
.wp-bar i { display: grid; place-items: center; width: 50px; height: 50px; flex: none; border-radius: 50%; transition: transform .4s cubic-bezier(.22,.61,.36,1); }
.wp-bar:hover i { transform: rotate(-45deg); }
.wp-card--paper .wp-bar i { background: var(--intigris-coral); color: #fff; } .wp-card--paper .wp-bar:hover { background: var(--intigris-coral); color: #fff; } .wp-card--paper .wp-bar:hover i { background: #fff; color: var(--intigris-coral); }
.wp-card--coral .wp-bar i { background: #fcf7eb; color: var(--intigris-coral); } .wp-card--coral .wp-bar:hover { background: #fcf7eb; color: var(--hx-ink); } .wp-card--coral .wp-bar:hover i { background: var(--intigris-coral); color: #fff; }
.wp-card--night .wp-bar i { background: #fcf7eb; color: var(--intigris-coral); } .wp-card--night .wp-bar:hover { background: var(--intigris-coral); color: #fff; }
@media (max-width: 1099px) { .wp-grid { grid-template-columns: 1fr; max-width: 640px; margin-left: auto; margin-right: auto; } }

/* ---------- how it works ---------- */
/* Bing 2026-12-08: 'How it works' on brand coral, the glass track (H1) */
.hx-root .hx-sheet.hw { background: linear-gradient(120deg, var(--intigris-coral) 0%, #f2582f 40%, var(--intigris-coral-700, #d9481f) 85%, #b23a14 100%); color: #fcf7eb; box-shadow: 0 -30px 60px -30px rgba(80,20,0,.45); }
.hw .hx-eyebrow { color: var(--intigris-dark-brown, #402301); } .hw .hx-eyebrow i { background: var(--intigris-dark-brown, #402301); }
.hw .hx-h2 { color: #fcf7eb; } .hw .hx-h2 em { color: var(--intigris-dark-brown, #402301); }
.hw-track { position: relative; list-style: none; margin: clamp(40px, 5vw, 64px) 0 0; padding: 0; display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }
.hw-line { position: absolute; left: calc(100% / 6); right: calc(100% / 6); top: 27px; height: 3px; border-radius: 3px; background: rgba(255,255,255,.24); }
.hw-line i { position: absolute; inset: 0; border-radius: 3px; background: #fcf7eb; box-shadow: 0 0 14px rgba(255,255,255,.6); transform: scaleX(0); transform-origin: left; transition: transform 1.8s cubic-bezier(.45,0,.55,1) .3s; }
.hw.in .hw-line i { transform: scaleX(1); }
.hw-step { display: flex; flex-direction: column; align-items: center; gap: 22px; }
.hw-node { position: relative; z-index: 1; display: grid; place-items: center; width: 56px; height: 56px; border-radius: 50%; font-size: 13px; letter-spacing: .06em; background: rgba(255,255,255,.18); color: #fcf7eb; box-shadow: inset 0 0 0 1px rgba(255,255,255,.45); transition: background .4s ease calc(.3s + var(--i) * .8s), color .4s ease calc(.3s + var(--i) * .8s), box-shadow .4s ease calc(.3s + var(--i) * .8s); }
.hw.in .hw-node { background: #fcf7eb; color: var(--intigris-coral); box-shadow: 0 0 0 7px rgba(255,255,255,.18), 0 10px 24px -8px rgba(80,20,0,.5); }
.hw-card { position: relative; overflow: hidden; align-self: stretch; flex: 1; display: flex; flex-direction: column; gap: 10px; padding: 28px; border-radius: 24px; background: rgba(252,247,235,.14); border: 1px solid rgba(252,247,235,.34); backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); box-shadow: 0 30px 60px -36px rgba(80,20,0,.6), inset 0 1px 0 rgba(255,255,255,.3); opacity: 0; transform: translateY(20px); transition: opacity .6s ease calc(.3s + var(--i) * .8s), transform .7s cubic-bezier(.22,.61,.36,1) calc(.3s + var(--i) * .8s); }
.hw.in .hw-card { opacity: 1; transform: none; }
.hw-card.hx-spot::before { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,255,255,.2), transparent 60%); }
.hw-m { font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--intigris-dark-brown, #402301); }
.hw-card h3 { margin: 0; font-size: clamp(24px, 2vw, 30px); font-weight: 500; letter-spacing: -.03em; color: #fcf7eb; }
.hw-card p { margin: 0; font-size: 15.5px; line-height: 1.55; color: rgba(252,247,235,.95); }
@media (max-width: 899px) { .hw-track { grid-template-columns: 1fr; gap: 14px; } .hw-line { left: 27px; right: auto; top: 28px; bottom: 28px; width: 3px; height: auto; } .hw-line i { transform: scaleY(0); transform-origin: top; } .hw.in .hw-line i { transform: scaleY(1); }
  .hw-step { flex-direction: row; align-items: flex-start; gap: 16px; } .hw-node { flex: none; } }

/* ---------- AI literacy ---------- */
.wl-grid { display: grid; grid-template-columns: minmax(0, 1.1fr) minmax(0, .9fr); gap: clamp(32px, 5vw, 80px); align-items: center; }
.wl-copy .hx-head { margin-bottom: 26px; }
.wl-p { margin: 0 0 16px; font-size: 17px; line-height: 1.6; color: rgba(252,247,235,.8); max-width: 60ch; }
.wl-fine { margin: 22px 0 0; padding-top: 18px; border-top: 1px solid rgba(252,247,235,.14); font-size: 13.5px; line-height: 1.55; color: rgba(252,247,235,.55); max-width: 60ch; }
.wl-doc { position: relative; overflow: hidden; padding: clamp(24px, 2.6vw, 34px); border-radius: 28px; background: #fcf7eb; color: var(--hx-ink); box-shadow: 0 50px 90px -40px rgba(255,95,54,.45); transform: rotate(1.5deg) translateY(30px); opacity: 0; transition: transform 1s cubic-bezier(.22,.61,.36,1), opacity .8s ease; }
.wl.in .wl-doc { transform: rotate(1.5deg); opacity: 1; }
.wl-doc.hx-spot::before { background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.12), transparent 60%); }
.wl-doc-top { display: flex; align-items: center; gap: 14px; padding-bottom: 20px; margin-bottom: 8px; border-bottom: 1px dashed rgba(42,23,8,.2); }
.wl-file { display: grid; place-items: center; width: 48px; height: 58px; border-radius: 8px 16px 8px 8px; background: var(--intigris-coral); color: #fff; font-size: 12px; font-weight: 700; letter-spacing: .08em; }
.wl-doc-top b { display: block; font-size: 20px; font-weight: 500; letter-spacing: -.02em; }
.wl-doc-top .hx-mono { font-size: 11px; letter-spacing: .12em; text-transform: uppercase; color: var(--hx-muted); }
.wl-doc ul { list-style: none; margin: 0; padding: 0; }
.wl-doc li { display: grid; grid-template-columns: 26px 1fr; align-items: center; gap: 12px; padding: 16px 0; border-bottom: 1px solid rgba(42,23,8,.08); font-size: 16px; }
.wl-doc li i { display: grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; font-style: normal; font-size: 13px; font-weight: 700; background: rgba(42,23,8,.08); color: transparent; transition: background .4s ease calc(.9s + var(--i) * .6s), color .4s ease calc(.9s + var(--i) * .6s), transform .4s cubic-bezier(.34,1.56,.64,1) calc(.9s + var(--i) * .6s); }
.wl.in .wl-doc li i { background: var(--intigris-coral); color: #fff; transform: scale(1.08); }
.wl-doc li em { grid-column: 2; height: 5px; border-radius: 5px; background: rgba(42,23,8,.07); width: 70%; margin-top: -4px; }
.wl-stamp { position: absolute; right: 22px; bottom: 22px; padding: 9px 14px; border: 2px solid var(--intigris-coral); border-radius: 10px; color: var(--intigris-coral); font-size: 12px; font-weight: 600; letter-spacing: .14em; text-transform: uppercase; transform: rotate(-8deg) scale(1.6); opacity: 0; transition: transform .5s cubic-bezier(.34,1.56,.64,1) 2.9s, opacity .3s ease 2.9s; }
.wl.in .wl-stamp { transform: rotate(-8deg) scale(1); opacity: 1; }
.wl-doc ul { margin-bottom: 52px; }
@media (max-width: 899px) { .wl-grid { grid-template-columns: 1fr; } }

@media (prefers-reduced-motion: reduce) { .wp-card, .hw-card, .wl-doc, .wl-stamp, .wl-doc li i, .hw-node, .hw-line i, .pl-meter i, .wh-bar i { transition: none !important; } .pl-tok, .pl-mail p, .pl-score b, .wp-lvl i { animation: none !important; } }
`;
