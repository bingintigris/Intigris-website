/* ==================================================================== */
/*  AI implementations page (/ai-implementations, Bing 2026-12-08)       */
/*  Shared copy + helpers for the three variations (ImplV1/2/3).         */
/*  Content: the Agentris 'Implementaties & optimalisaties' page, in the */
/*  Intigris voice. No prices (agreed 19-11-2026), informal 'je' in NL.  */
/* ==================================================================== */
import React, { useEffect, useRef, useState } from 'react';
import { announceScrollShift } from '../../lib/scrollShift.js';
import { tx, lp } from '../../lib/i18n.js';
import { reduced } from '../home/HomeAI.jsx';

/* ---------- copy ---------- */
export const HERO = () => ({
  eyebrow: tx('IMPLEMENTATIONS · BUILD & IMPROVE', 'IMPLEMENTATIES · BOUWEN & VERBETEREN'),
  a: tx('From idea to an agent', 'Van idee naar een agent'),
  b: tx('that runs every day.', 'die elke dag meedraait.'),
  lede: tx('We build AI that fits the systems and the way of working you already have. A person at the wheel where it matters, fully automatic where it can be.',
    'We bouwen AI die past in de systemen en werkwijze die je al hebt. De mens aan het stuur waar het moet, volledig automatisch waar het kan.'),
  primary: tx('See what we build', 'Bekijk wat we bouwen'),
  secondary: tx('Plan a call', 'Plan een kennismaking'),
});

export const FACTS = () => [
  ['link', tx('System-independent', 'Systeemonafhankelijk')],
  ['hand', tx('A person signs off', 'Een mens keurt goed')],
  ['clock', tx('Pilot in 4–6 weeks', 'Pilot in 4–6 weken')],
  ['loop', tx('Cancel monthly', 'Maandelijks opzegbaar')],
];

export const BUILD = () => [
  { k: 'agent', mini: 'agent', t: tx('AI agents', 'AI-agents'),
    d: tx('Agents that do the work: drafting quotes, summarising tickets, following up, reporting. Always with clear approval moments.', 'Agents die taken uitvoeren: offertes opstellen, tickets samenvatten, opvolgen, rapporteren. Altijd met heldere goedkeuringsmomenten.') },
  { k: 'flow', mini: 'flow', t: tx('Workflow automation', 'Workflow-automatisering'),
    d: tx('Predictable, auditable workflows in n8n, Make or Power Automate, where AI does the thinking and the flow stays in charge.', 'Voorspelbare, controleerbare workflows in n8n, Make of Power Automate, waarin AI het denkwerk doet en de flow de regie houdt.') },
  { k: 'cloud', mini: 'crm', t: tx('AI in the systems you have', 'AI in je bestaande systemen'),
    d: tx('Set up and use the AI already inside your CRM, ERP or office software, instead of adding yet another tool.', 'De AI die al in je CRM, ERP of kantoorsoftware zit goed inrichten en benutten, in plaats van er nog een tool naast te zetten.') },
  { k: 'link', mini: 'hub', t: tx('Integrations', 'Koppelingen'),
    d: tx('Let AI work safely with your CRM, ERP, email, documents and planning, for example through MCP connections.', 'AI veilig laten werken met je CRM, ERP, mail, documenten en planning, onder meer via MCP-koppelingen.') },
  { k: 'doc', mini: 'doc', t: tx('Documents & invoices', 'Documenten & facturen'),
    d: tx('Invoices, forms and contracts read, checked and lined up for approval automatically.', 'Facturen, formulieren en contracten automatisch uitlezen, controleren en klaarzetten ter goedkeuring.') },
  { k: 'route', mini: 'router', t: tx('AI costs & model choice', 'AI-kosten & modelkeuze'),
    d: tx('The right model for the right task. Smart routing, token optimisation and licence advice keep AI affordable as usage grows.', 'Het juiste model voor de juiste taak. Slimme routering, tokenoptimalisatie en licentieadvies houden AI betaalbaar als het gebruik groeit.') },
];

