import React, { useState } from 'react';

const ADDONS = [
  { id: 'sparkler', name: 'Sparkler Candle',      price: 30,  icon: '✨' },
  { id: 'card',     name: 'Handwritten Card',      price: 20,  icon: '✉️' },
  { id: 'balloons', name: 'Party Balloons (x6)',   price: 50,  icon: '🎈' },
  { id: 'crown',    name: 'Birthday Crown',        price: 25,  icon: '👑' },
];

const PRICE_STEPS = [0, 180, 360, 540]; // per weight tier index

export default function CustomizeModal({ product, onClose, onAddToCart }) {
  const weights         = product.weights || ['Standard'];
  const [selWeight,   setSelWeight]   = useState(weights[0]);
  const [isEggless,   setIsEggless]   = useState(false);
  const [cakeMsg,     setCakeMsg]     = useState('');
  const [pincode,     setPincode]     = useState('');
  const [pincodeState,setPincodeState]= useState(null); // null | 'ok' | 'err'
  const [addons,      setAddons]      = useState([]);
  const [qty,         setQty]         = useState(1);

  const wIdx       = weights.indexOf(selWeight);
  const wExtra     = PRICE_STEPS[wIdx] || 0;
  const eggExtra   = isEggless && product.category === 'cakes' ? 50 : 0;
  const addonTotal = addons.reduce((s, id) => s + (ADDONS.find(a => a.id === id)?.price ?? 0), 0);
  const unitPrice  = product.price + wExtra + eggExtra + addonTotal;
  const totalPrice = unitPrice * qty;

  const toggleAddon = id => setAddons(p => p.includes(id) ? p.filter(x => x !== id) : [...p, id]);

  const checkPin = () => {
    setPincodeState(/^\d{6}$/.test(pincode.trim()) ? 'ok' : 'err');
  };

  const addToCart = () => {
    onAddToCart({
      product,
      quantity:      qty,
      selectedWeight: selWeight,
      isEggless,
      cakeMessage:   product.category === 'cakes' ? cakeMsg : '',
      selectedAddons: ADDONS.filter(a => addons.includes(a.id)),
      unitPrice,
      totalPrice,
    });
  };

  return (
    <div className="cm-overlay" onClick={onClose}>
      <div className="cm-box animate-fade-in" onClick={e => e.stopPropagation()}>

        {/* Close */}
        <button className="cm-close" onClick={onClose} aria-label="Close">✕</button>

        <div className="cm-layout">

          {/* ── LEFT: product image panel ── */}
          <div className="cm-left">
            <div className="cm-img-wrap">
              <img src={product.image} alt={product.name} onError={e => { e.target.style.display='none'; }} />
            </div>
            <div className="cm-prod-info">
              <h3 className="cm-prod-name">{product.name}</h3>
              <p  className="cm-prod-desc">{product.description}</p>
              <div className="cm-base-price">
                Base price: <strong>₹{product.price}</strong>
                {product.originalPrice > product.price && (
                  <s className="cm-was">₹{product.originalPrice}</s>
                )}
              </div>
            </div>
          </div>

          {/* ── RIGHT: options panel ── */}
          <div className="cm-right">
            <div className="cm-right-header">
              <h2 className="cm-title">Customize Order</h2>
              <span className="badge-veg">VEG</span>
            </div>

            {/* 1. Weight */}
            {weights.length > 0 && (
              <div className="cm-section">
                <div className="cm-sec-label">Select Weight / Pack Size</div>
                <div className="cm-weight-row">
                  {weights.map((w, i) => (
                    <button
                      key={w}
                      className={`cm-weight-btn ${selWeight === w ? 'wsel' : ''}`}
                      onClick={() => setSelWeight(w)}
                    >
                      <span className="wt-size">{w}</span>
                      {i > 0 && <span className="wt-extra">+₹{PRICE_STEPS[i]}</span>}
                      {i === 0 && <span className="wt-base">Base</span>}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 2. Eggless (cakes only) */}
            {product.category === 'cakes' && product.egglessAvailable && (
              <div className="cm-section">
                <div className="cm-sec-label">Dietary Preference</div>
                <label className="cm-toggle-row">
                  <input
                    type="checkbox"
                    checked={isEggless}
                    onChange={e => setIsEggless(e.target.checked)}
                  />
                  <div className="cm-toggle" />
                  <span className="cm-toggle-text">
                    Make it 100% Eggless <span className="cm-green">(+₹50)</span>
                  </span>
                </label>
              </div>
            )}

            {/* 3. Message (cakes only) */}
            {product.category === 'cakes' && (
              <div className="cm-section">
                <div className="cm-sec-label">Icing Message on Cake</div>
                <input
                  type="text"
                  className="cm-input"
                  placeholder="e.g. Happy Birthday Dad  (max 30 chars)"
                  maxLength={30}
                  value={cakeMsg}
                  onChange={e => setCakeMsg(e.target.value)}
                />
                {cakeMsg && (
                  <div className="cm-msg-preview">🎂 <em>{cakeMsg}</em></div>
                )}
              </div>
            )}

            {/* 4. Pincode */}
            <div className="cm-section">
              <div className="cm-sec-label">Check Delivery Availability</div>
              <div className="cm-pinrow">
                <input
                  type="text"
                  className="cm-input"
                  placeholder="Enter 6-digit pincode"
                  maxLength={6}
                  value={pincode}
                  onChange={e => setPincode(e.target.value.replace(/\D/g, ''))}
                  onKeyDown={e => e.key === 'Enter' && checkPin()}
                />
                <button className="cm-pin-btn" onClick={checkPin}>Check</button>
              </div>
              {pincodeState === 'ok'  && <p className="cm-pin-ok">✓ Same-day delivery available for {pincode}!</p>}
              {pincodeState === 'err' && <p className="cm-pin-err">✕ Please enter a valid 6-digit pincode.</p>}
            </div>

            {/* 5. Add-ons */}
            <div className="cm-section">
              <div className="cm-sec-label">Celebration Add-ons <span className="cm-opt">(Optional)</span></div>
              <div className="cm-addons">
                {ADDONS.map(a => (
                  <button
                    key={a.id}
                    className={`cm-addon ${addons.includes(a.id) ? 'asel' : ''}`}
                    onClick={() => toggleAddon(a.id)}
                  >
                    <span className="addon-emoji">{a.icon}</span>
                    <div className="addon-text">
                      <span className="addon-n">{a.name}</span>
                      <span className="addon-p">+₹{a.price}</span>
                    </div>
                    {addons.includes(a.id) && <span className="addon-check">✓</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* 6. Footer: qty + total + CTA */}
            <div className="cm-footer">
              <div className="cm-qty">
                <button onClick={() => setQty(q => Math.max(1, q-1))}>−</button>
                <span>{qty}</span>
                <button onClick={() => setQty(q => q+1)}>+</button>
              </div>

              <div className="cm-total">
                <span className="cm-total-label">Total</span>
                <span className="cm-total-val">₹{totalPrice}</span>
              </div>

              <button className="cm-cta" onClick={addToCart}>
                Add to Cart 🛒
              </button>
            </div>

          </div>
        </div>
      </div>

      <style>{`
        /* Overlay */
        .cm-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,.55);
          z-index: 200;
          display: flex; align-items: center; justify-content: center;
          padding: 16px;
          backdrop-filter: blur(4px);
        }

        /* Box */
        .cm-box {
          position: relative;
          width: 100%; max-width: 920px;
          max-height: 92vh;
          background: var(--white);
          border-radius: var(--r-xl);
          overflow: hidden;
          box-shadow: var(--shadow-xl);
          display: flex;
          flex-direction: column;
        }

        /* Close */
        .cm-close {
          position: absolute; top: 16px; right: 16px;
          width: 34px; height: 34px;
          border-radius: 50%;
          background: rgba(0,0,0,.08);
          font-size: .9rem; font-weight: 700;
          display: flex; align-items: center; justify-content: center;
          z-index: 10;
          color: var(--brown);
        }
        .cm-close:hover { background: rgba(0,0,0,.15); }

        /* Two-column layout */
        .cm-layout {
          display: flex;
          flex: 1;
          overflow: hidden;
        }

        /* LEFT panel */
        .cm-left {
          width: 320px;
          flex-shrink: 0;
          background: var(--brown-dark);
          display: flex;
          flex-direction: column;
        }
        .cm-img-wrap {
          height: 260px;
          overflow: hidden;
          flex-shrink: 0;
        }
        .cm-img-wrap img {
          width: 100%; height: 100%;
          object-fit: cover;
        }
        .cm-prod-info {
          padding: 20px;
          display: flex;
          flex-direction: column;
          gap: 10px;
          flex: 1;
        }
        .cm-prod-name {
          font-family: var(--font-display);
          font-size: 1.35rem;
          color: var(--gold-light);
          line-height: 1.25;
        }
        .cm-prod-desc {
          font-size: .78rem;
          color: rgba(255,255,255,.6);
          line-height: 1.6;
        }
        .cm-base-price {
          font-family: var(--font-ui);
          font-size: .82rem;
          color: rgba(255,255,255,.55);
          display: flex; align-items: center; gap: 8px;
        }
        .cm-base-price strong { color: var(--gold-light); font-size: 1rem; }
        .cm-was { color: rgba(255,255,255,.35); font-size: .8rem; }

        /* RIGHT panel */
        .cm-right {
          flex: 1;
          padding: 28px 28px 20px;
          overflow-y: auto;
          display: flex;
          flex-direction: column;
          gap: 22px;
          background: var(--white);
        }

        .cm-right-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border);
        }
        .cm-title {
          font-family: var(--font-display);
          font-size: 1.55rem;
          color: var(--brown);
        }

        /* Section */
        .cm-section { display: flex; flex-direction: column; gap: 10px; }
        .cm-sec-label {
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .8px;
          color: var(--text-muted);
        }
        .cm-opt { text-transform: none; letter-spacing: 0; font-weight: 400; }

        /* Weight row — always 4 equal columns */
        .cm-weight-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
        }
        .cm-weight-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 10px 8px;
          border-radius: var(--r-md);
          border: 1.5px solid var(--border);
          background: var(--cream);
          transition: all var(--t-base) var(--ease);
          cursor: pointer;
        }
        .cm-weight-btn:hover { border-color: var(--gold); background: rgba(212,175,55,.05); }
        .cm-weight-btn.wsel {
          border-color: var(--brown);
          background: var(--brown);
        }
        .wt-size {
          font-family: var(--font-ui);
          font-size: .88rem;
          font-weight: 700;
          color: var(--brown);
          transition: color var(--t-fast);
        }
        .cm-weight-btn.wsel .wt-size { color: var(--gold-light); }
        .wt-extra {
          font-family: var(--font-ui);
          font-size: .7rem;
          font-weight: 700;
          color: var(--gold-dark);
        }
        .cm-weight-btn.wsel .wt-extra { color: var(--gold); }
        .wt-base {
          font-family: var(--font-ui);
          font-size: .65rem;
          font-weight: 600;
          color: var(--green);
          background: var(--green-light);
          padding: 1px 6px;
          border-radius: 10px;
        }

        /* Toggle row */
        .cm-toggle-row {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          user-select: none;
          padding: 12px 14px;
          border: 1.5px solid var(--border);
          border-radius: var(--r-md);
          background: var(--cream);
          transition: border-color var(--t-fast);
        }
        .cm-toggle-row:hover { border-color: var(--green); }
        .cm-toggle-row input { display: none; }
        .cm-toggle {
          width: 42px; height: 23px;
          border-radius: 12px;
          background: var(--border);
          position: relative;
          flex-shrink: 0;
          transition: background var(--t-base) var(--ease);
        }
        .cm-toggle::after {
          content: '';
          position: absolute;
          top: 2px; left: 2px;
          width: 19px; height: 19px;
          border-radius: 50%;
          background: var(--white);
          box-shadow: var(--shadow-xs);
          transition: left var(--t-base) var(--ease-bounce);
        }
        .cm-toggle-row input:checked ~ .cm-toggle { background: var(--green); }
        .cm-toggle-row:has(input:checked) { border-color: var(--green); background: var(--green-light); }
        .cm-toggle-row input:checked ~ .cm-toggle::after { left: 21px; }
        .cm-toggle-text {
          font-family: var(--font-ui);
          font-size: .88rem;
          font-weight: 600;
          color: var(--brown);
        }
        .cm-green { color: var(--green); font-weight: 700; }

        /* Inputs */
        .cm-input {
          padding: 10px 14px;
          border-radius: var(--r-md);
          border: 1.5px solid var(--border);
          font-family: var(--font-body);
          font-size: .88rem;
          color: var(--brown);
          outline: none;
          background: var(--cream);
          transition: border-color var(--t-fast), box-shadow var(--t-fast);
          width: 100%;
        }
        .cm-input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(212,175,55,.15);
          background: var(--white);
        }

        .cm-msg-preview {
          font-family: var(--font-ui);
          font-size: .82rem;
          color: var(--brown-medium);
          padding: 8px 12px;
          background: rgba(212,175,55,.08);
          border: 1px dashed var(--gold);
          border-radius: var(--r-sm);
          width: fit-content;
        }

        /* Pincode row */
        .cm-pinrow { display: flex; gap: 8px; }
        .cm-pinrow .cm-input { flex: 1; }
        .cm-pin-btn {
          padding: 10px 18px;
          background: linear-gradient(135deg, var(--gold), var(--gold-light));
          color: var(--brown-dark);
          font-family: var(--font-ui);
          font-size: .85rem;
          font-weight: 700;
          border-radius: var(--r-md);
          white-space: nowrap;
          box-shadow: var(--shadow-gold);
          flex-shrink: 0;
        }
        .cm-pin-btn:hover { transform: translateY(-1px); }
        .cm-pin-ok  { font-family: var(--font-ui); font-size: .78rem; font-weight: 700; color: var(--green); }
        .cm-pin-err { font-family: var(--font-ui); font-size: .78rem; font-weight: 700; color: var(--rose); }

        /* Add-ons */
        .cm-addons {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 8px;
        }
        .cm-addon {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          border-radius: var(--r-md);
          border: 1.5px solid var(--border);
          background: var(--cream);
          text-align: left;
          position: relative;
          transition: all var(--t-base) var(--ease);
        }
        .cm-addon:hover { border-color: var(--gold); }
        .cm-addon.asel {
          border-color: var(--gold);
          background: rgba(212,175,55,.07);
        }
        .addon-emoji { font-size: 1.4rem; flex-shrink: 0; }
        .addon-text { display: flex; flex-direction: column; gap: 1px; flex: 1; }
        .addon-n {
          font-family: var(--font-ui);
          font-size: .78rem;
          font-weight: 700;
          color: var(--brown);
        }
        .addon-p {
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 700;
          color: var(--rose);
        }
        .addon-check {
          font-size: .7rem;
          font-weight: 900;
          color: var(--gold-dark);
          background: rgba(212,175,55,.15);
          width: 18px; height: 18px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }

        /* Footer */
        .cm-footer {
          display: flex;
          align-items: center;
          gap: 14px;
          border-top: 1px solid var(--border);
          padding-top: 18px;
          margin-top: auto;
        }
        .cm-qty {
          display: flex;
          align-items: center;
          border: 1.5px solid var(--border);
          border-radius: var(--r-md);
          overflow: hidden;
          flex-shrink: 0;
        }
        .cm-qty button {
          width: 34px; height: 36px;
          font-size: 1.2rem;
          font-weight: 700;
          background: var(--cream);
          color: var(--brown);
          display: flex; align-items: center; justify-content: center;
        }
        .cm-qty button:hover { background: var(--cream-dark); }
        .cm-qty span {
          width: 36px;
          font-family: var(--font-ui);
          font-size: .95rem;
          font-weight: 700;
          text-align: center;
          color: var(--brown);
        }

        .cm-total {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }
        .cm-total-label {
          font-family: var(--font-ui);
          font-size: .65rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: .8px;
          color: var(--text-muted);
        }
        .cm-total-val {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--brown);
          line-height: 1.1;
        }

        .cm-cta {
          flex: 1;
          padding: 13px 20px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--brown-dark);
          font-family: var(--font-ui);
          font-size: .95rem;
          font-weight: 700;
          border-radius: var(--r-pill);
          box-shadow: var(--shadow-gold);
          display: flex; align-items: center; justify-content: center; gap: 8px;
          letter-spacing: .3px;
        }
        .cm-cta:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 24px rgba(212,175,55,.45);
        }

        /* Mobile */
        @media (max-width: 768px) {
          .cm-layout { flex-direction: column; overflow-y: auto; }
          .cm-left { width: 100%; }
          .cm-img-wrap { height: 200px; }
          .cm-right { padding: 20px 16px 16px; overflow-y: visible; }
          .cm-weight-row { grid-template-columns: repeat(2, 1fr); }
          .cm-footer { flex-wrap: wrap; }
          .cm-cta { width: 100%; order: 3; }
        }
      `}</style>
    </div>
  );
}
