import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import CategoryFilters from './components/CategoryFilters';
import ProductList from './components/ProductList';
import CustomizeModal from './components/CustomizeModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import ReviewSection from './components/ReviewSection';
import Footer from './components/Footer';

export default function App() {
  const [selectedCity,    setSelectedCity]    = useState('Bangalore');
  const [searchQuery,     setSearchQuery]     = useState('');
  const [activeCategory,  setActiveCategory]  = useState('all');
  const [cartItems,       setCartItems]       = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen,      setIsCartOpen]      = useState(false);
  const [isCheckoutOpen,  setIsCheckoutOpen]  = useState(false);
  const [toast,           setToast]           = useState({ show: false, msg: '', type: 'default' });

  const showToast = (msg, type = 'default') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast(t => ({ ...t, show: false })), 3200);
  };

  // ── Cart operations ──────────────────────────────────────────
  const handleAddToCart = (item) => {
    const id = [
      item.product.id,
      item.selectedWeight,
      item.isEggless ? 'eggless' : 'regular',
      item.cakeMessage,
      item.selectedAddons.map(a => a.id).sort().join('-')
    ].join('|');

    setCartItems(prev => {
      const idx = prev.findIndex(i => i.id === id);
      if (idx > -1) {
        return prev.map((i, n) => n === idx
          ? { ...i, quantity: i.quantity + item.quantity, totalPrice: i.unitPrice * (i.quantity + item.quantity) }
          : i
        );
      }
      return [...prev, { ...item, id }];
    });

    setSelectedProduct(null);
    showToast(`Added ${item.product.name} to cart! 🛒`, 'success');
  };

  const handleUpdateQty = (id, qty) => {
    if (qty <= 0) { handleRemoveItem(id); return; }
    setCartItems(prev =>
      prev.map(i => i.id === id ? { ...i, quantity: qty, totalPrice: i.unitPrice * qty } : i)
    );
  };

  const handleRemoveItem = (id) => {
    const item = cartItems.find(i => i.id === id);
    setCartItems(prev => prev.filter(i => i.id !== id));
    if (item) showToast(`Removed ${item.product.name}.`, 'info');
  };

  const subtotal      = cartItems.reduce((s, i) => s + i.totalPrice, 0);
  const discountAmt   = 0;
  const grandTotal    = subtotal - discountAmt;

  const handleOrderSuccess = () => {
    setCartItems([]);
    setIsCheckoutOpen(false);
    showToast('Order confirmed! Happy dining with Amogha! 🎉', 'success');
  };

  const cartCount = cartItems.reduce((s, i) => s + i.quantity, 0);

  return (
    <div className="app-root">
      <Header
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        cartCount={cartCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      {/* Hero fills the screen; no top padding needed */}
      <Hero onCategorySelect={setActiveCategory} />

      <CategoryFilters activeCategory={activeCategory} setActiveCategory={setActiveCategory} />

      <ProductList
        activeCategory={activeCategory}
        searchQuery={searchQuery}
        onProductSelect={setSelectedProduct}
      />

      <ReviewSection />
      <Footer />

      {/* ── Modals ───────────────────────────────────────── */}
      {selectedProduct && (
        <CustomizeModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
        />
      )}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onCheckoutClick={() => { setIsCartOpen(false); setIsCheckoutOpen(true); }}
      />
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        subtotal={subtotal}
        discountAmount={discountAmt}
        grandTotal={grandTotal}
        onOrderSuccess={handleOrderSuccess}
      />

      {/* ── Toast ─────────────────────────────────────────── */}
      {toast.show && (
        <div className={`toast toast--${toast.type} animate-fade-up`}>
          {toast.msg}
        </div>
      )}

      <style>{`
        .app-root {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        /* Toast */
        .toast {
          position: fixed;
          bottom: 32px;
          left: 50%;
          transform: translateX(-50%);
          font-family: var(--font-ui);
          font-size: .88rem;
          font-weight: 600;
          padding: 14px 28px;
          border-radius: var(--r-pill);
          box-shadow: var(--shadow-lg);
          z-index: 999;
          white-space: nowrap;
          pointer-events: none;
        }
        .toast--success {
          background: var(--brown-dark);
          color: var(--gold-light);
          border: 1px solid rgba(212,175,55,.3);
        }
        .toast--info {
          background: var(--brown-medium);
          color: rgba(255,255,255,.9);
          border: 1px solid rgba(255,255,255,.1);
        }
        .toast--default {
          background: var(--brown-dark);
          color: rgba(255,255,255,.9);
          border: 1px solid rgba(255,255,255,.08);
        }

        @media (max-width: 576px) {
          .toast { left: 16px; right: 16px; transform: none; bottom: 100px; text-align: center; white-space: normal; }
        }
      `}</style>
    </div>
  );
}