export const TOOLS = () => ['CRM', 'ERP', 'Microsoft 365', 'Google Workspace', 'Claude', 'ChatGPT', 'Copilot', 'Gemini', 'n8n', 'Make', 'Power Automate', tx('open-source models', 'open-source modellen'), 'MCP', tx('EU hosting', 'EU-hosting')];

export const WORKPLACE = () => ({
  eyebrow: tx('THE AI WORKPLACE', 'DE AI-WERKPLEK'),
  a: tx('Increase team productivity', 'Verhoog de productiviteit van je team'),
  b: tx('with the right AI setup.', 'met de juiste AI-omgeving.'),
  lede: tx('We set up business AI environments such as Claude, ChatGPT or Copilot: with agreements on data, shared instructions, connections and skills that fit your work.',
    'We richten zakelijke AI-omgevingen in zoals Claude, ChatGPT of Copilot: met afspraken over data, gedeelde instructies, koppelingen en vaardigheden die aansluiten op je werk.'),
  li: [tx('Licences and tools that fit your organisation', 'Licentie- en toolkeuze die past bij je organisatie'), tx('Shared skills and templates per role', 'Gedeelde skills en templates per rol'),
    tx('An AI policy and guidelines for your people', 'AI-beleid en richtlijnen voor medewerkers'), tx('Insight into usage and costs', 'Inzicht in gebruik en kosten')],
  tools: ['Claude', 'ChatGPT', 'Copilot'],
});

export const FRAC = () => ({
  tag: tx('FRACTIONAL AI LEAD', 'FRACTIONAL AI-LEAD'),
  a: tx('An AI lead at the table,', 'Een AI-lead aan tafel,'),
  b: tx('without a permanent hire.', 'zonder vaste aanstelling.'),
  p: tx('Not a project, but one consultant who joins you at fixed moments, for example one day a week. They guard your AI course: roadmap, AI champions, governance and the progress of your use cases.',
    'Geen project, maar één vaste consultant die op vaste momenten aanschuift, bijvoorbeeld één dag per week. Die bewaakt je AI-koers: roadmap, AI-champions, governance en de voortgang van je use cases.'),
  stats: [[tx('1 day', '1 dag'), tx('a week', 'per week')], [tx('3 months', '3 mnd'), tx('minimum', 'minimaal')], ['1', tx('fixed contact', 'vast aanspreekpunt')]],
  days: tx('Mon|Tue|Wed|Thu|Fri', 'Ma|Di|Wo|Do|Vr').split('|'),
  b2: tx('Discuss the options', 'Bespreek de mogelijkheden'),
});

export const PATH = () => [
  { k: 'pilot', t: tx('Pilot', 'Pilot'), m: tx('4–6 weeks', '4–6 weken'),
    d: tx('A working result in your own environment, measured against the baseline. Then a clear go/no-go.', 'Een werkend resultaat in je eigen omgeving, gemeten tegen de nulmeting. Daarna een duidelijke go/no-go.'),
    link: [lp('/ai-ify-scan'), tx('Starts from the AI-ify scan', 'Start vanuit de AI-ify-scan')] },
  { k: 'prod', t: tx('Production', 'Productie'), m: tx('Quoted per project', 'Op basis van offerte'),
    d: tx('Scale up to all users: security, monitoring, documentation and handover.', 'Opschalen naar alle gebruikers: beveiliging, monitoring, documentatie en overdracht.') },
  { k: 'run', t: tx('Run & improve', 'Beheer & verbeteren'), m: tx('Monthly, cancel any month', 'Per maand, maandelijks opzegbaar'),
    d: tx('We keep your agents sharp: monitoring, improvements and new use cases.', 'We houden je agents scherp: monitoring, verbeteringen en nieuwe use cases.'),
    link: ['#manage', tx('See the plans', 'Bekijk de plannen')] },
];

