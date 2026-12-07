/* Converted from components/Footer.jsx (classic Babel global) by scripts/convert-legacy.mjs */
import { lp, tx } from '../../lib/i18n.js';
import React from 'react';
import { win } from '../../lib/env.js';
// FinalCTA.jsx + Footer, close of the home page.
// Exposes: window.SiteFinalCTA, window.SiteFooter

function SiteFinalCTA({ onCta }) {
  return (
    <section
      id="cta"
      data-screen-label="Contact CTA"
      style={{
        background: 'var(--intigris-chocolate)',
        color: 'var(--intigris-off-white)',
        paddingTop: 'clamp(56px, 7vw, 96px)',
        paddingBottom: 'clamp(56px, 7vw, 96px)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div aria-hidden style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'radial-gradient(rgba(252,247,235,0.06) 1.2px, transparent 1.2px)',
        backgroundSize: '6px 6px', opacity: 0.6,
      }}/>

      <div className="container" style={{ position: 'relative' }}>
        <div className="cta-split" style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.25fr) minmax(0, 1fr)',
          gap: 'clamp(40px, 6vw, 80px)',
          alignItems: 'center',
        }}>
          {/* ----- LEFT: eyebrow, headline, supporting copy ----- */}
          <div>
            <div className="eyebrow" style={{ marginBottom: 24, color: 'rgba(252,247,235,0.7)' }}>
              {tx('READY TO SMARTEN UP YOUR BUSINESS?', 'KLAAR OM UW BUSINESS SLIMMER TE MAKEN?')}
            </div>
            <h2 style={{
              fontSize: 'clamp(44px, 6vw, 88px)',
              fontWeight: 500, letterSpacing: '-0.028em',
              lineHeight: 1.0, margin: 0, color: 'var(--intigris-off-white)',
              textWrap: 'balance',
            }}>
              {tx("Let’s ", 'Laten we ')}<span style={{ color: 'var(--intigris-coral)', fontStyle: 'italic' }}>{tx('talk.', 'praten.')}</span>
            </h2>
            <p style={{
              marginTop: 24, fontSize: 17, fontWeight: 400, lineHeight: 1.55,
              color: 'rgba(252,247,235,0.8)', maxWidth: 520, margin: '24px 0 0 0',
            }}>
              {tx(
                'A 30-minute conversation with a senior consultant. We listen, ask precise questions, and give you a candid view on whether we are the right partner.',
                'Een gesprek van 30 minuten met een senior consultant. We luisteren, stellen scherpe vragen en geven je een eerlijk beeld of we de juiste partner zijn.'
              )}
            </p>
          </div>

          {/* ----- RIGHT: CTAs + trust line ----- */}
          <div className="cta-actions" style={{
            display: 'flex', flexDirection: 'column', gap: 28,
            alignItems: 'flex-start',
          }}>
            <div style={{
              display: 'flex', gap: 12, flexWrap: 'wrap',
            }}>
              <button className="btn btn-primary btn-lg" onClick={onCta}>
                {tx('Book a 30-min call', 'Plan een gesprek van 30 minuten')} <span className="arrow">→</span>
              </button>
              <button className="btn btn-outline-light btn-lg">
                info@intigris.nl
              </button>
            </div>

            <div style={{
              paddingTop: 20,
              borderTop: '1px solid rgba(252,247,235,0.18)',
              display: 'flex', flexDirection: 'column', gap: 6,
              fontSize: 12, color: 'rgba(252,247,235,0.65)', fontWeight: 400,
              letterSpacing: '0.06em', textTransform: 'uppercase',
              alignSelf: 'stretch',
            }}>
              <span>{tx('Salesforce Consulting Partner', 'Salesforce Consulting Partner')}</span>
              <span>{tx('AWS Partner Network', 'AWS Partner Network')}</span>
              <span>{tx('Since 2010', 'Sinds 2010')}</span>
            </div>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 900px) {
          #cta .cta-split { grid-template-columns: 1fr !important; gap: 36px !important; }
        }
      ` }} />
    </section>
  );
}

function SiteFooter({ divider }) {
  const rootRef = React.useRef(null);

  // Most pages end in the coral newsletter band, which separates itself from the
  // cream footer perfectly well. Pages that end in cream content (Privacy,
  // Cookies, Blog) merge into the footer with no visible boundary, so those need
  // a hairline. Rather than flag each page by hand and have to remember it on the
  // next one, look at whatever sits directly above and decide.
  //
  // Pass divider={true} or divider={false} to override.
  const [autoDivider, setAutoDivider] = React.useState(false);

  React.useEffect(() => {
    if (divider !== undefined || !rootRef.current) return;
    // Skip back over <style> and <script> tags, which components emit and which
    // have no background of their own.
    let prev = rootRef.current.previousElementSibling;
    while (prev && /^(STYLE|SCRIPT|LINK)$/.test(prev.tagName)) prev = prev.previousElementSibling;
    if (!prev) return setAutoDivider(true);          // footer is the whole page
    const above = win.getComputedStyle(prev).backgroundColor;
    const mine = win.getComputedStyle(rootRef.current).backgroundColor;
    // A transparent block above means the body's cream shows through, which is
    // exactly the case we want to draw a line for.
    // A gradient (e.g. the coral newsletter band) has a transparent background-color but is not see-through.
    const hasImage = win.getComputedStyle(prev).backgroundImage !== 'none';
    const seeThrough = !hasImage && /^rgba\(0, 0, 0, 0\)$|transparent/.test(above);
    setAutoDivider(seeThrough || above === mine);
  }, [divider]);

  const showDivider = divider !== undefined ? divider : autoDivider;
  /* New footer designs to compare (Bing 2026-12-07): ?ft=1..5 (temporary). Same content; cream background. */
  const [fv, setFv] = React.useState(0);
  React.useEffect(() => { const q = Number(new URLSearchParams(win.location.search).get('ft')); if (q >= 1 && q <= 5) setFv(q); }, []);
  if (fv) return <FooterDesign v={fv} showDivider={showDivider} />;
  const COL = (title, items) => (
    <div>
      <div style={{
        fontSize: 11, letterSpacing: '0.18em', textTransform: 'uppercase',
        fontWeight: 600, color: 'var(--intigris-coral)',
        marginBottom: 18,
        display: 'inline-flex', alignItems: 'center', gap: 8,
      }}>
        <span aria-hidden style={{
          width: 18, height: 1, background: 'var(--intigris-coral)', display: 'inline-block',
        }} />
        <span style={{ color: 'var(--intigris-dark-brown)' }}>{title}</span>
      </div>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 10 }}>
        {items.map((it, i) => {
          const label = typeof it === 'string' ? it : it.label;
          const href = typeof it === 'string' ? undefined : it.href;
          const external = href && /^https?:/.test(href);
          return (
            <li key={i}>
              <a
                href={href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                style={{
                  color: 'var(--intigris-dark-brown)',
                  textDecoration: 'none',
                  fontSize: 14, fontWeight: 400,
                  cursor: 'pointer',
                  transition: 'color 140ms var(--ease-out)',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--intigris-coral)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--intigris-dark-brown)'}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
    </div>
  );

  return (
    <footer ref={rootRef} style={{
      background: 'var(--intigris-off-white)',
      color: 'var(--intigris-dark-brown)',
      paddingTop: 88, paddingBottom: 32,
      borderTop: showDivider ? '1px solid var(--border)' : 'none',
    }}>
      <div className="container-wide">
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1.7fr 1fr 1fr 1fr',
          gap: 56,
          paddingBottom: 56,
          borderBottom: '1px solid rgba(64,35,1,0.16)',
          alignItems: 'start',
        }}>
          <div>
            <img src={"/assets/logo-coral.png"} alt="intigris" style={{ height: 64, marginBottom: 28, display: 'block' }} />
            <p style={{
              fontSize: 16, fontWeight: 400, lineHeight: 1.5,
              color: 'var(--intigris-dark-brown)', maxWidth: 340,
              margin: 0,
            }}>
              {tx(
                'We bring into focus what you need, then we implement it so you can move forward.',
                'We brengen scherp in beeld wat je nodig hebt en implementeren het, zodat je vooruit kunt.'
              )}
            </p>
            {/* 16px, matching the tagline above it. */}
            <div style={{
              marginTop: 28,
              fontSize: 16, color: 'rgba(64,35,1,0.9)', lineHeight: 1.6, fontWeight: 400,
            }}>
              Asterweg 71, 1031 HM,<br/>
              Amsterdam, Noord-Holland<br/>
              {tx('The Netherlands', 'Nederland')}
            </div>
            <div style={{
              marginTop: 14,
              fontSize: 16, color: 'rgba(64,35,1,0.9)', lineHeight: 1.55, fontWeight: 400,
            }}>
              {/* Class, not inline styles, so the :hover rule below can win. */}
              <a href="mailto:info@intigris.nl" className="footer-email">info@intigris.nl</a>
            </div>
          </div>

          {COL(tx('SERVICES', 'DIENSTEN'), [{ label: 'Sales Cloud', href: lp("/quickstarts/sales-cloud") }, { label: 'Field Service', href: lp("/quickstarts/field-service") }, { label: 'Service Cloud', href: lp("/quickstarts/service-cloud") }, 'Integrations', { label: 'Agentforce', href: lp("/quickstarts/agentforce") }, 'Data 360', 'FieldBuddy', 'Experience Cloud'])}
          {COL(tx('SOLUTIONS', 'OPLOSSINGEN'), ['Salesforce Consulting', 'Integration Development', 'Field Service Consulting', { label: tx('Salesforce Quickstarts', 'Salesforce Quickstarts'), href: lp("/quickstarts") }, 'ISA Academy'])}
          {COL(tx('COMPANY', 'BEDRIJF'), [{ label: tx('About', 'Over ons'), href: lp("/company") }, { label: 'Blog', href: lp("/blog") }, { label: tx('Careers', 'Werken bij'), href: lp("/careers") }, { label: tx('Contact', 'Contact'), href: lp("/contact") }, 'LinkedIn', { label: tx('Admin', 'Admin'), href: 'https://intigris-admin.netlify.app' }])}
        </div>

        {/* 14px matches the column links and the address block above, so the
            bottom bar no longer reads as fine print. */}
        <div style={{
          marginTop: 26,
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: 18,
          fontSize: 14, color: 'rgba(64,35,1,0.85)', fontWeight: 400,
        }}>
          <div>© 2026 Intigris B.V. · KvK 50050168</div>
          {/* Styling lives in the CSS below rather than inline, because an inline
              color would outrank the :hover rule. */}
          <div className="footer-legal" style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'center' }}>
            {/* NLdigital terms: the Dutch edition is the binding one, the English is a translation. */}
            <a
              href={tx("/legal/NLdigital-Terms-EN.pdf", "/legal/NLdigital-Voorwaarden-NL.pdf")}
              target="_blank"
              rel="noopener"
            >
              {tx('Terms', 'Voorwaarden')}
            </a>
            <a href={lp("/privacy")}>{tx('Privacy', 'Privacy')}</a>
            {/* Cookies covers withdrawing consent too: that page carries the
                "Change my cookie preferences" button, so there is no separate link here. */}
            <a href={lp("/cookies")}>{tx('Cookies', 'Cookies')}</a>
          </div>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{ __html: `
        /* Terms / Privacy / Cookies and the email address. Coral on hover to match
           the columns above, plus a hairline that wipes in from the left. */
        .footer-legal a,
        .footer-email {
          position: relative;
          color: inherit;
          text-decoration: none;
          transition: color 140ms var(--ease-out);
        }
        .footer-legal a::after,
        .footer-email::after {
          content: '';
          position: absolute;
          left: 0; right: 0; bottom: -3px;
          height: 1px;
          background: var(--intigris-coral);
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 220ms var(--ease-out);
        }
        .footer-legal a:hover,
        .footer-legal a:focus-visible,
        .footer-email:hover,
        .footer-email:focus-visible { color: var(--intigris-coral); }
        .footer-legal a:hover::after,
        .footer-legal a:focus-visible::after,
        .footer-email:hover::after,
        .footer-email:focus-visible::after { transform: scaleX(1); }
        /* Keyboard users get the same affordance, not a browser default outline. */
        .footer-legal a:focus-visible,
        .footer-email:focus-visible { outline: none; }
        /* Respect a reduced-motion preference: colour still changes, the line
           just appears instead of sliding. */
        @media (prefers-reduced-motion: reduce) {
          .footer-legal a::after,
          .footer-email::after { transition: none; }
        }

        @media (max-width: 900px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 560px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      ` }} />
    </footer>
  );
}

/* ---- New footer designs F1-F5 (Bing 2026-12-07): same content as above, cream background ---- */
const FT_DATA = () => ({
  tagline: tx('We bring into focus what you need, then we implement it so you can move forward.', 'We brengen scherp in beeld wat je nodig hebt en implementeren het, zodat je vooruit kunt.'),
  address: ['Asterweg 71, 1031 HM,', 'Amsterdam, Noord-Holland', tx('The Netherlands', 'Nederland')],
  email: 'info@intigris.nl',
  cols: [
    [tx('Services', 'Diensten'), [{ label: 'Sales Cloud', href: lp('/quickstarts/sales-cloud') }, { label: 'Field Service', href: lp('/quickstarts/field-service') }, { label: 'Service Cloud', href: lp('/quickstarts/service-cloud') }, 'Integrations', { label: 'Agentforce', href: lp('/quickstarts/agentforce') }, 'Data 360', 'FieldBuddy', 'Experience Cloud']],
    [tx('Solutions', 'Oplossingen'), ['Salesforce Consulting', 'Integration Development', 'Field Service Consulting', { label: 'Salesforce Quickstarts', href: lp('/quickstarts') }, 'ISA Academy']],
    [tx('Company', 'Bedrijf'), [{ label: tx('About', 'Over ons'), href: lp('/company') }, { label: 'Blog', href: lp('/blog') }, { label: tx('Careers', 'Werken bij'), href: lp('/careers') }, { label: tx('Contact', 'Contact'), href: lp('/contact') }, 'LinkedIn', { label: tx('Admin', 'Admin'), href: 'https://intigris-admin.netlify.app' }]],
  ],
  legal: [
    { label: tx('Terms', 'Voorwaarden'), href: tx('/legal/NLdigital-Terms-EN.pdf', '/legal/NLdigital-Voorwaarden-NL.pdf'), ext: true },
    { label: tx('Privacy', 'Privacy'), href: lp('/privacy') },
    { label: tx('Cookies', 'Cookies'), href: lp('/cookies') },
  ],
  copy: '© 2026 Intigris B.V. · KvK 50050168',
});
const FtLink = ({ it }) => {
  const label = typeof it === 'string' ? it : it.label, href = typeof it === 'string' ? undefined : it.href;
  const external = href && /^https?:/.test(href);
  return href
    ? <a className="ftx-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{label}</a>
    : <span className="ftx-link ftx-link--plain">{label}</span>;
};
const FtCols = ({ d, cls = '' }) => d.cols.map(([t, items]) => (
  <div key={t} className={'ftx-col ' + cls}>
    <div className="ftx-h"><i />{t}</div>
    <ul>{items.map((it, i) => <li key={i}><FtLink it={it} /></li>)}</ul>
  </div>
));
const FtLegal = ({ d }) => (
  <div className="ftx-bottom">
    <span>{d.copy}</span>
    <span className="ftx-legal">{d.legal.map((l) => <a key={l.label} className="ftx-link" href={l.href} target={l.ext ? '_blank' : undefined} rel={l.ext ? 'noopener' : undefined}>{l.label}</a>)}</span>
  </div>
);
const FtAddress = ({ d }) => <address className="ftx-addr">{d.address.map((l) => <span key={l}>{l}</span>)}</address>;
const FtMail = ({ d, big }) => <a className={'ftx-mail' + (big ? ' ftx-mail--big' : '')} href={'mailto:' + d.email}>{d.email}{big && <span aria-hidden="true"> →</span>}</a>;
function FooterDesign({ v, showDivider }) {
  const d = FT_DATA();
  const spot = (e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty('--mx', (e.clientX - r.left) + 'px'); e.currentTarget.style.setProperty('--my', (e.clientY - r.top) + 'px'); };
  const logo = (cls = '') => <img className={'ftx-logo ' + cls} src={v === 5 ? '/assets/logo-off-white-tight.png' : '/assets/logo-coral.png'} alt="intigris" />;
  return (
    <footer className={'ftx ftx--' + v + (showDivider ? ' ftx--divider' : '')}>
      <div className="container-wide">
        {v === 1 && (<>
          <div className="ftx1-top">
            <p className="ftx-statement">{d.tagline}</p>
            <div className="ftx1-contact"><FtMail d={d} big /><FtAddress d={d} /></div>
          </div>
          <div className="ftx-cols">{<FtCols d={d} />}</div>
          <FtLegal d={d} />
          <img className="ftx1-giant" src="/assets/logo-coral.png" alt="" aria-hidden="true" />
        </>)}
        {v === 2 && (<>
          <div className="ftx2">
            <div className="ftx-card ftx-card--brand ftx-spot" onPointerMove={spot}>{logo()}<p>{d.tagline}</p><FtAddress d={d} /><FtMail d={d} /></div>
            {d.cols.map(([t, items]) => (
              <div key={t} className="ftx-card ftx-spot" onPointerMove={spot}>
                <div className="ftx-h"><i />{t}</div>
                <ul>{items.map((it, i) => <li key={i}><FtLink it={it} /></li>)}</ul>
              </div>
            ))}
          </div>
          <FtLegal d={d} />
        </>)}
        {v === 3 && (<>
          <div className="ftx3">
            <div className="ftx3-l">
              {logo()}
              <h2 className="ftx3-h">{tx('Let’s talk.', 'Laten we praten.')}</h2>
              <FtMail d={d} big />
              <p>{d.tagline}</p>
              <FtAddress d={d} />
            </div>
            <div className="ftx-cols ftx3-cols"><FtCols d={d} /></div>
          </div>
          <FtLegal d={d} />
        </>)}
        {v === 4 && (
          <div className="ftx4">
            {logo()}
            <p className="ftx4-tag">{d.tagline}</p>
            <div className="ftx4-groups">
              {d.cols.map(([t, items]) => (
                <div key={t} className="ftx4-row"><span className="ftx-h"><i />{t}</span><span className="ftx4-links">{items.map((it, i) => <FtLink key={i} it={it} />)}</span></div>
              ))}
            </div>
            <div className="ftx4-contact"><FtMail d={d} /><span className="ftx4-dot">·</span><span>{d.address.join(' ')}</span></div>
            <FtLegal d={d} />
          </div>
        )}
        {v === 5 && (
          <div className="ftx5 ftx-spot" onPointerMove={spot}>
            <div className="ftx5-top">
              <div className="ftx5-brand">{logo()}<p>{d.tagline}</p><FtAddress d={d} /><FtMail d={d} /></div>
              <div className="ftx-cols"><FtCols d={d} /></div>
            </div>
            <FtLegal d={d} />
          </div>
        )}
      </div>
      <style dangerouslySetInnerHTML={{ __html: FTX_CSS }} />
    </footer>
  );
}
const FTX_CSS = `
.ftx { --ft-coral: var(--intigris-coral, #ff5f36); --ft-ink: var(--intigris-dark-brown, #402301); --ft-cream: var(--intigris-off-white, #fcf7eb); --ft-mono: var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace);
  background: var(--ft-cream); color: var(--ft-ink); padding: clamp(64px, 8vw, 96px) 0 32px; }
.ftx--divider { border-top: 1px solid var(--border, rgba(64,35,1,.14)); }
.ftx-logo { display: block; height: 48px; width: auto; align-self: flex-start; flex: none; } /* never stretch in column layouts */
.ftx-h { display: inline-flex; align-items: center; gap: 10px; margin-bottom: 16px; font-family: var(--ft-mono); font-size: 11.5px; letter-spacing: .14em; text-transform: uppercase; color: var(--ft-coral); }
.ftx-h i { width: 6px; height: 6px; border-radius: 2px; background: currentColor; }
.ftx-col ul, .ftx-card ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.ftx-link { position: relative; color: inherit; text-decoration: none; font-size: 14.5px; transition: color .15s ease; }
a.ftx-link::after { content: ''; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px; background: var(--ft-coral); transform: scaleX(0); transform-origin: left; transition: transform .25s cubic-bezier(.22,.61,.36,1); }
a.ftx-link:hover, a.ftx-link:focus-visible { color: var(--ft-coral); outline: none; } a.ftx-link:hover::after, a.ftx-link:focus-visible::after { transform: scaleX(1); }
.ftx-link--plain { opacity: .85; }
.ftx-addr { font-style: normal; display: grid; gap: 2px; font-size: 15px; line-height: 1.5; opacity: .9; }
.ftx-mail { color: inherit; text-decoration: none; font-size: 15px; border-bottom: 1px solid rgba(64,35,1,.25); padding-bottom: 2px; transition: color .15s ease, border-color .15s ease; justify-self: start; align-self: flex-start; }
.ftx-mail:hover { color: var(--ft-coral); border-color: var(--ft-coral); }
.ftx-mail--big { font-size: clamp(24px, 2.6vw, 38px); font-weight: 500; letter-spacing: -.03em; border-bottom-width: 2px; }
.ftx-mail--big span { display: inline-block; transition: transform .3s cubic-bezier(.22,.61,.36,1); } .ftx-mail--big:hover span { transform: translateX(6px); }
.ftx-cols { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(24px, 4vw, 56px); }
.ftx-bottom { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 16px; margin-top: 44px; padding-top: 22px; border-top: 1px solid rgba(64,35,1,.14); font-size: 14px; opacity: .9; }
.ftx-legal { display: flex; gap: 24px; flex-wrap: wrap; }
.ftx-spot { position: relative; isolation: isolate; }
.ftx-spot::before { content: ''; position: absolute; inset: 0; border-radius: inherit; z-index: -1; opacity: 0; transition: opacity .3s; pointer-events: none; background: radial-gradient(380px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.12), transparent 65%); }
.ftx-spot:hover::before { opacity: 1; }
/* F1 · big statement + giant logo */
.ftx1-top { display: grid; grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr); gap: clamp(32px, 6vw, 96px); align-items: end; padding-bottom: clamp(40px, 5vw, 64px); margin-bottom: clamp(40px, 5vw, 64px); border-bottom: 1px solid rgba(64,35,1,.14); }
.ftx-statement { margin: 0; font-size: clamp(28px, 3.2vw, 46px); font-weight: 500; letter-spacing: -.035em; line-height: 1.1; max-width: 18em; }
.ftx1-contact { display: grid; gap: 18px; }
.ftx1-giant { display: block; width: 100%; max-width: 967px; height: auto; margin: clamp(40px, 6vw, 80px) 0 0; opacity: .95; }
/* F2 · cards */
.ftx2 { display: grid; grid-template-columns: minmax(0, 1.3fr) repeat(3, minmax(0, 1fr)); gap: 14px; align-items: stretch; }
.ftx-card { padding: 26px; border-radius: 24px; background: #fff; box-shadow: 0 20px 50px -36px rgba(64,35,1,.45), 0 0 0 1px rgba(64,35,1,.07); transition: box-shadow .3s ease, transform .3s cubic-bezier(.22,.61,.36,1); }
.ftx-card:hover { transform: translateY(-3px); box-shadow: 0 30px 60px -36px rgba(64,35,1,.5), 0 0 0 1px rgba(255,95,54,.3); }
.ftx-card--brand { display: flex; flex-direction: column; gap: 16px; } .ftx-card--brand p { margin: 0; font-size: 15px; line-height: 1.5; }
/* F3 · contact first */
.ftx3 { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.25fr); gap: clamp(40px, 7vw, 110px); align-items: start; }
.ftx3-l { display: flex; flex-direction: column; gap: 18px; }
.ftx3-h { margin: 18px 0 0; font-size: clamp(44px, 5.4vw, 80px); font-weight: 500; letter-spacing: -.05em; line-height: .95; color: inherit; }
.ftx3-l p { margin: 6px 0 0; font-size: 15px; line-height: 1.55; max-width: 26em; opacity: .85; }
.ftx3-cols { padding-top: 10px; }
/* F4 · centred minimal */
.ftx4 { display: grid; justify-items: center; text-align: center; gap: 22px; }
.ftx4 .ftx-logo { height: 54px; }
.ftx4-tag { margin: 0; font-size: 17px; line-height: 1.5; max-width: 30em; opacity: .9; }
.ftx4-groups { display: grid; gap: 14px; margin-top: 12px; width: 100%; max-width: 1000px; padding: 26px 0; border-top: 1px solid rgba(64,35,1,.14); border-bottom: 1px solid rgba(64,35,1,.14); }
.ftx4-row { display: flex; justify-content: center; align-items: baseline; flex-wrap: wrap; gap: 8px 22px; }
.ftx4-row .ftx-h { margin: 0 6px 0 0; }
.ftx4-links { display: inline-flex; flex-wrap: wrap; justify-content: center; gap: 6px 20px; }
.ftx4-contact { display: flex; flex-wrap: wrap; justify-content: center; align-items: baseline; gap: 10px; font-size: 15px; }
.ftx4-dot { opacity: .5; }
.ftx4 .ftx-bottom { width: 100%; margin-top: 10px; }
/* F5 · dark brown card on the cream */
.ftx5 { padding: clamp(32px, 4.5vw, 64px); border-radius: 32px; background: radial-gradient(60% 80% at 100% 0%, rgba(255,95,54,.22), transparent 60%), var(--ft-ink); color: var(--ft-cream); box-shadow: 0 40px 90px -40px rgba(64,35,1,.7); }
.ftx5 .ftx-spot::before, .ftx5.ftx-spot::before { background: radial-gradient(460px circle at var(--mx, 50%) var(--my, 50%), rgba(255,95,54,.18), transparent 65%); }
.ftx5-top { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1.6fr); gap: clamp(32px, 6vw, 96px); }
.ftx5-brand { display: flex; flex-direction: column; gap: 16px; } .ftx5-brand p { margin: 0; font-size: 15px; line-height: 1.55; opacity: .85; }
.ftx5 .ftx-mail { border-color: rgba(252,247,235,.3); }
.ftx5 .ftx-bottom { border-color: rgba(252,247,235,.14); }
.ftx--5 { padding-top: clamp(40px, 5vw, 64px); }
@media (max-width: 900px) {
  .ftx1-top, .ftx3, .ftx5-top { grid-template-columns: 1fr; }
  .ftx2 { grid-template-columns: 1fr 1fr; } .ftx-card--brand { grid-column: 1 / -1; }
  .ftx-cols { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) { .ftx2, .ftx-cols { grid-template-columns: 1fr; } }
@media (prefers-reduced-motion: reduce) { a.ftx-link::after { transition: none; } }
`;

export { SiteFinalCTA, SiteFooter };
