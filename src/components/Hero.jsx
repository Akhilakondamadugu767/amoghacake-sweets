import React, { useState, useEffect, useRef } from 'react';

const SLIDES = [
  {
    id: 1,
    eyebrow: 'Handcrafted with Love',
    headline: 'Celebrate Every\nMoment Sweetly',
    subline: 'Custom-designed cakes, pure ghee sweets & artisan breads delivered fresh to your door — same day.',
    cta1: { text: 'Order Custom Cake', cat: 'cakes' },
    cta2: { text: 'Browse Full Menu', cat: 'all' },
    accent: '#D4AF37',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=1400&auto=format&fit=crop&q=85',
    tag: '🎂 Premium Cakes',
    stat1: { val: '50K+', label: 'Happy Customers' },
    stat2: { val: '4.9★', label: 'Average Rating' },
    stat3: { val: '2 Hrs', label: 'Express Delivery' },
  },
  {
    id: 2,
    eyebrow: 'Pure Desi Ghee Tradition',
    headline: 'Authentic Indian\nSweets & Savories',
    subline: 'Age-old family recipes made with premium cashews, saffron & pure Desi Ghee. The taste of heritage.',
    cta1: { text: 'Explore Sweets', cat: 'sweets' },
    cta2: { text: 'Gift Box Orders', cat: 'sweets' },
    accent: '#FF8F00',
    image: 'https://images.unsplash.com/photo-1666195290372-6a98bc5db0b6?w=1400&auto=format&fit=crop&q=85',
    tag: '🍬 Traditional Sweets',
    stat1: { val: '100%', label: 'Pure Ghee' },
    stat2: { val: '30+', label: 'Varieties Daily' },
    stat3: { val: 'FSSAI', label: 'Certified' },
  },
  {
    id: 3,
    eyebrow: 'Fresh from the Oven',
    headline: 'Artisan Bakes &\nCafe Specialties',
    subline: 'Sourdough loaves, buttery croissants, piping hot jalebis & fresh filter coffee — morning perfection.',
    cta1: { text: 'Fresh Bakes', cat: 'breads' },
    cta2: { text: 'Cafe & Chats', cat: 'cafe' },
    accent: '#6D4C41',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=1400&auto=format&fit=crop&q=85',
    tag: '🍞 Artisan Bakery',
    stat1: { val: 'Daily', label: 'Fresh Baked' },
    stat2: { val: '8 AM', label: 'Opens Sharp' },
    stat3: { val: 'No', label: 'Preservatives' },
  },
];