export const PLANS = () => [
  { k: 'run', tone: 'paper', lvl: 1, tag: tx('Manage', 'Beheer'), t: tx('Keep it running', 'Draaiend houden'),
    li: [tx('Monitoring of agents and workflows', 'Monitoring van agents en workflows'), tx('Incidents and small fixes', 'Incidenten en kleine fixes'), tx('Updates when models or APIs change', 'Updates bij model- en API-wijzigingen'), tx('Monthly report', 'Maandrapportage')] },
  { k: 'improve', tone: 'coral', lvl: 2, badge: tx('Recommended', 'Aanbevolen'), tag: tx('Improve', 'Verbeteren'), t: tx('Better every month', 'Elke maand beter'),
    li: [tx('Everything in Manage', 'Alles uit Beheer'), tx('Monthly improvement round', 'Maandelijkse verbeterronde'), tx('Cost and model optimisation', 'Kosten- en modeloptimalisatie'), tx('Quarterly review with roadmap', 'Kwartaalreview met roadmap')] },
  { k: 'develop', tone: 'night', lvl: 3, tag: tx('Develop', 'Doorontwikkelen'), t: tx('New use cases', 'Nieuwe use cases'), note: tx('Fixed capacity every month', 'Vaste capaciteit per maand'),
    li: [tx('Everything in Improve', 'Alles uit Verbeteren'), tx('Reserved build capacity', 'Gereserveerde bouwcapaciteit'), tx('New agents and connections', 'Nieuwe agents en koppelingen'), tx('One fixed contact', 'Vaste contactpersoon')] },
];
/* the comparison grid (V2): every feature, and from which plan it is included */
export const PLAN_ROWS = () => [
  [tx('Monitoring of agents and workflows', 'Monitoring van agents en workflows'), 0], [tx('Incidents and small fixes', 'Incidenten en kleine fixes'), 0],
  [tx('Updates when models or APIs change', 'Updates bij model- en API-wijzigingen'), 0], [tx('Monthly report', 'Maandrapportage'), 0],
  [tx('Monthly improvement round', 'Maandelijkse verbeterronde'), 1], [tx('Cost and model optimisation', 'Kosten- en modeloptimalisatie'), 1], [tx('Quarterly review with roadmap', 'Kwartaalreview met roadmap'), 1],
  [tx('Reserved build capacity', 'Gereserveerde bouwcapaciteit'), 2], [tx('New agents and connections', 'Nieuwe agents en koppelingen'), 2], [tx('One fixed contact', 'Vaste contactpersoon'), 2],
];
export const PLANS_HEAD = () => ({
  eyebrow: tx('RUN & IMPROVE', 'BEHEER & DOORONTWIKKELING'),
  a: tx('Lasting results,', 'Blijvend resultaat,'), b: tx('cancel any month.', 'maandelijks opzegbaar.'),
  lede: tx('AI is never “done”: models change, costs move and your team finds new ideas. Pick the level of care that fits.', 'AI is nooit “af”: modellen veranderen, kosten bewegen en je team bedenkt nieuwe ideeën. Kies het niveau dat past.'),
  cta: tx('Discuss run & improve', 'Bespreek beheer'),
});

export const BRIDGE = () => ({
  tag: tx('ALREADY ON SALESFORCE?', 'WERK JE AL MET SALESFORCE?'),
  a: tx('You already pay for Agentforce.', 'Je betaalt al voor Agentforce.'), b: tx('We switch it on.', 'Wij zetten hem aan.'),
  p: tx('With the Agentforce Kickstart we build a working agent on your own Salesforce data in two weeks.', 'Met de Agentforce Kickstart bouwen we in twee weken een werkende agent op je eigen Salesforce-data.'),
  href: lp('/quickstarts/agentforce'), btn: tx('The Agentforce Kickstart', 'De Agentforce Kickstart'),
});

