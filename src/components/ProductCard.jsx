import React, { useState } from 'react';

export default function ProductCard({ product, onSelect }) {
  const { name, price, originalPrice, rating, reviewsCount, image, description, isBestSeller, isVeg } = product;
  const discount = Math.round(((originalPrice - price) / originalPrice) * 100);
  const [imgErr, setImgErr] = useState(false);

  // Reliable fallback gradient if image fails
  const fallbackStyle = {
    background: `linear-gradient(135deg, #3E2723 0%, #5D4037 100%)`,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '3rem',
  };

  return (
    <article className="pcard animate-fade-in" onClick={() => onSelect(product)}>

      {/* ── Image zone ── */}
      <div className="pcard-img-wrap">
        {imgErr ? (
          <div className="pcard-img-fallback" style={fallbackStyle}>
            {product.category === 'cakes' ? '🎂' : product.category === 'sweets' ? '🍬' : product.category === 'breads' ? '🍞' : '☕'}
          </div>
        ) : (
          <img
            src={image}
            alt={name}
            loading="lazy"
            onError={() => setImgErr(true)}
          />
        )}

        {/* Overlay on hover */}
        <div className="pcard-img-overlay">
          <button className="quick-view-btn" onClick={e => { e.stopPropagation(); onSelect(product); }}>
            Customize &amp; Order
          </button>
        </div>

        {/* Top badges */}
        {isBestSeller && (
          <div className="pcard-badge bestseller">⭐ Best Seller</div>
        )}
        {discount > 0 && (
          <div className="pcard-badge discount">{discount}% OFF</div>
        )}

        {/* Bottom: veg */}
        <div className="pcard-bottom-row">
          {isVeg && <span className="badge-veg">VEG</span>}
        </div>
      </div>

      {/* ── Details ── */}
      <div className="pcard-body">
        {/* Rating */}
        <div className="pcard-rating">
          <span className="stars">{'★'.repeat(Math.round(rating))}</span>
          <span className="r-val">{rating}</span>
          <span className="r-count">({reviewsCount} reviews)</span>
        </div>

        <h3 className="pcard-name">{name}</h3>
        <p className="pcard-desc">{description}</p>

        <div className="pcard-footer">
          <div className="pcard-price">
            <span className="price-now">₹{price}</span>
            {originalPrice > price && (
              <span className="price-was">₹{originalPrice}</span>
            )}
          </div>
          <button
            className="pcard-cta"
            onClick={e => { e.stopPropagation(); onSelect(product); }}
            aria-label={`Customize ${name}`}
          >
            Add
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>

      <style>{`
        .pcard {
          background: var(--white);
          border-radius: var(--r-lg);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: var(--shadow-xs);
          cursor: pointer;
          transition: transform var(--t-base) var(--ease),
                      box-shadow var(--t-base) var(--ease),
                      border-color var(--t-base) var(--ease);
          will-change: transform;
        }
        .pcard:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(212,175,55,.4);
        }

        /* Image zone */
        .pcard-img-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
          background: var(--cream-dark);
          flex-shrink: 0;
        }
        .pcard-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover;
          transition: transform .55s var(--ease);
        }
        .pcard:hover .pcard-img-wrap img { transform: scale(1.1); }
        .pcard-img-fallback {
          width: 100%; height: 100%;
        }

        /* Overlay */
        .pcard-img-overlay {
          position: absolute; inset: 0;
          background: rgba(26,14,8,.55);
          display: flex; align-items: center; justify-content: center;
          opacity: 0;
          transition: opacity var(--t-base) var(--ease);
        }
        .pcard:hover .pcard-img-overlay { opacity: 1; }
        .quick-view-btn {
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--brown-dark);
          font-family: var(--font-ui);
          font-size: .82rem;
          font-weight: 700;
          padding: 10px 20px;
          border-radius: var(--r-pill);
          transform: translateY(8px);
          transition: transform var(--t-base) var(--ease);
        }
        .pcard:hover .quick-view-btn { transform: translateY(0); }

        /* Badges */
        .pcard-badge {
          position: absolute;
          top: 12px;
          font-family: var(--font-ui);
          font-size: .68rem;
          font-weight: 800;
          padding: 4px 10px;
          border-radius: var(--r-pill);
          letter-spacing: .4px;
          text-transform: uppercase;
        }
        .pcard-badge.bestseller {
          left: 12px;
          background: var(--rose);
          color: #fff;
          box-shadow: var(--shadow-rose);
        }
        .pcard-badge.discount {
          right: 12px;
          background: var(--green);
          color: #fff;
          box-shadow: 0 4px 10px rgba(46,125,50,.3);
        }

        /* Veg badge bottom */
        .pcard-bottom-row {
          position: absolute;
          bottom: 10px; left: 12px;
        }

        /* Body */
        .pcard-body {
          padding: 16px 18px 18px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          flex: 1;
        }

        /* Rating */
        .pcard-rating {
          display: flex;
          align-items: center;
          gap: 5px;
        }
        .stars { color: var(--rating); font-size: .8rem; letter-spacing: 1px; }
        .r-val { font-family: var(--font-ui); font-size: .82rem; font-weight: 700; color: var(--brown); }
        .r-count { font-family: var(--font-ui); font-size: .75rem; color: var(--text-muted); }

        /* Name */
        .pcard-name {
          font-family: var(--font-display);
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--brown);
          line-height: 1.3;
          display: -webkit-box;
          -webkit-line-clamp: 1;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        /* Desc */
        .pcard-desc {
          font-size: .8rem;
          color: var(--text-muted);
          line-height: 1.55;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          flex: 1;
        }

        /* Footer */
        .pcard-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid var(--border);
          margin-top: auto;
        }
        .pcard-price { display: flex; align-items: baseline; gap: 8px; }
        .price-now {
          font-family: var(--font-display);
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--brown);
        }
        .price-was {
          font-family: var(--font-ui);
          font-size: .8rem;
          text-decoration: line-through;
          color: var(--text-muted);
        }

        /* CTA */
        .pcard-cta {
          display: flex;
          align-items: center;
          gap: 6px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--brown-dark);
          font-family: var(--font-ui);
          font-size: .82rem;
          font-weight: 700;
          padding: 8px 16px;
          border-radius: var(--r-pill);
          box-shadow: var(--shadow-gold);
          letter-spacing: .2px;
        }
        .pcard-cta svg { width: 14px; height: 14px; }
        .pcard-cta:hover { transform: scale(1.05); }

        @media (max-width: 640px) {
          .pcard-img-wrap { height: 160px; }
          .pcard-body { padding: 12px 12px 14px; gap: 6px; }
          .pcard-name { font-size: .95rem; }
          .pcard-desc { font-size: .72rem; }
          .price-now { font-size: 1.1rem; }
          .pcard-cta { padding: 7px 12px; font-size: .75rem; }
          .pcard-badge { font-size: .6rem; padding: 3px 7px; }
        }

        @media (max-width: 400px) {
          .pcard-img-wrap { height: 180px; }
        }
      `}</style>
    </article>
  );
}
