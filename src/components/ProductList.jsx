import React, { useState, useMemo } from 'react';
import ProductCard from './ProductCard';
import { PRODUCTS } from '../data/products';

const SECTION_TITLES = {
  all:    { title: 'Our Full Menu',           sub: 'From celebration cakes to hot filter coffee — everything made fresh, every day.' },
  cakes:  { title: 'Signature Cakes & Pastries', sub: 'Handcrafted to order with premium ingredients. Each cake is a masterpiece.' },
  sweets: { title: 'Pure Ghee Indian Sweets', sub: 'Authentic family recipes. No shortcuts, no preservatives — just pure tradition.' },
  breads: { title: 'Artisan Bakery',          sub: 'Stone-baked, naturally leavened breads and buttery pastries — fresh every morning.' },
  cafe:   { title: 'Cafe Specialties & Chats', sub: 'From piping-hot jalebis to creamy filter coffee — real comfort food at its finest.' },
};

export default function ProductList({ activeCategory, searchQuery, onProductSelect }) {
  const [sortBy, setSortBy]                 = useState('recommended');
  const [vegOnly, setVegOnly]               = useState(false);
  const [bestsellersOnly, setBestsellersOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = [...PRODUCTS];
    if (activeCategory !== 'all') list = list.filter(p => p.category === activeCategory);
    if (searchQuery.trim())       list = list.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
    if (vegOnly)          list = list.filter(p => p.isVeg);
    if (bestsellersOnly)  list = list.filter(p => p.isBestSeller);
    if (sortBy === 'price-low')  list.sort((a,b) => a.price - b.price);
    if (sortBy === 'price-high') list.sort((a,b) => b.price - a.price);
    if (sortBy === 'rating')     list.sort((a,b) => b.rating - a.rating);
    return list;
  }, [activeCategory, searchQuery, sortBy, vegOnly, bestsellersOnly]);

  const { title, sub } = SECTION_TITLES[activeCategory] || SECTION_TITLES.all;

  return (
    <section id="catalog-section" className="catalog">
      <div className="container">

        {/* Section header */}
        <div className="catalog-hdr">
          <div>
            <h2 className="catalog-title">{title}</h2>
            <p className="catalog-sub">{sub}</p>
          </div>
          <div className="catalog-count">{filtered.length} items</div>
        </div>

        {/* Filter bar */}
        <div className="filter-bar glass">
          <div className="filter-group">
            <label className="toggle-label">
              <input type="checkbox" checked={vegOnly} onChange={e => setVegOnly(e.target.checked)} />
              <span className="toggle-track veg-track" />
              <span className="toggle-text">🌿 Veg Only</span>
            </label>
            <label className="toggle-label">
              <input type="checkbox" checked={bestsellersOnly} onChange={e => setBestsellersOnly(e.target.checked)} />
              <span className="toggle-track hot-track" />
              <span className="toggle-text">🔥 Bestsellers</span>
            </label>
          </div>

          <div className="sort-group">
            <span className="sort-label">Sort:</span>
            <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
              <option value="recommended">Recommended</option>
              <option value="price-low">Price: Low → High</option>
              <option value="price-high">Price: High → Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="product-grid">
            {filtered.map((p, i) => (
              <div key={p.id} style={{ animationDelay: `${i * 50}ms` }}>
                <ProductCard product={p} onSelect={onProductSelect} />
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state animate-fade-in">
            <div className="empty-icon">🍽️</div>
            <h3>Nothing found</h3>
            <p>Try removing filters or searching with different keywords.</p>
            <button className="btn-primary" onClick={() => { setVegOnly(false); setBestsellersOnly(false); setSortBy('recommended'); }}>
              Clear Filters
            </button>
          </div>
        )}

      </div>

      <style>{`
        .catalog {
          padding: 60px 0 80px;
          background: var(--bg);
        }

        .catalog-hdr {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          margin-bottom: 28px;
          gap: 16px;
        }
        .catalog-title {
          font-family: var(--font-display);
          font-size: clamp(1.8rem, 3vw, 2.4rem);
          color: var(--brown);
          margin-bottom: 4px;
        }
        .catalog-sub {
          font-size: .9rem;
          color: var(--text-muted);
          max-width: 600px;
        }
        .catalog-count {
          font-family: var(--font-ui);
          font-size: .82rem;
          font-weight: 700;
          color: var(--text-muted);
          white-space: nowrap;
          background: var(--cream-dark);
          padding: 6px 14px;
          border-radius: var(--r-pill);
          border: 1px solid var(--border);
        }

        /* Filter bar */
        .filter-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 14px 22px;
          border-radius: var(--r-md);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-xs);
          margin-bottom: 36px;
          gap: 16px;
          flex-wrap: wrap;
        }
        .filter-group { display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }

        /* Toggle */
        .toggle-label {
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
          user-select: none;
        }
        .toggle-label input { display: none; }
        .toggle-track {
          width: 40px; height: 22px;
          border-radius: 11px;
          background: var(--border);
          position: relative;
          flex-shrink: 0;
          transition: background var(--t-base) var(--ease);
        }
        .toggle-track::after {
          content: '';
          position: absolute;
          top: 3px; left: 3px;
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #fff;
          box-shadow: var(--shadow-xs);
          transition: left var(--t-base) var(--ease-bounce);
        }
        .toggle-label input:checked + .veg-track  { background: var(--green); }
        .toggle-label input:checked + .hot-track  { background: var(--rose); }
        .toggle-label input:checked + .toggle-track::after { left: 21px; }

        .toggle-text {
          font-family: var(--font-ui);
          font-size: .85rem;
          font-weight: 600;
          color: var(--text-muted);
          transition: color var(--t-fast);
        }
        .toggle-label:has(input:checked) .toggle-text { color: var(--brown); }

        /* Sort */
        .sort-group { display: flex; align-items: center; gap: 10px; }
        .sort-label { font-family: var(--font-ui); font-size: .8rem; font-weight: 600; color: var(--text-muted); }
        .sort-select {
          padding: 7px 12px;
          border-radius: var(--r-sm);
          border: 1px solid var(--border);
          background: var(--cream);
          font-family: var(--font-ui);
          font-size: .84rem;
          color: var(--brown);
          outline: none;
          cursor: pointer;
        }
        .sort-select:focus { border-color: var(--gold); }

        .product-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 24px;
        }
        .product-grid > div { animation: fadeUp .45s var(--ease) both; }

        /* Empty state */
        .empty-state {
          text-align: center;
          padding: 80px 24px;
          background: var(--white);
          border-radius: var(--r-xl);
          border: 1px dashed var(--border);
          max-width: 480px;
          margin: 0 auto;
        }
        .empty-icon { font-size: 3.5rem; margin-bottom: 16px; }
        .empty-state h3 { font-size: 1.5rem; margin-bottom: 8px; }
        .empty-state p { color: var(--text-muted); margin-bottom: 24px; font-size: .9rem; }

        @media (max-width: 1024px) {
          .catalog-hdr { flex-direction: column; align-items: flex-start; }
          .filter-bar { flex-direction: column; align-items: flex-start; }
          .sort-group { width: 100%; justify-content: space-between; }
          .sort-select { flex: 1; }
        }

        @media (max-width: 640px) {
          .catalog { padding: 36px 0 56px; }
          .catalog-title { font-size: 1.5rem; }
          .catalog-sub { font-size: .82rem; }
          .filter-bar { padding: 12px 14px; gap: 10px; }
          .filter-group { gap: 14px; }
          .toggle-text { font-size: .8rem; }
          .product-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 12px;
          }
        }

        @media (max-width: 400px) {
          .product-grid {
            grid-template-columns: 1fr;
            gap: 14px;
          }
        }
      `}</style>
    </section>
  );
}