export const IMPL_FAQ = () => [
  { label: tx('Systems', 'Systemen'), q: tx('Do you work with specific systems?', 'Werken jullie met specifieke systemen?'),
    a: tx('No, we’re system-independent. We build on what you already use: your CRM, ERP, email, documents and planning, with tools such as n8n, Make or Power Automate, and MCP connections where that fits.', 'Nee, we zijn systeemonafhankelijk. We bouwen op wat je al gebruikt: je CRM, ERP, mail, documenten en planning, met tools als n8n, Make of Power Automate, en MCP-koppelingen waar dat past.') },
  { label: tx('Pilot', 'Pilot'), q: tx('How long does a pilot take?', 'Hoe lang duurt een pilot?'),
    a: tx('Four to six weeks. You get a working result in your own environment, measured against the baseline, and then decide on a go/no-go.', 'Vier tot zes weken. Je krijgt een werkend resultaat in je eigen omgeving, gemeten tegen de nulmeting, en beslist daarna over een go/no-go.') },
  { label: tx('Control', 'Regie'), q: tx('Who stays in control of what the agent does?', 'Wie houdt de regie over wat een agent doet?'),
    a: tx('You do. Every agent has clear approval moments: a person at the wheel where it matters, fully automatic only where it can be.', 'Jij. Elke agent heeft heldere goedkeuringsmomenten: de mens aan het stuur waar het moet, alleen volledig automatisch waar het kan.') },
  { label: tx('After go-live', 'Na livegang'), q: tx('What happens after go-live?', 'Wat gebeurt er na de livegang?'),
    a: tx('Pick a plan: Manage keeps it running, Improve makes it better every month, Develop adds new use cases. Every plan can be cancelled monthly.', 'Kies een plan: Beheer houdt het draaiend, Verbeteren maakt het elke maand beter, Doorontwikkelen voegt nieuwe use cases toe. Elk plan is maandelijks opzegbaar.') },
  { label: tx('Costs', 'Kosten'), q: tx('How do you keep AI costs under control?', 'Hoe houden jullie de AI-kosten in de hand?'),
    a: tx('By using the right model for each task: smart routing, token optimisation and licence advice, so AI stays affordable as usage grows.', 'Door per taak het juiste model te kiezen: slimme routering, tokenoptimalisatie en licentieadvies, zodat AI betaalbaar blijft als het gebruik groeit.') },
  { label: tx('AI lead', 'AI-lead'), q: tx('What does a fractional AI lead do?', 'Wat doet een Fractional AI-lead?'),
    a: tx('One consultant joins you at fixed moments, for example one day a week, for at least three months, and guards your AI course: roadmap, AI champions, governance and the progress of your use cases.', 'Eén vaste consultant schuift op vaste momenten aan, bijvoorbeeld één dag per week, minimaal drie maanden, en bewaakt je AI-koers: roadmap, AI-champions, governance en de voortgang van je use cases.') },
];

