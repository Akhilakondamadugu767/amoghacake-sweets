import React from 'react';

const LINKS_COL1 = [
  { label: 'Custom Cakes',     href: '#catalog-section' },
  { label: 'Indian Sweets',    href: '#catalog-section' },
  { label: 'Artisan Breads',   href: '#catalog-section' },
  { label: 'Cafe & Chats',     href: '#catalog-section' },
  { label: 'Gift Boxes',       href: '#catalog-section' },
];
const LINKS_COL2 = [
  { label: 'About Us',         href: '#about-gallery' },
  { label: 'Delivery Policy',  href: '#/' },
  { label: 'Refund Policy',    href: '#/' },
  { label: 'Bulk Orders',      href: '#/' },
  { label: 'Franchise',        href: '#/' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">

      {/* ── Floating WhatsApp ─────────────────────────────── */}
      <a
        href="https://wa.me/919876543210?text=Hi%20Amogha!%20I%27d%20like%20to%20order%20a%20custom%20cake."
        className="wa-fab"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
      >
        <svg viewBox="0 0 32 32" fill="currentColor">
          <path d="M16 0C7.163 0 0 7.163 0 16c0 2.821.737 5.469 2.027 7.771L0 32l8.461-2.004A15.93 15.93 0 0 0 16 32c8.837 0 16-7.163 16-16S24.837 0 16 0zm8.11 22.66c-.338.951-1.985 1.817-2.726 1.932-.7.109-1.582.155-2.55-.16-.59-.192-1.347-.447-2.305-.875-4.06-1.753-6.713-5.843-6.915-6.113-.2-.268-1.633-2.171-1.633-4.14 0-1.97 1.034-2.94 1.4-3.338.368-.398.8-.497 1.067-.497.268 0 .536.003.768.013.247.012.578-.094.905.69.338.8 1.15 2.77 1.25 2.97.1.2.167.434.033.702-.134.268-.2.434-.4.667-.2.234-.42.522-.6.7-.2.2-.408.416-.175.816.232.4 1.035 1.7 2.22 2.753 1.524 1.357 2.81 1.778 3.21 1.977.4.2.634.167.867-.1.233-.268.998-1.165 1.265-1.565.267-.4.534-.334.9-.2.368.133 2.335 1.1 2.735 1.3.4.2.667.3.767.467.1.167.1.967-.235 1.917z"/>
        </svg>
        <span className="wa-tooltip">Order on WhatsApp</span>
      </a>

      {/* ── Main footer grid ──────────────────────────────── */}
      <div className="footer-top">
        <div className="container footer-grid">

          {/* Brand col */}
          <div className="fc fc-brand">
            <div className="footer-logo">
              <div className="footer-logo-icon">✦</div>
              <div>
                <div className="footer-logo-name">AMOGHA</div>
                <div className="footer-logo-sub">Sweets · Bakers · Cafe</div>
              </div>
            </div>
            <p className="footer-about">
              Your one-stop destination for pure ghee traditional sweets, custom celebration cakes,
              artisan breads, and vibrant street-style chats. Made fresh, delivered with love.
            </p>
            <div className="fssai-chip">
              <span className="fssai-dot" />
              <div>
                <span className="fssai-title">FSSAI Certified</span>
                <span className="fssai-no">Lic. No. 12421999000234</span>
              </div>
            </div>
          </div>

          {/* Menu col */}
          <div className="fc">
            <h4 className="fc-head">Our Menu</h4>
            <ul className="fc-links">
              {LINKS_COL1.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Info col */}
          <div className="fc">
            <h4 className="fc-head">Information</h4>
            <ul className="fc-links">
              {LINKS_COL2.map(l => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>

          {/* Contact col */}
          <div className="fc fc-contact">
            <h4 className="fc-head">Find Us</h4>
            <div className="contact-item">
              <span>📍</span>
              <div>
                <strong>Amogha Sweets & Cafe</strong><br/>
                Opp. Metro Pillar 145, Main Ring Road,<br/>Bangalore – 560 001
              </div>
            </div>
            <div className="contact-item">
              <span>📞</span>
              <div>
                <a href="tel:+919876543210">+91 98765 43210</a><br/>
                <a href="tel:+918043218765">+91 80 4321 8765</a>
              </div>
            </div>
            <div className="contact-item">
              <span>✉️</span>
              <a href="mailto:support@amoghabakers.com">support@amoghabakers.com</a>
            </div>
            <div className="contact-item">
              <span>⏰</span>
              <div>Open Daily: <strong>8:00 AM – 11:00 PM</strong></div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────────── */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p>© {year} Amogha Sweets, Bakers & Cafe. All Rights Reserved.</p>
          <div className="social-icons">
            {['📘','📸','🐦','📺'].map((ic, i) => (
              <a key={i} href="#/" className="social-ic" aria-label={['Facebook','Instagram','Twitter','YouTube'][i]}>{ic}</a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .site-footer {
          background: var(--brown-dark);
          border-top: 3px solid var(--gold);
        }

        /* ── WhatsApp FAB ── */
        .wa-fab {
          position: fixed;
          bottom: 28px; right: 28px;
          z-index: 80;
          width: 56px; height: 56px;
          border-radius: 50%;
          background: #25D366;
          color: #fff;
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 6px 20px rgba(37,211,102,.45);
          transition: transform var(--t-base) var(--ease-bounce),
                      box-shadow var(--t-base) var(--ease);
        }
        .wa-fab svg { width: 28px; height: 28px; }
        .wa-fab:hover {
          transform: scale(1.12) rotate(-5deg);
          box-shadow: 0 10px 28px rgba(37,211,102,.55);
        }
        .wa-tooltip {
          position: absolute;
          right: 66px;
          background: var(--brown);
          color: #fff;
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 700;
          padding: 6px 12px;
          border-radius: var(--r-sm);
          border: 1px solid var(--gold);
          white-space: nowrap;
          opacity: 0;
          pointer-events: none;
          transform: translateX(8px);
          transition: opacity var(--t-base) var(--ease), transform var(--t-base) var(--ease);
        }
        .wa-fab:hover .wa-tooltip { opacity: 1; transform: translateX(0); }

        /* ── Top grid ── */
        .footer-top { padding: 64px 0 48px; }
        .footer-grid {
          display: grid;
          grid-template-columns: 1.8fr 1fr 1fr 1.4fr;
          gap: 48px;
        }

        /* Brand col */
        .fc-brand { display: flex; flex-direction: column; gap: 20px; }
        .footer-logo { display: flex; align-items: center; gap: 12px; }
        .footer-logo-icon {
          width: 42px; height: 42px;
          border-radius: 10px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          display: flex; align-items: center; justify-content: center;
          font-size: 1.3rem;
          color: var(--brown-dark);
          flex-shrink: 0;
        }
        .footer-logo-name {
          font-family: var(--font-display);
          font-size: 1.4rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: var(--gold-light);
          line-height: 1;
        }
        .footer-logo-sub {
          font-family: var(--font-ui);
          font-size: .62rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: rgba(255,255,255,.4);
        }
        .footer-about { font-size: .82rem; line-height: 1.7; color: rgba(255,255,255,.55); }

        .fssai-chip {
          display: flex;
          align-items: center;
          gap: 10px;
          background: rgba(255,255,255,.05);
          border: 1px solid rgba(255,255,255,.1);
          padding: 10px 16px;
          border-radius: var(--r-sm);
          width: fit-content;
        }
        .fssai-dot { width: 10px; height: 10px; border-radius: 50%; background: #4CAF50; flex-shrink: 0; }
        .fssai-title { display: block; font-family: var(--font-ui); font-size: .72rem; font-weight: 700; color: rgba(255,255,255,.8); }
        .fssai-no    { display: block; font-family: var(--font-ui); font-size: .65rem; color: rgba(255,255,255,.4); }

        /* Link cols */
        .fc { display: flex; flex-direction: column; gap: 14px; }
        .fc-head {
          font-family: var(--font-ui);
          font-size: .78rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--gold);
          padding-bottom: 10px;
          border-bottom: 1px solid rgba(255,255,255,.07);
        }
        .fc-links { list-style: none; display: flex; flex-direction: column; gap: 10px; }
        .fc-links a {
          font-family: var(--font-ui);
          font-size: .84rem;
          color: rgba(255,255,255,.5);
          transition: color var(--t-fast), padding-left var(--t-fast);
        }
        .fc-links a:hover { color: var(--gold-light); padding-left: 6px; }

        /* Contact */
        .fc-contact { gap: 14px; }
        .contact-item {
          display: flex;
          gap: 10px;
          font-family: var(--font-ui);
          font-size: .82rem;
          color: rgba(255,255,255,.5);
          line-height: 1.6;
        }
        .contact-item strong { color: rgba(255,255,255,.8); }
        .contact-item a { color: rgba(255,255,255,.5); }
        .contact-item a:hover { color: var(--gold-light); }

        /* ── Bottom bar ── */
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,.07);
          padding: 20px 0;
        }
        .footer-bottom-inner {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          flex-wrap: wrap;
        }
        .footer-bottom-inner p { font-family: var(--font-ui); font-size: .78rem; color: rgba(255,255,255,.35); }

        .social-icons { display: flex; gap: 12px; }
        .social-ic {
          font-size: 1.1rem;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(255,255,255,.06);
          display: flex; align-items: center; justify-content: center;
          border: 1px solid rgba(255,255,255,.08);
          transition: background var(--t-fast), transform var(--t-base) var(--ease-bounce);
        }
        .social-ic:hover { background: rgba(212,175,55,.15); transform: translateY(-3px); }

        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr; gap: 36px; } }
        @media (max-width: 600px)  {
          .footer-grid { grid-template-columns: 1fr; gap: 28px; }
          .footer-bottom-inner { flex-direction: column; text-align: center; }
        }
      `}</style>
    </footer>
  );
}