export default function Hero({ onCategorySelect }) {
  const [current, setCurrent] = useState(0);
  const [prev, setPrev] = useState(null);
  const [animating, setAnimating] = useState(false);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    if (animating || idx === current) return;
    setAnimating(true);
    setPrev(current);
    setCurrent(idx);
    setTimeout(() => { setAnimating(false); setPrev(null); }, 700);
  };

  const next = () => goTo((current + 1) % SLIDES.length);
  const prev_ = () => goTo((current - 1 + SLIDES.length) % SLIDES.length);

  useEffect(() => {
    timerRef.current = setInterval(next, 6500);
    return () => clearInterval(timerRef.current);
  }, [current]);

  const s = SLIDES[current];

  const handleCta = (cat) => {
    onCategorySelect(cat);
    document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">

      {/* ── Background Slides ────────────────────────────────── */}
      {SLIDES.map((slide, i) => (
        <div
          key={slide.id}
          className={`hero-bg ${i === current ? 'active' : ''} ${i === prev ? 'leaving' : ''}`}
          style={{ backgroundImage: `url(${slide.image})` }}
        />
      ))}

      {/* ── Gradient overlay ────────────────────────────────── */}
      <div className="hero-overlay" />

      {/* ── Decorative circles ──────────────────────────────── */}
      <div className="hero-deco hero-deco--tl" />
      <div className="hero-deco hero-deco--br" />

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="container hero-content" key={current}>
        <div className="hero-left animate-fade-up">

          {/* Tag pill */}
          <div className="hero-tag">
            <span>{s.tag}</span>
          </div>

          {/* Eyebrow */}
          <p className="hero-eyebrow">{s.eyebrow}</p>

          {/* Main headline */}
          <h1 className="hero-headline">
            {s.headline.split('\n').map((line, i) => (
              <span key={i} className={i === 1 ? 'headline-gold' : ''}>{line}<br /></span>
            ))}
          </h1>

          {/* Subline */}
          <p className="hero-subline">{s.subline}</p>

          {/* CTA row */}
          <div className="hero-actions">
            <button className="btn-primary hero-btn-primary" onClick={() => handleCta(s.cta1.cat)}>
              {s.cta1.text} →
            </button>
            <button className="btn-outline-white" onClick={() => handleCta(s.cta2.cat)}>
              {s.cta2.text}
            </button>
          </div>

          {/* Trust strip */}
          <div className="hero-trust">
            <span className="trust-item">✓ Same-day Delivery</span>
            <span className="trust-sep">·</span>
            <span className="trust-item">✓ FSSAI Certified</span>
            <span className="trust-sep">·</span>
            <span className="trust-item">✓ 100% Fresh</span>
          </div>
        </div>

        {/* ── Stats card ── */}
        <div className="hero-stats-card glass">
          <div className="stat-item">
            <span className="stat-val">{s.stat1.val}</span>
            <span className="stat-label">{s.stat1.label}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-val">{s.stat2.val}</span>
            <span className="stat-label">{s.stat2.label}</span>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <span className="stat-val">{s.stat3.val}</span>
            <span className="stat-label">{s.stat3.label}</span>
          </div>
        </div>
      </div>

      {/* ── Slide controls ──────────────────────────────────── */}
      <button className="hero-arrow left"  onClick={prev_}  aria-label="Previous">&#8249;</button>
      <button className="hero-arrow right" onClick={next}   aria-label="Next">&#8250;</button>

      {/* ── Dots ────────────────────────────────────────────── */}
      <div className="hero-dots">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            className={`dot ${i === current ? 'active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* ── Scroll nudge ────────────────────────────────────── */}
      <div className="scroll-nudge" onClick={() => document.getElementById('categories')?.scrollIntoView({ behavior:'smooth' })}>
        <div className="scroll-icon"><span /></div>
        <p>Scroll to explore</p>
      </div>

      <style>{`
        /* ── Wrapper ── */
        .hero {
          position: relative;
          height: 100vh;
          min-height: 640px;
          max-height: 900px;
          display: flex;
          align-items: center;
          overflow: hidden;
        }

        /* ── Background layers ── */
        .hero-bg {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
          opacity: 0;
          transition: opacity .7s ease;
          transform: scale(1.04);
        }
        .hero-bg.active  { opacity: 1; animation: heroZoom 7s ease forwards; }
        .hero-bg.leaving { opacity: 0; }

        @keyframes heroZoom {
          from { transform: scale(1.06); }
          to   { transform: scale(1); }
        }

        /* ── Overlay ── */
        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            105deg,
            rgba(10,5,2,.88)  0%,
            rgba(26,14,8,.75) 50%,
            rgba(26,14,8,.25) 100%
          );
        }

        /* ── Decorative blobs ── */
        .hero-deco {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .hero-deco--tl {
          width: 480px; height: 480px;
          background: radial-gradient(circle, rgba(212,175,55,.18) 0%, transparent 70%);
          top: -160px; left: -160px;
        }
        .hero-deco--br {
          width: 400px; height: 400px;
          background: radial-gradient(circle, rgba(233,30,99,.12) 0%, transparent 70%);
          bottom: -120px; right: 5%;
        }

        /* ── Content layout ── */
        .hero-content {
          position: relative;
          z-index: 2;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 40px;
          padding-bottom: 80px;
          padding-top: 40px;
          width: 100%;
        }

        .hero-left {
          max-width: 620px;
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        /* ── Tag pill ── */
        .hero-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .hero-tag span {
          background: rgba(212,175,55,.18);
          border: 1px solid rgba(212,175,55,.4);
          color: var(--gold-light);
          font-family: var(--font-ui);
          font-size: .8rem;
          font-weight: 700;
          padding: 6px 16px;
          border-radius: var(--r-pill);
          letter-spacing: .8px;
          text-transform: uppercase;
        }

        /* ── Eyebrow ── */
        .hero-eyebrow {
          font-family: var(--font-ui);
          font-size: .95rem;
          font-weight: 500;
          color: rgba(255,255,255,.65);
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        /* ── Headline ── */
        .hero-headline {
          font-family: var(--font-display);
          font-size: clamp(2.6rem, 5vw, 4.5rem);
          font-weight: 800;
          color: #fff;
          line-height: 1.1;
          letter-spacing: -.5px;
        }
        .headline-gold {
          background: linear-gradient(135deg, var(--gold-light), var(--gold));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* ── Subline ── */
        .hero-subline {
          font-size: 1.05rem;
          color: rgba(255,255,255,.75);
          line-height: 1.7;
          max-width: 520px;
        }

        /* ── Actions ── */
        .hero-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-top: 4px;
        }
        .hero-btn-primary {
          font-size: 1rem;
          padding: 14px 32px;
          border-radius: var(--r-pill);
        }

        /* ── Trust strip ── */
        .hero-trust {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          font-family: var(--font-ui);
        }
        .trust-item {
          font-size: .82rem;
          font-weight: 600;
          color: rgba(255,255,255,.6);
        }
        .trust-sep {
          color: rgba(255,255,255,.3);
        }

        /* ── Stats card ── */
        .hero-stats-card {
          flex-shrink: 0;
          display: flex;
          align-items: center;
          gap: 0;
          border-radius: var(--r-lg);
          overflow: hidden;
          box-shadow: var(--shadow-xl);
          animation: fadeUp .6s .4s var(--ease) both;
        }
        .stat-item {
          padding: 24px 28px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
        }
        .stat-val {
          font-family: var(--font-display);
          font-size: 1.7rem;
          font-weight: 700;
          color: var(--brown-dark);
          line-height: 1;
        }
        .stat-label {
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 600;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: .5px;
          text-align: center;
        }
        .stat-divider {
          width: 1px;
          height: 40px;
          background: var(--border);
          flex-shrink: 0;
        }

        /* ── Arrows ── */
        .hero-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 5;
          width: 52px; height: 52px;
          border-radius: 50%;
          background: rgba(255,255,255,.1);
          border: 1px solid rgba(255,255,255,.2);
          color: #fff;
          font-size: 2.2rem;
          display: flex;
          align-items: center;
          justify-content: center;
          line-height: 1;
        }
        .hero-arrow:hover {
          background: rgba(255,255,255,.22);
          border-color: var(--gold);
          transform: translateY(-50%) scale(1.08);
        }
        .hero-arrow.left  { left: 28px; }
        .hero-arrow.right { right: 28px; }

        /* ── Dots ── */
        .hero-dots {
          position: absolute;
          bottom: 28px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 5;
        }
        .dot {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: rgba(255,255,255,.35);
          transition: var(--t-base) var(--ease);
        }
        .dot.active {
          width: 28px;
          border-radius: 4px;
          background: var(--gold);
        }

        /* ── Scroll nudge ── */
        .scroll-nudge {
          position: absolute;
          bottom: 32px;
          right: 40px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          z-index: 5;
          opacity: .6;
          transition: opacity var(--t-base) var(--ease);
        }
        .scroll-nudge:hover { opacity: 1; }
        .scroll-nudge p {
          font-family: var(--font-ui);
          font-size: .7rem;
          font-weight: 600;
          color: rgba(255,255,255,.6);
          text-transform: uppercase;
          letter-spacing: 1px;
          writing-mode: vertical-rl;
        }
        .scroll-icon {
          width: 24px; height: 40px;
          border: 1.5px solid rgba(255,255,255,.4);
          border-radius: 12px;
          display: flex;
          align-items: flex-start;
          justify-content: center;
          padding-top: 6px;
        }
        .scroll-icon span {
          width: 4px; height: 8px;
          background: rgba(255,255,255,.7);
          border-radius: 2px;
          animation: scrollDot 1.8s ease infinite;
        }
        @keyframes scrollDot {
          0%,100% { transform: translateY(0); opacity:1; }
          80%      { transform: translateY(12px); opacity:0; }
        }

        /* ── RESPONSIVE ── */
        @media (max-width: 992px) {
          .hero-content { flex-direction: column; align-items: flex-start; padding-bottom: 100px; }
          .hero-stats-card { align-self: flex-start; }
          .scroll-nudge { display: none; }
        }
        @media (max-width: 640px) {
          .hero { min-height: 560px; max-height: 700px; }
          .hero-headline { font-size: clamp(2rem, 8vw, 2.8rem); }
          .hero-subline { font-size: .9rem; }
          .hero-stats-card { width: 100%; justify-content: center; }
          .stat-item { padding: 16px 18px; }
          .stat-val { font-size: 1.3rem; }
          .hero-arrow { display: none; }
        }
      `}</style>
    </section>
  );
}