/* ---------- icons (one stroke family, matches HomeAI's Icon) ---------- */
const PATHS = {
  hand: <><path d="M8 13V5.5a1.5 1.5 0 013 0V11" /><path d="M11 10.5V4.5a1.5 1.5 0 013 0V11" /><path d="M14 10.5V6a1.5 1.5 0 013 0v7.5a6.5 6.5 0 01-11.6 4L3.6 15a1.6 1.6 0 012.5-2L8 15" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  loop: <><path d="M4 12a8 8 0 0113.7-5.6L20 8.5" /><path d="M20 4v4.5h-4.5" /><path d="M20 12a8 8 0 01-13.7 5.6L4 15.5" /><path d="M4 20v-4.5h4.5" /></>,
  link: <><path d="M9 7H6a3 3 0 000 6h3M15 7h3a3 3 0 010 6h-3M8 10h8" /><path d="M12 17v4" /></>,
  check: <><path d="M5 12.5l4.2 4.2L19 7" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
};
export const Ico = ({ k }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{PATHS[k]}</svg>;

/* ---------- a cycling agent run (hero cards in V1 and V3) ---------- */
export const RUN = () => [
  [tx('Invoice received', 'Factuur binnen'), tx('mail · supplier', 'mail · leverancier')],
  [tx('Read and understood', 'Uitgelezen'), tx('amount, VAT, PO number', 'bedrag, btw, PO-nummer')],
  [tx('Checked against the order', 'Gecontroleerd tegen order'), tx('ERP · PO match', 'ERP · PO-match')],
  [tx('Ready for approval', 'Klaar ter goedkeuring'), tx('Finance signs off', 'Finance keurt goed')],
];
export function useCycle(len, { step = 1300, hold = 3400, on = true } = {}) {
  const [n, setN] = useState(reduced() ? len : 0);
  useEffect(() => {
    if (!on || reduced()) return undefined;
    const t = setTimeout(() => setN((k) => (k >= len + 1 ? 0 : k + 1)), n >= len ? hold : step);
    return () => clearTimeout(t);
  }, [n, on]);
  return n;
}

/* ---------- sticky scroll stop with progress (V1 path, V2 horizontal, V3 stage) ----------
   The section sticks inside a taller track; scroll progress through the runway (0..1) is
   reported to onQ. Once it has played to the end and the visitor scrolls past, the runway
   is dropped for good (scroll compensated), so scrolling back up glides straight by.
   Desktop only (≥1000 × 700); on smaller screens the section is a normal block. */
export function useStickyProgress(trackRef, secRef, onQ) {
  const [stick, setStick] = useState(false);
  const [done, setDone] = useState(false);
  const cb = useRef(onQ); cb.current = onQ;
  useEffect(() => {
    if (reduced()) { cb.current(1); return undefined; }
    const mq = window.matchMedia('(min-width: 1000px) and (min-height: 700px)');
    let raf = 0, released = false, finished = false;
    const release = (above) => {
      const track = trackRef.current, run = track && track.querySelector('.ip-runway');
      if (!run) return;
      const rh = run.offsetHeight, y = window.scrollY;
      released = true; setDone(true);
      run.style.display = 'none';
      if (secRef.current) secRef.current.style.top = '';
      if (!above || !rh) return;
      const L = window.lenis;
      announceScrollShift(Math.max(0, y - rh) - y); // the header must not read this as scrolling up
      if (L) { L.targetScroll -= rh; L.animatedScroll -= rh; }
      window.scrollTo(0, Math.max(0, y - rh));
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };
    const update = () => {
      raf = 0;
      const track = trackRef.current, sec = secRef.current;
      if (released || !track || !sec || !mq.matches) return;
      const h = sec.offsetHeight, tr = track.getBoundingClientRect();
      if (finished) {
        if (tr.bottom < 0) { release(true); return; }
        if (tr.top > window.innerHeight) { release(false); return; }
        return;
      }
      const held = tr.top <= 0 && tr.bottom >= window.innerHeight;
      if (!held || !sec.style.top) sec.style.top = Math.min(0, window.innerHeight - h) + 'px';
      const top = parseFloat(sec.style.top) || 0;
      const travel = Math.max(1, track.offsetHeight - h);
      const q = Math.max(0, Math.min(1, (top - tr.top) / travel));
      cb.current(q);
      if (q >= 1) finished = true;
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    const onMq = () => {
      if (released) return;
      setStick(mq.matches);
      if (!mq.matches) { if (secRef.current) secRef.current.style.top = ''; cb.current(1); }
      onScroll();
    };
    onMq();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    mq.addEventListener('change', onMq);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); mq.removeEventListener('change', onMq); cancelAnimationFrame(raf); };
  }, []);
  return { stick: stick && !done };
}

export const IMPL_BASE_CSS = `
.ip-track { position: relative; }
.ip-track > .hx-sheet { margin-top: 0; }
.ip-track.on > .ip-stick { position: sticky; top: 0; z-index: 1; }
.ip-track.on > .ip-runway { height: var(--run, 150vh); }
.ip-ico svg { width: 100%; height: 100%; }
::selection { background: rgba(255,95,54,.85); color: #fff; }
`;
