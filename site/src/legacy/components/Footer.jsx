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
  /* Column titles in the style of the new pages (Bing 2026-12-07): mono font, a small coral square, coral text.
     Footer designs F1-F5 were tried and not chosen: git history 2a970e0. */
  const COL = (title, items) => (
    <div>
      <div style={{
        fontFamily: 'var(--font-mono, ui-monospace, SFMono-Regular, Menlo, monospace)',
        fontSize: 11.5, letterSpacing: '0.14em', textTransform: 'uppercase',
        fontWeight: 400, color: 'var(--intigris-coral)',
        marginBottom: 18,
        display: 'inline-flex', alignItems: 'center', gap: 10,
      }}>
        <span aria-hidden style={{
          width: 6, height: 6, borderRadius: 2, background: 'var(--intigris-coral)', display: 'inline-block',
        }} />
        <span>{title}</span>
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
            <div style={{ marginTop: 22 }}>
              {/* The email as a button, like 'Plan a call' in the coral card (Bing 2026-12-07): envelope icon, address, arrow. */}
              <a href="mailto:info@intigris.nl" className="footer-mail-btn">
                <svg className="footer-mail-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="5" width="18" height="14" rx="3" /><path d="M4 7l8 6 8-6" />
                </svg>
                info@intigris.nl
                <span className="footer-mail-arrow" aria-hidden="true">→</span>
              </a>
            </div>
          </div>

          {/* Bing 2026-12-07: AI solutions | Salesforce solutions (the former 'Services' list) | Company.
              The former 'Solutions' column (Salesforce Consulting, Integration Development, Field Service Consulting,
              Salesforce Quickstarts, ISA Academy) was dropped. /ai-workshops and /ai-implementations are future pages. */}
          {COL(tx('AI SOLUTIONS', 'AI-OPLOSSINGEN'), [{ label: 'Workshops', href: lp("/ai-workshops") }, { label: tx('AI-ify scan', 'AI-ify-scan'), href: lp("/ai-ify-scan") }, { label: tx('Implementations', 'Implementaties'), href: lp("/ai-implementations") }])}
          {COL(tx('SALESFORCE SOLUTIONS', 'SALESFORCE-OPLOSSINGEN'), [{ label: 'Sales Cloud', href: lp("/quickstarts/sales-cloud") }, { label: 'Field Service', href: lp("/quickstarts/field-service") }, { label: 'Service Cloud', href: lp("/quickstarts/service-cloud") }, 'Integrations', { label: 'Agentforce', href: lp("/quickstarts/agentforce") }, 'Data 360', 'FieldBuddy', 'Experience Cloud'])}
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
        /* The email as a button (Bing 2026-12-07), like 'Plan a call' in the coral card:
           white, the card's rounded corners, coral envelope left, arrow right; lifts on hover. */
        .footer-mail-btn {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 14px 20px; border-radius: 16px;
          background: #fff; color: var(--intigris-dark-brown); text-decoration: none;
          font-size: 15.5px; font-weight: 500;
          box-shadow: 0 14px 30px -18px rgba(64,35,1,.45), 0 0 0 1px rgba(64,35,1,.08);
          transition: transform .3s cubic-bezier(.22,.61,.36,1), box-shadow .3s ease;
        }
        .footer-mail-btn:hover, .footer-mail-btn:focus-visible { transform: translateY(-2px); box-shadow: 0 20px 36px -16px rgba(64,35,1,.5), 0 0 0 1px rgba(255,95,54,.35); outline: none; }
        .footer-mail-ico { width: 19px; height: 19px; flex: none; color: var(--intigris-coral); }
        .footer-mail-btn:hover .footer-mail-ico { animation: footerMailHop .6s ease; }
        @keyframes footerMailHop { 0%, 100% { transform: none; } 35% { transform: translateY(-3px) rotate(-8deg); } 65% { transform: translateY(1px) rotate(4deg); } }
        .footer-mail-arrow { display: inline-block; transition: transform .3s cubic-bezier(.22,.61,.36,1); }
        .footer-mail-btn:hover .footer-mail-arrow { transform: translateX(5px); }
        @media (prefers-reduced-motion: reduce) { .footer-mail-btn:hover .footer-mail-ico { animation: none; } }
        /* (earlier email link style, no longer used) */
        .footer-email { color: var(--intigris-coral); }
        .footer-email::before {
          content: ''; position: absolute; left: 0; right: 0; bottom: -3px; height: 1px;
          background: var(--intigris-coral); opacity: .35;
        }
        .footer-email::after { height: 1.5px; bottom: -3.25px; }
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

export { SiteFinalCTA, SiteFooter };
