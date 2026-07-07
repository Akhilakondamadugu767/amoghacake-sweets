import React from 'react';
import { CATEGORIES } from '../data/products';

export default function CategoryFilters({ activeCategory, setActiveCategory }) {
  return (
    <section id="categories" className="cats-section">
      <div className="container cats-inner">
        <div className="cats-label">Browse by Category</div>
        <div className="cats-row">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`cat-chip ${activeCategory === cat.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
            >
              <span className="cat-emoji" role="img" aria-label={cat.name}>{cat.icon}</span>
              <span className="cat-name">{cat.name}</span>
              {activeCategory === cat.id && <span className="cat-dot" />}
            </button>
          ))}
        </div>
      </div>

      <style>{`
        .cats-section {
          padding: 36px 0 28px;
          border-bottom: 1px solid var(--border);
          background: var(--white);
          position: sticky;
          top: var(--header-h);
          z-index: 50;
          box-shadow: var(--shadow-xs);
        }

        .cats-inner {
          display: flex;
          align-items: center;
          gap: 24px;
        }

        .cats-label {
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 700;
          letter-spacing: 1px;
          text-transform: uppercase;
          color: var(--text-muted);
          flex-shrink: 0;
          display: none;
        }

        .cats-row {
          display: flex;
          gap: 10px;
          overflow-x: auto;
          scrollbar-width: none;
          padding: 4px 2px;
          flex: 1;
          justify-content: center;
        }
        .cats-row::-webkit-scrollbar { display: none; }

        .cat-chip {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 20px;
          border-radius: var(--r-pill);
          border: 1.5px solid var(--border);
          background: var(--cream);
          font-family: var(--font-ui);
          font-size: .88rem;
          font-weight: 600;
          color: var(--text-muted);
          white-space: nowrap;
          flex-shrink: 0;
          position: relative;
          overflow: hidden;
          transition: all var(--t-base) var(--ease);
        }
        .cat-chip::before {
          content: '';
          position: absolute; inset: 0;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          opacity: 0;
          transition: opacity var(--t-base) var(--ease);
        }
        .cat-chip:hover {
          border-color: var(--gold);
          color: var(--brown);
          transform: translateY(-2px);
          box-shadow: var(--shadow-sm);
        }
        .cat-chip.active {
          border-color: transparent;
          color: var(--brown-dark);
          font-weight: 700;
          transform: translateY(-2px);
          box-shadow: var(--shadow-gold);
        }
        .cat-chip.active::before { opacity: 1; }

        .cat-emoji, .cat-name, .cat-dot { position: relative; z-index: 1; }

        .cat-emoji { font-size: 1.15rem; }

        .cat-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: var(--brown-dark);
          margin-left: 2px;
        }

        @media (max-width: 768px) {
          .cats-section { padding: 20px 0 16px; }
          .cats-row { justify-content: flex-start; }
          .cat-chip { padding: 8px 14px; font-size: .8rem; }
        }
      `}</style>
    </section>
  );
}
