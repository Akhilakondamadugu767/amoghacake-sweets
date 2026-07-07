import React from 'react';
import { REVIEWS } from '../data/products';

// All verified Unsplash photo IDs
const GALLERY = [
  {
    id: 1,
    title: 'Fresh-Baked Every Morning',
    desc: 'Artisanal sourdough and crusty wheat loaves from our stone deck oven.',
    img: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=85',
    span: 'tall',
  },
  {
    id: 2,
    title: 'Custom Celebration Cakes',
    desc: 'Every cake designed to order — from pineapple to triple chocolate.',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800&auto=format&fit=crop&q=85',
    span: 'normal',
  },
  {
    id: 3,
    title: 'Street-Style Chats Counter',
    desc: 'Crispy Dahi Puri, Sev Puri, Pav Bhaji — made live with fresh ingredients.',
    img: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?w=800&auto=format&fit=crop&q=85',
    span: 'wide',
  },
  {
    id: 4,
    title: 'Sizzling Tandoori Platters',
    desc: 'Malai paneer tikka grilled on real charcoal. Smoky, fresh, delicious.',
    img: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=800&auto=format&fit=crop&q=85',
    span: 'normal',
  },
  {
    id: 5,
    title: 'The Amogha Cafe Experience',
    desc: 'Warm lights, filter coffee aromas, and happy customers — all day, every day.',
    img: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=800&auto=format&fit=crop&q=85',
    span: 'normal',
  },
];

const TRUST_ITEMS = [
  { icon: '🌿', title: '100% Pure Ingredients', desc: 'No artificial colours or preservatives. Ever.' },
  { icon: '⚡', title: 'Same-Day Delivery', desc: 'Order by 4 PM for doorstep delivery today.' },
  { icon: '🏆', title: 'Award-Winning Recipes', desc: 'Best Bakery 2023 & 2024 — Times Food Awards.' },
  { icon: '🔒', title: 'FSSAI Certified', desc: 'Commercial kitchen audited & certified monthly.' },
];

