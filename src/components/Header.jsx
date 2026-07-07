import React, { useState, useEffect } from 'react';
import { CITIES } from '../data/products';

export default function Header({ selectedCity, setSelectedCity, searchQuery, setSearchQuery, cartCount, onCartClick }) {
  const [scrolled,     setScrolled]     = useState(false);
  const [cityOpen,     setCityOpen]     = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [menuOpen,     setMenuOpen]     = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const r = () => { if (window.innerWidth > 768) { setMenuOpen(false); setMobileSearch(false); } };
    window.addEventListener('resize', r);
    return () => window.removeEventListener('resize', r);
  }, []);

  const isDark = !scrolled && !menuOpen;

  return (
    <>
      <header className={`site-header ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}>
        <div className="container hdr-inner">

          {/* ── LOGO ── */}
          <a href="/" className="hdr-logo" aria-label="Amogha Sweets Home">
            <div className="logo-icon-wrap">
              <span className="logo-star">✦</span>
            </div>
            <div className="logo-text-stack">
              <span className={`logo-main ${isDark ? 'light' : ''}`}>AMOGHA</span>
              <span className={`logo-sub ${isDark ? 'light' : ''}`}>Sweets · Bakers · Cafe</span>
            </div>
          </a>

          {/* ── DESKTOP: LOCATION ── */}
          <div className="hdr-location hdr-desktop-only">
            <button
              className={`loc-btn ${isDark ? 'dark-mode' : ''}`}
              onClick={() => setCityOpen(!cityOpen)}
              aria-expanded={cityOpen}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="loc-svg">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              <div className="loc-info">
                <span className={`loc-label ${isDark ? 'light' : ''}`}>Deliver to</span>
                <span className={`loc-city ${isDark ? 'light' : ''}`}>{selectedCity} <span className="loc-caret">▾</span></span>
              </div>
            </button>

            {cityOpen && (
              <>
                <div className="dropdown-backdrop" onClick={() => setCityOpen(false)} />
                <div className="city-menu glass animate-fade-in">
                  <p className="city-menu-title">Select City</p>
                  {CITIES.map(city => (
                    <button
                      key={city}
                      className={`city-opt ${selectedCity === city ? 'active' : ''}`}
                      onClick={() => { setSelectedCity(city); setCityOpen(false); }}
                    >
                      {selectedCity === city ? '● ' : '○ '}{city}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* ── DESKTOP: SEARCH ── */}
          <div className={`hdr-search hdr-desktop-only ${isDark ? 'dark-mode' : ''}`}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="search-svg">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="Search cakes, sweets, breads…"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              aria-label="Search products"
            />
            {searchQuery && (
              <button className="search-clear" onClick={() => setSearchQuery('')} aria-label="Clear">✕</button>
            )}
          </div>

          {/* ── RIGHT ACTIONS ── */}
          <div className="hdr-actions">
            {/* Mobile search toggle */}
            <button
              className={`hdr-icon-btn hdr-mobile-only ${isDark ? 'dark-mode' : ''}`}
              onClick={() => setMobileSearch(v => !v)}
              aria-label="Toggle search"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
                <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
              </svg>
            </button>

            {/* Desktop nav links */}
            <nav className="hdr-nav hdr-desktop-only">
              <a href="#reviews"      className={`nav-link ${isDark ? 'light' : ''}`}>Reviews</a>
              <a href="#about-gallery" className={`nav-link ${isDark ? 'light' : ''}`}>Our Cafe</a>
            </nav>

            {/* Cart */}
            <button className="cart-btn" onClick={onCartClick} aria-label={`Cart – ${cartCount} items`}>
              <div className="cart-icon-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                  <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <path d="M16 10a4 4 0 0 1-8 0"/>
                </svg>
                {cartCount > 0 && <span className="cart-badge">{cartCount > 9 ? '9+' : cartCount}</span>}
              </div>
              <span className="cart-label hdr-desktop-only">Cart</span>
            </button>

            {/* Hamburger */}
            <button
              className={`hamburger hdr-mobile-only ${isDark ? 'dark-mode' : ''} ${menuOpen ? 'open' : ''}`}
              onClick={() => setMenuOpen(v => !v)}
              aria-label="Toggle menu"
            >
              <span /><span /><span />
            </button>
          </div>
        </div>

        {/* ── MOBILE SEARCH BAR (expand on tap) ── */}
        {mobileSearch && (
          <div className="mobile-search-bar animate-fade-in">
            <div className="container">
              <div className="mobile-search-inner">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16" className="ms-icon">
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  autoFocus
                  type="search"
                  placeholder="Search cakes, sweets, breads…"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  aria-label="Search products"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} className="ms-clear">✕</button>
                )}
                <button onClick={() => setMobileSearch(false)} className="ms-done">Done</button>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ── MOBILE SLIDE-DOWN MENU ── */}
      {menuOpen && (
        <>
          <div className="mobile-menu-backdrop" onClick={() => setMenuOpen(false)} />
          <nav className="mobile-menu glass animate-fade-in">
            <div className="mobile-menu-city">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              <span>Delivering to {selectedCity}</span>
              <button className="mm-change" onClick={() => { setCityOpen(true); setMenuOpen(false); }}>Change</button>
            </div>
            <a href="#catalog-section" className="mm-link" onClick={() => setMenuOpen(false)}>🎂 Cakes & Pastries</a>
            <a href="#catalog-section" className="mm-link" onClick={() => setMenuOpen(false)}>🍬 Sweets & Savories</a>
            <a href="#catalog-section" className="mm-link" onClick={() => setMenuOpen(false)}>🍞 Fresh Bakes</a>
            <a href="#catalog-section" className="mm-link" onClick={() => setMenuOpen(false)}>☕ Cafe & Chats</a>
            <a href="#reviews"         className="mm-link" onClick={() => setMenuOpen(false)}>⭐ Customer Reviews</a>
            <a href="#about-gallery"   className="mm-link" onClick={() => setMenuOpen(false)}>📸 Our Cafe</a>
            <div className="mm-divider" />
            <div className="mm-cities">
              <p className="mm-cities-label">Delivery Cities</p>
              {CITIES.map(c => (
                <button
                  key={c}
                  className={`mm-city ${selectedCity === c ? 'active' : ''}`}
                  onClick={() => { setSelectedCity(c); setMenuOpen(false); }}
                >{c}</button>
              ))}
            </div>
          </nav>
        </>
      )}

      <style>{`
        /* ── Header ── */
        .site-header {
          position: fixed;
          top: 0; left: 0; right: 0;
          z-index: 90;
          height: var(--header-h);
          display: flex;
          flex-direction: column;
          justify-content: center;
          transition: background var(--t-base) var(--ease), box-shadow var(--t-base) var(--ease);
          background: transparent;
        }
        .site-header.scrolled,
        .site-header.menu-open {
          background: rgba(255,253,246,.95);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          box-shadow: 0 1px 0 rgba(62,39,35,.08), var(--shadow-sm);
        }

        .hdr-inner {
          display: flex;
          align-items: center;
          gap: 16px;
          height: var(--header-h);
        }

        /* ── Visibility helpers ── */
        .hdr-desktop-only { display: flex; }
        .hdr-mobile-only  { display: none; }

        /* ── Logo ── */
        .hdr-logo { display: flex; align-items: center; gap: 10px; flex-shrink: 0; text-decoration: none; }
        .logo-icon-wrap {
          width: 38px; height: 38px;
          border-radius: 9px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          display: flex; align-items: center; justify-content: center;
          box-shadow: var(--shadow-gold);
          flex-shrink: 0;
        }
        .logo-star { font-size: 1.2rem; color: var(--brown-dark); }
        .logo-text-stack { display: flex; flex-direction: column; line-height: 1; }
        .logo-main {
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 800;
          letter-spacing: 2px;
          color: var(--brown-dark);
          transition: color var(--t-fast);
        }
        .logo-main.light { color: #fff; }
        .logo-sub {
          font-family: var(--font-ui);
          font-size: .58rem;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--text-muted);
          transition: color var(--t-fast);
        }
        .logo-sub.light { color: rgba(255,255,255,.55); }

        /* ── Location ── */
        .hdr-location { position: relative; flex-shrink: 0; }
        .loc-btn {
          display: flex; align-items: center; gap: 8px;
          padding: 7px 12px;
          border-radius: var(--r-md);
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.2);
          transition: background var(--t-fast);
        }
        .loc-btn:not(.dark-mode) { background: var(--cream-dark); border-color: var(--border); }
        .loc-btn:hover { background: rgba(255,255,255,.22); }
        .loc-btn:not(.dark-mode):hover { background: var(--cream); }

        .loc-svg { width: 15px; height: 15px; color: var(--gold); flex-shrink: 0; }
        .loc-info { display: flex; flex-direction: column; align-items: flex-start; }
        .loc-label {
          font-family: var(--font-ui); font-size: .58rem; font-weight: 600;
          text-transform: uppercase; letter-spacing: .5px;
          color: rgba(255,255,255,.55); transition: color var(--t-fast);
        }
        .loc-label:not(.light) { color: var(--text-muted); }
        .loc-city {
          font-family: var(--font-ui); font-size: .8rem; font-weight: 700;
          color: #fff; transition: color var(--t-fast);
          display: flex; align-items: center; gap: 4px;
        }
        .loc-city:not(.light) { color: var(--brown); }
        .loc-caret { font-size: .68rem; opacity: .6; }

        .dropdown-backdrop { position: fixed; inset: 0; z-index: 10; }
        .city-menu {
          position: absolute; top: calc(100% + 10px); left: 0;
          min-width: 190px; padding: 10px;
          border-radius: var(--r-md); box-shadow: var(--shadow-lg); z-index: 20;
          display: flex; flex-direction: column; gap: 3px;
          background: var(--white); border: 1px solid var(--border);
        }
        .city-menu-title {
          font-family: var(--font-ui); font-size: .68rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: .8px;
          color: var(--text-muted); padding: 4px 10px 8px;
          border-bottom: 1px solid var(--border); margin-bottom: 4px;
        }
        .city-opt {
          padding: 8px 12px; border-radius: var(--r-sm);
          font-family: var(--font-ui); font-size: .83rem; font-weight: 500;
          color: var(--brown); text-align: left;
        }
        .city-opt:hover { background: var(--cream-dark); }
        .city-opt.active { background: rgba(212,175,55,.12); color: var(--gold-dark); font-weight: 700; }

        /* ── Desktop search ── */
        .hdr-search {
          flex: 1; max-width: 400px;
          display: flex; align-items: center; gap: 8px;
          padding: 0 12px; height: 40px;
          border-radius: var(--r-pill);
          background: rgba(255,255,255,.14);
          border: 1px solid rgba(255,255,255,.2);
          transition: background var(--t-base) var(--ease), border-color var(--t-base) var(--ease), box-shadow var(--t-base) var(--ease);
        }
        .hdr-search:not(.dark-mode) { background: var(--cream-dark); border-color: var(--border); }
        .hdr-search:focus-within {
          background: var(--white) !important;
          border-color: var(--gold) !important;
          box-shadow: 0 0 0 3px rgba(212,175,55,.18);
        }
        .search-svg { width: 15px; height: 15px; color: rgba(255,255,255,.5); flex-shrink: 0; }
        .hdr-search:not(.dark-mode) .search-svg { color: var(--text-muted); }
        .hdr-search:focus-within .search-svg { color: var(--gold); }
        .hdr-search input {
          flex: 1; background: transparent; border: none; outline: none;
          font-family: var(--font-ui); font-size: .85rem; color: #fff;
        }
        .hdr-search:not(.dark-mode) input { color: var(--brown); }
        .hdr-search:focus-within input { color: var(--brown) !important; }
        .hdr-search input::placeholder { color: rgba(255,255,255,.4); }
        .hdr-search:not(.dark-mode) input::placeholder { color: var(--text-muted); }
        .search-clear {
          color: var(--text-muted); font-size: .72rem;
          width: 18px; height: 18px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .search-clear:hover { background: var(--border); }

        /* ── Actions row ── */
        .hdr-actions { display: flex; align-items: center; gap: 12px; flex-shrink: 0; margin-left: auto; }

        /* ── Nav links ── */
        .hdr-nav { display: flex; align-items: center; gap: 20px; }
        .nav-link {
          font-family: var(--font-ui); font-size: .85rem; font-weight: 600;
          color: rgba(255,255,255,.7); position: relative; padding: 4px 0;
          transition: color var(--t-fast);
        }
        .nav-link:not(.light) { color: var(--text-muted); }
        .nav-link:hover { color: var(--gold) !important; }
        .nav-link::after {
          content: ''; position: absolute; bottom: 0; left: 0;
          height: 2px; width: 0; background: var(--gold);
          border-radius: 1px; transition: width var(--t-base) var(--ease);
        }
        .nav-link:hover::after { width: 100%; }

        /* ── Cart ── */
        .cart-btn {
          display: flex; align-items: center; gap: 7px;
          padding: 8px 18px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--brown-dark);
          border-radius: var(--r-pill);
          font-family: var(--font-ui); font-size: .85rem; font-weight: 700;
          box-shadow: var(--shadow-gold);
        }
        .cart-btn:hover { transform: translateY(-2px); box-shadow: 0 10px 24px rgba(212,175,55,.45); }
        .cart-icon-wrap { position: relative; display: flex; align-items: center; }
        .cart-badge {
          position: absolute; top: -7px; right: -7px;
          background: var(--rose); color: #fff;
          font-family: var(--font-ui); font-size: .58rem; font-weight: 800;
          min-width: 16px; height: 16px;
          border-radius: var(--r-pill); display: flex; align-items: center; justify-content: center;
          padding: 0 3px; border: 2px solid var(--white);
          animation: pulse-ring 1.6s infinite;
        }
        .cart-label { font-family: var(--font-ui); }

        /* ── Mobile icon button ── */
        .hdr-icon-btn {
          width: 38px; height: 38px;
          border-radius: 50%;
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.2);
          display: flex; align-items: center; justify-content: center;
          color: rgba(255,255,255,.85);
          transition: background var(--t-fast);
        }
        .hdr-icon-btn:not(.dark-mode) {
          background: var(--cream-dark); border-color: var(--border); color: var(--brown);
        }
        .hdr-icon-btn:hover { background: rgba(255,255,255,.22); }

        /* ── Hamburger ── */
        .hamburger {
          width: 38px; height: 38px;
          border-radius: var(--r-sm);
          background: rgba(255,255,255,.12);
          border: 1px solid rgba(255,255,255,.2);
          display: flex; flex-direction: column;
          align-items: center; justify-content: center; gap: 5px;
          cursor: pointer;
        }
        .hamburger:not(.dark-mode) { background: var(--cream-dark); border-color: var(--border); }
        .hamburger span {
          display: block; width: 18px; height: 2px;
          background: rgba(255,255,255,.85);
          border-radius: 1px;
          transition: transform var(--t-base) var(--ease), opacity var(--t-fast);
        }
        .hamburger:not(.dark-mode) span { background: var(--brown); }
        .hamburger.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hamburger.open span:nth-child(2) { opacity: 0; }
        .hamburger.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* ── Mobile search bar ── */
        .mobile-search-bar {
          background: var(--white);
          border-top: 1px solid var(--border);
          padding: 10px 0;
          position: absolute;
          top: var(--header-h);
          left: 0; right: 0;
          z-index: 89;
          box-shadow: var(--shadow-md);
        }
        .mobile-search-inner {
          display: flex; align-items: center; gap: 8px;
          padding: 8px 14px;
          border-radius: var(--r-pill);
          border: 1.5px solid var(--gold);
          background: var(--cream);
          box-shadow: 0 0 0 3px rgba(212,175,55,.15);
        }
        .ms-icon { color: var(--gold); flex-shrink: 0; }
        .mobile-search-inner input {
          flex: 1; background: transparent; border: none; outline: none;
          font-family: var(--font-ui); font-size: .9rem; color: var(--brown);
        }
        .mobile-search-inner input::placeholder { color: var(--text-muted); }
        .ms-clear {
          font-size: .72rem; color: var(--text-muted);
          width: 18px; height: 18px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .ms-clear:hover { background: var(--border); }
        .ms-done {
          font-family: var(--font-ui); font-size: .8rem; font-weight: 700;
          color: var(--gold-dark); padding: 2px 8px;
        }

        /* ── Mobile slide menu ── */
        .mobile-menu-backdrop {
          position: fixed; inset: 0; z-index: 88;
          background: rgba(0,0,0,.3);
        }
        .mobile-menu {
          position: fixed;
          top: var(--header-h); left: 0; right: 0;
          z-index: 89;
          background: rgba(255,253,246,.98);
          backdrop-filter: blur(20px);
          border-top: 1px solid var(--border);
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 2px;
          max-height: calc(100vh - var(--header-h));
          overflow-y: auto;
          box-shadow: var(--shadow-lg);
        }
        .mobile-menu-city {
          display: flex; align-items: center; gap: 8px;
          padding: 10px 12px;
          background: var(--cream-dark);
          border-radius: var(--r-md);
          font-family: var(--font-ui); font-size: .82rem;
          color: var(--text-muted);
          margin-bottom: 8px;
        }
        .mm-change {
          margin-left: auto;
          font-family: var(--font-ui); font-size: .75rem; font-weight: 700;
          color: var(--gold-dark);
          background: rgba(212,175,55,.12);
          padding: 4px 10px; border-radius: var(--r-pill);
        }
        .mm-link {
          padding: 13px 12px;
          border-radius: var(--r-md);
          font-family: var(--font-ui); font-size: .92rem; font-weight: 600;
          color: var(--brown);
          text-decoration: none;
          transition: background var(--t-fast);
        }
        .mm-link:hover { background: var(--cream-dark); }
        .mm-divider { height: 1px; background: var(--border); margin: 8px 0; }
        .mm-cities-label {
          font-family: var(--font-ui); font-size: .68rem; font-weight: 700;
          text-transform: uppercase; letter-spacing: .8px;
          color: var(--text-muted); padding: 4px 12px;
        }
        .mm-cities { display: flex; flex-wrap: wrap; gap: 8px; padding: 4px 4px 4px 12px; }
        .mm-city {
          padding: 6px 14px;
          border-radius: var(--r-pill);
          border: 1.5px solid var(--border);
          font-family: var(--font-ui); font-size: .8rem; font-weight: 600;
          color: var(--text-muted);
          background: var(--cream);
        }
        .mm-city:hover { border-color: var(--gold); color: var(--brown); }
        .mm-city.active { background: rgba(212,175,55,.1); border-color: var(--gold); color: var(--gold-dark); }

        /* ══════════════════════════════════════════════════
           RESPONSIVE BREAKPOINTS
        ══════════════════════════════════════════════════ */
        @media (max-width: 1024px) {
          .hdr-nav { display: none; }
        }

        @media (max-width: 768px) {
          .hdr-desktop-only { display: none !important; }
          .hdr-mobile-only  { display: flex !important; }
          .hdr-actions { gap: 8px; }
          .cart-btn { padding: 8px 14px; }
          .cart-label { display: none; }
        }

        @media (max-width: 400px) {
          .logo-sub { display: none; }
          .logo-main { font-size: 1.1rem; letter-spacing: 1.5px; }
        }
      `}</style>
    </>
  );
}
