import React, { useState } from 'react';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem, onCheckoutClick }) {
  const [promo,          setPromo]          = useState('');
  const [discountPct,    setDiscountPct]    = useState(0);
  const [promoMsg,       setPromoMsg]       = useState({ text: '', ok: false });

  if (!isOpen) return null;

  const applyPromo = () => {
    if (!promo.trim()) { setPromoMsg({ text: 'Please enter a coupon code.', ok: false }); return; }
    if (promo.trim().toUpperCase() === 'AMOGHA10') {
      setDiscountPct(10);
      setPromoMsg({ text: '🎉 AMOGHA10 applied! 10% off your order.', ok: true });
    } else {
      setPromoMsg({ text: 'Invalid code. Try AMOGHA10', ok: false });
    }
  };

  const subtotal       = cartItems.reduce((s, i) => s + i.totalPrice, 0);
  const discountAmt    = Math.round(subtotal * discountPct / 100);
  const grandTotal     = subtotal - discountAmt;

  return (
    <div className="cdr-overlay" onClick={onClose}>
      <div className="cdr-panel animate-slide-in-right" onClick={e => e.stopPropagation()}>

        {/* ── Header ── */}
        <div className="cdr-head">
          <h3 className="cdr-title">
            <span>🛒</span> Your Cart
            <span className="cdr-count">{cartItems.length}</span>
          </h3>
          <button className="cdr-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* ── Body ── */}
        <div className="cdr-body">
          {cartItems.length > 0 ? (
            <>
              {/* Items */}
              <div className="cdr-items">
                {cartItems.map(item => (
                  <div key={item.id} className="cdr-item">
                    <div className="cdr-item-img-wrap">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        onError={e => { e.target.style.display = 'none'; }}
                      />
                    </div>
                    <div className="cdr-item-info">
                      <div className="cdr-item-top">
                        <h4 className="cdr-item-name">{item.product.name}</h4>
                        <button className="cdr-remove" onClick={() => onRemoveItem(item.id)} aria-label="Remove">🗑</button>
                      </div>
                      <div className="cdr-item-tags">
                        <span className="cdr-tag">{item.selectedWeight}</span>
                        {item.isEggless && <span className="cdr-tag veg">🌿 Eggless</span>}
                        {item.cakeMessage && <span className="cdr-tag msg">✏️ "{item.cakeMessage}"</span>}
                        {item.selectedAddons?.length > 0 && (
                          <span className="cdr-tag add">
                            {item.selectedAddons.map(a => a.icon).join('')} Add-ons
                          </span>
                        )}
                      </div>
                      <div className="cdr-item-foot">
                        <div className="cdr-qty">
                          <button onClick={() => onUpdateQty(item.id, item.quantity - 1)}>−</button>
                          <span>{item.quantity}</span>
                          <button onClick={() => onUpdateQty(item.id, item.quantity + 1)}>+</button>
                        </div>
                        <span className="cdr-item-price">₹{item.totalPrice}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo */}
              <div className="cdr-promo">
                <div className="cdr-promo-row">
                  <input
                    type="text"
                    placeholder="Enter coupon code"
                    value={promo}
                    onChange={e => setPromo(e.target.value.toUpperCase())}
                    onKeyDown={e => e.key === 'Enter' && applyPromo()}
                  />
                  <button className="cdr-promo-btn" onClick={applyPromo}>Apply</button>
                </div>
                {promoMsg.text && (
                  <p className={`cdr-promo-msg ${promoMsg.ok ? 'ok' : 'err'}`}>{promoMsg.text}</p>
                )}
                <p className="cdr-promo-hint">💡 Try code <strong>AMOGHA10</strong> for 10% off</p>
              </div>

              {/* Pricing */}
              <div className="cdr-pricing">
                <div className="cdr-price-row"><span>Subtotal</span><span>₹{subtotal}</span></div>
                {discountAmt > 0 && (
                  <div className="cdr-price-row green"><span>Discount ({discountPct}%)</span><span>−₹{discountAmt}</span></div>
                )}
                <div className="cdr-price-row"><span>Standard Delivery</span><span className="cdr-free">FREE</span></div>
                <div className="cdr-price-row grand"><span>Grand Total</span><span>₹{grandTotal}</span></div>
              </div>
            </>
          ) : (
            <div className="cdr-empty">
              <span className="cdr-empty-icon">🛒</span>
              <h4>Your cart is empty</h4>
              <p>Add fresh cakes, ghee sweets, and hot chats to get started.</p>
              <button className="btn-primary" onClick={onClose}>Browse Menu →</button>
            </div>
          )}
        </div>

        {/* ── Footer CTA ── */}
        {cartItems.length > 0 && (
          <div className="cdr-foot">
            <div className="cdr-foot-total">
              <span>Total</span>
              <strong>₹{grandTotal}</strong>
            </div>
            <button className="cdr-checkout-btn" onClick={onCheckoutClick}>
              Proceed to Checkout →
            </button>
          </div>
        )}
      </div>

      <style>{`
        /* Overlay */
        .cdr-overlay {
          position: fixed; inset: 0;
          background: rgba(0,0,0,.5);
          z-index: 250;
          display: flex;
          justify-content: flex-end;
        }

        /* Panel */
        .cdr-panel {
          width: 100%;
          max-width: 440px;
          height: 100%;
          background: var(--white);
          box-shadow: var(--shadow-xl);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }

        /* Header */
        .cdr-head {
          padding: 20px 24px;
          border-bottom: 1px solid var(--border);
          display: flex; align-items: center; justify-content: space-between;
          flex-shrink: 0;
          background: var(--white);
        }
        .cdr-title {
          font-family: var(--font-display);
          font-size: 1.3rem;
          color: var(--brown);
          display: flex; align-items: center; gap: 10px;
        }
        .cdr-count {
          background: var(--rose);
          color: #fff;
          font-family: var(--font-ui);
          font-size: .72rem;
          font-weight: 800;
          width: 22px; height: 22px;
          border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
        }
        .cdr-close {
          width: 32px; height: 32px;
          border-radius: 50%;
          background: var(--cream-dark);
          font-size: .88rem; font-weight: 700;
          color: var(--text-muted);
          display: flex; align-items: center; justify-content: center;
        }
        .cdr-close:hover { background: var(--border); color: var(--brown); }

        /* Body */
        .cdr-body {
          flex: 1; overflow-y: auto;
          display: flex; flex-direction: column; gap: 20px;
          padding: 20px;
        }

        /* Items */
        .cdr-items { display: flex; flex-direction: column; gap: 14px; }

        .cdr-item {
          display: flex; gap: 12px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--border);
        }
        .cdr-item-img-wrap {
          width: 68px; height: 68px; flex-shrink: 0;
          border-radius: var(--r-md);
          overflow: hidden;
          background: var(--cream-dark);
        }
        .cdr-item-img-wrap img { width: 100%; height: 100%; object-fit: cover; }

        .cdr-item-info { flex: 1; display: flex; flex-direction: column; gap: 5px; }
        .cdr-item-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 6px; }
        .cdr-item-name {
          font-family: var(--font-ui); font-size: .9rem; font-weight: 700;
          color: var(--brown); line-height: 1.3;
        }
        .cdr-remove { font-size: .85rem; opacity: .5; }
        .cdr-remove:hover { opacity: 1; }

        .cdr-item-tags { display: flex; flex-wrap: wrap; gap: 4px; }
        .cdr-tag {
          font-family: var(--font-ui); font-size: .68rem; font-weight: 600;
          padding: 2px 8px; border-radius: var(--r-pill);
          background: var(--cream-dark); color: var(--text-muted);
          border: 1px solid var(--border);
        }
        .cdr-tag.veg { background: var(--green-light); color: var(--green); border-color: var(--green); }
        .cdr-tag.msg { background: rgba(212,175,55,.1); color: var(--gold-dark); border-color: rgba(212,175,55,.3); }
        .cdr-tag.add { background: var(--rose-light); color: var(--rose); border-color: var(--rose); }

        .cdr-item-foot { display: flex; align-items: center; justify-content: space-between; }
        .cdr-qty {
          display: flex; align-items: center;
          border: 1.5px solid var(--border);
          border-radius: var(--r-sm); overflow: hidden;
        }
        .cdr-qty button {
          width: 26px; height: 26px;
          font-size: 1rem; font-weight: 700;
          background: var(--cream);
          color: var(--brown);
          display: flex; align-items: center; justify-content: center;
        }
        .cdr-qty button:hover { background: var(--cream-dark); }
        .cdr-qty span {
          width: 28px; font-family: var(--font-ui);
          font-size: .85rem; font-weight: 700;
          text-align: center; color: var(--brown);
        }
        .cdr-item-price {
          font-family: var(--font-display);
          font-size: 1.05rem; font-weight: 700; color: var(--brown);
        }

        /* Promo */
        .cdr-promo {
          background: var(--cream);
          border: 1.5px solid var(--border);
          border-radius: var(--r-md);
          padding: 14px;
          display: flex; flex-direction: column; gap: 8px;
        }
        .cdr-promo-row { display: flex; gap: 8px; }
        .cdr-promo-row input {
          flex: 1; padding: 9px 12px;
          border: 1.5px solid var(--border);
          border-radius: var(--r-sm);
          font-family: var(--font-ui); font-size: .85rem;
          outline: none; background: var(--white); color: var(--brown);
        }
        .cdr-promo-row input:focus { border-color: var(--gold); }
        .cdr-promo-btn {
          padding: 9px 16px;
          border: 1.5px solid var(--gold);
          color: var(--gold-dark);
          border-radius: var(--r-sm);
          font-family: var(--font-ui); font-size: .82rem; font-weight: 700;
        }
        .cdr-promo-btn:hover { background: var(--gold); color: var(--brown-dark); }
        .cdr-promo-msg { font-family: var(--font-ui); font-size: .76rem; font-weight: 600; }
        .cdr-promo-msg.ok  { color: var(--green); }
        .cdr-promo-msg.err { color: var(--rose); }
        .cdr-promo-hint {
          font-family: var(--font-ui); font-size: .72rem;
          color: var(--text-muted);
        }
        .cdr-promo-hint strong { color: var(--brown); }

        /* Pricing */
        .cdr-pricing {
          border-top: 1px solid var(--border);
          padding-top: 14px;
          display: flex; flex-direction: column; gap: 10px;
        }
        .cdr-price-row {
          display: flex; justify-content: space-between;
          font-family: var(--font-ui); font-size: .88rem; color: var(--text-muted);
        }
        .cdr-price-row.green { color: var(--green); font-weight: 700; }
        .cdr-free { color: var(--green); font-weight: 700; }
        .cdr-price-row.grand {
          font-size: 1.1rem; font-weight: 800;
          color: var(--brown);
          border-top: 1px dashed var(--border);
          padding-top: 10px; margin-top: 4px;
        }

        /* Empty */
        .cdr-empty {
          display: flex; flex-direction: column;
          align-items: center; justify-content: center;
          text-align: center; padding: 60px 20px;
          margin: auto 0; gap: 12px;
        }
        .cdr-empty-icon { font-size: 3.5rem; }
        .cdr-empty h4 { font-family: var(--font-display); font-size: 1.3rem; color: var(--brown); }
        .cdr-empty p { font-size: .85rem; color: var(--text-muted); line-height: 1.5; max-width: 240px; }

        /* Footer */
        .cdr-foot {
          padding: 16px 20px;
          border-top: 1px solid var(--border);
          background: var(--white);
          flex-shrink: 0;
          display: flex; align-items: center; gap: 14px;
        }
        .cdr-foot-total {
          display: flex; flex-direction: column; gap: 1px; flex-shrink: 0;
        }
        .cdr-foot-total span { font-family: var(--font-ui); font-size: .68rem; color: var(--text-muted); text-transform: uppercase; letter-spacing: .5px; }
        .cdr-foot-total strong { font-family: var(--font-display); font-size: 1.4rem; color: var(--brown); }
        .cdr-checkout-btn {
          flex: 1;
          padding: 14px;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--brown-dark);
          font-family: var(--font-ui); font-size: .95rem; font-weight: 700;
          border-radius: var(--r-pill);
          box-shadow: var(--shadow-gold);
          display: flex; align-items: center; justify-content: center; gap: 6px;
        }
        .cdr-checkout-btn:hover { transform: translateY(-1px); box-shadow: 0 10px 24px rgba(212,175,55,.45); }

        /* Mobile: full width */
        @media (max-width: 480px) {
          .cdr-panel { max-width: 100%; }
          .cdr-head { padding: 16px; }
          .cdr-body { padding: 14px; gap: 16px; }
          .cdr-foot { padding: 14px; }
        }
      `}</style>
    </div>
  );
}