export default function ReviewSection() {
  return (
    <>
      {/* ═══ TRUST STRIP ═══════════════════════════════════════════════ */}
      <section className="trust-section">
        <div className="container trust-grid">
          {TRUST_ITEMS.map(t => (
            <div key={t.title} className="trust-card">
              <span className="trust-icon">{t.icon}</span>
              <div>
                <h4 className="trust-title">{t.title}</h4>
                <p className="trust-desc">{t.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ GALLERY ════════════════════════════════════════════════════ */}
      <section className="gallery-section" id="about-gallery">
        <div className="container">
          <p className="sec-label">Our Spaces</p>
          <h2 className="sec-title">Step Inside Amogha</h2>
          <p className="sec-sub">A peek at our bustling kitchen, vibrant chat counter, and cozy cafe.</p>

          {/* Desktop mosaic */}
          <div className="gallery-grid">
            {GALLERY.map(item => (
              <figure key={item.id} className={`gal-item gal-${item.span}`}>
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <figcaption className="gal-caption">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          {/* Mobile scroll strip */}
          <div className="gallery-mobile">
            {GALLERY.map(item => (
              <figure key={item.id} className="gal-mobile-item">
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  onError={e => { e.target.style.display = 'none'; }}
                />
                <figcaption>
                  <h4>{item.title}</h4>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ REVIEWS ════════════════════════════════════════════════════ */}
      <section className="reviews-section" id="reviews">
        <div className="container">
          <p className="sec-label">Testimonials</p>
          <h2 className="sec-title">What Our Customers Say</h2>
          <p className="sec-sub">Thousands of happy families trust Amogha for every special moment.</p>

          <div className="reviews-grid">
            {REVIEWS.map((r, i) => (
              <div key={r.id} className="review-card animate-fade-up" style={{ animationDelay: `${i * 100}ms` }}>
                <div className="rv-top">
                  <div className="rv-avatar">{r.name.charAt(0)}</div>
                  <div className="rv-meta">
                    <strong>{r.name}</strong>
                    <span>{r.city}</span>
                  </div>
                  <div className="rv-stars">{'★'.repeat(r.rating)}</div>
                </div>
                <blockquote>"{r.comment}"</blockquote>
                <time>{r.date}</time>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        /* ─── TRUST STRIP ─── */
        .trust-section {
          background: var(--brown);
          padding: 56px 0;
        }
        .trust-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 36px;
        }
        .trust-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
        }
        .trust-icon { font-size: 2rem; flex-shrink: 0; }
        .trust-title {
          font-family: var(--font-ui);
          font-size: .9rem;
          font-weight: 700;
          color: var(--gold-light);
          margin-bottom: 4px;
        }
        .trust-desc { font-size: .78rem; color: rgba(255,255,255,.55); line-height: 1.5; }

        /* ─── SECTION LABELS (shared) ─── */
        .sec-label {
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--gold-dark);
          margin-bottom: 8px;
        }
        .sec-title {
          font-family: var(--font-display);
          font-size: clamp(1.6rem, 3vw, 2.4rem);
          color: var(--brown);
          margin-bottom: 8px;
        }
        .sec-sub {
          font-size: .9rem;
          color: var(--text-muted);
          margin-bottom: 40px;
          max-width: 520px;
        }

        /* ─── GALLERY (desktop mosaic) ─── */
        .gallery-section { padding: 72px 0; background: var(--cream); }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-auto-rows: 220px;
          gap: 12px;
        }
        .gal-item {
          position: relative;
          overflow: hidden;
          border-radius: var(--r-md);
          cursor: pointer;
          margin: 0;
          background: var(--brown-dark);
        }
        .gal-normal { grid-column: span 1; }
        .gal-wide   { grid-column: span 2; }
        .gal-tall   { grid-column: span 1; grid-row: span 2; }
        .gal-item img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform .6s var(--ease);
        }
        .gal-item:hover img { transform: scale(1.1); }
        .gal-caption {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(26,14,8,.88) 30%, transparent 70%);
          padding: 20px;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          opacity: 0;
          transition: opacity var(--t-base) var(--ease);
        }
        .gal-item:hover .gal-caption { opacity: 1; }
        .gal-caption h4 {
          font-family: var(--font-display);
          font-size: 1rem;
          color: var(--gold-light);
          margin-bottom: 4px;
        }
        .gal-caption p { font-size: .75rem; color: rgba(255,255,255,.75); line-height: 1.4; }

        /* ─── GALLERY (mobile horizontal scroll) ─── */
        .gallery-mobile { display: none; }

        /* ─── REVIEWS ─── */
        .reviews-section { padding: 72px 0; background: var(--cream-dark); }
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
          gap: 20px;
        }
        .review-card {
          padding: 24px;
          border-radius: var(--r-lg);
          background: var(--white);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-sm);
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .rv-top {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .rv-avatar {
          width: 42px; height: 42px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--brown), var(--brown-medium));
          color: var(--gold-light);
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .rv-meta { flex: 1; display: flex; flex-direction: column; gap: 2px; }
        .rv-meta strong { font-family: var(--font-ui); font-size: .88rem; color: var(--brown); }
        .rv-meta span   { font-family: var(--font-ui); font-size: .72rem; color: var(--text-muted); }
        .rv-stars { color: var(--rating); font-size: .9rem; letter-spacing: 1px; }
        .review-card blockquote {
          font-size: .85rem;
          color: var(--text);
          line-height: 1.7;
          font-style: italic;
          border-left: 3px solid var(--gold);
          padding-left: 12px;
          margin: 0;
          flex: 1;
        }
        .review-card time {
          font-family: var(--font-ui);
          font-size: .7rem;
          color: var(--text-muted);
        }

        /* ═══════════════════════════════════════════════════
           RESPONSIVE
        ═══════════════════════════════════════════════════ */
        @media (max-width: 1024px) {
          .trust-grid { grid-template-columns: repeat(2, 1fr); gap: 24px; }
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
            grid-auto-rows: 200px;
          }
          .gal-tall { grid-row: span 1; }
          .gal-wide { grid-column: span 2; }
        }

        @media (max-width: 640px) {
          /* Trust */
          .trust-section { padding: 40px 0; }
          .trust-grid { grid-template-columns: 1fr 1fr; gap: 20px; }
          .trust-icon { font-size: 1.5rem; }
          .trust-title { font-size: .82rem; }

          /* Gallery – hide mosaic, show horizontal scroll */
          .gallery-section { padding: 48px 0; }
          .gallery-grid { display: none; }
          .gallery-mobile {
            display: flex;
            gap: 12px;
            overflow-x: auto;
            scrollbar-width: none;
            padding-bottom: 8px;
            -webkit-overflow-scrolling: touch;
          }
          .gallery-mobile::-webkit-scrollbar { display: none; }
          .gal-mobile-item {
            flex-shrink: 0;
            width: 240px;
            height: 160px;
            border-radius: var(--r-md);
            overflow: hidden;
            position: relative;
            margin: 0;
            background: var(--brown-dark);
          }
          .gal-mobile-item img {
            width: 100%; height: 100%;
            object-fit: cover;
          }
          .gal-mobile-item figcaption {
            position: absolute;
            bottom: 0; left: 0; right: 0;
            padding: 10px 12px;
            background: linear-gradient(to top, rgba(26,14,8,.85) 0%, transparent 100%);
          }
          .gal-mobile-item figcaption h4 {
            font-family: var(--font-ui);
            font-size: .72rem;
            font-weight: 700;
            color: var(--gold-light);
          }

          /* Reviews */
          .reviews-section { padding: 48px 0; }
          .reviews-grid { grid-template-columns: 1fr; }
        }

        @media (max-width: 400px) {
          .trust-grid { grid-template-columns: 1fr; gap: 16px; }
        }
      `}</style>
    </>
  );
}
