import React, { useState } from 'react';
import { DELIVERY_SLOTS } from '../data/products';

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  cartItems, 
  subtotal, 
  discountAmount, 
  grandTotal, 
  onOrderSuccess 
}) {
  const [step, setStep] = useState(1); // 1: Contact, 2: Address/Slot, 3: Payment, 4: Success
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    landmark: '',
    pincode: '',
    slotId: 'standard',
    paymentMethod: 'upi'
  });
  
  const [errors, setErrors] = useState({});
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  const validateStep1 = () => {
    const err = {};
    if (!formData.name.trim()) err.name = 'Name is required';
    if (!formData.email.trim()) {
      err.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      err.email = 'Invalid email address';
    }
    if (!formData.phone.trim()) {
      err.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone.trim())) {
      err.phone = 'Phone must be a valid 10-digit number';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const validateStep2 = () => {
    const err = {};
    if (!formData.address.trim()) err.address = 'Street address is required';
    if (!formData.pincode.trim()) {
      err.pincode = 'Pincode is required';
    } else if (!/^\d{6}$/.test(formData.pincode.trim())) {
      err.pincode = 'Pincode must be 6 digits';
    }
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleNextStep = () => {
    if (step === 1 && validateStep1()) {
      setStep(2);
    } else if (step === 2 && validateStep2()) {
      setStep(3);
    }
  };

  const handlePrevStep = () => {
    setStep(prev => Math.max(1, prev - 1));
  };

  const selectedSlot = DELIVERY_SLOTS.find(s => s.id === formData.slotId) || DELIVERY_SLOTS[0];
  
  // Calculate final checkout prices based on slot extra fees
  const getSlotFee = () => {
    if (formData.slotId === 'evening') return 49;
    if (formData.slotId === 'midnight') return 150;
    return 0;
  };

  const finalGrandTotal = grandTotal + getSlotFee();

  const handleConfirmOrder = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const generatedId = `AM-${Math.floor(100000 + Math.random() * 900000)}`;
      setOrderId(generatedId);
      setIsProcessing(false);
      setStep(4);
    }, 2000);
  };

  const handleCloseAndReset = () => {
    if (step === 4) {
      onOrderSuccess(); // Clears cart in parent
    }
    onClose();
    setStep(1);
    setFormData({
      name: '',
      email: '',
      phone: '',
      address: '',
      landmark: '',
      pincode: '',
      slotId: 'standard',
      paymentMethod: 'upi'
    });
  };

  return (
    <div className="checkout-overlay" onClick={handleCloseAndReset}>
      <div className="checkout-container glass animate-fade-in" onClick={e => e.stopPropagation()}>
        
        {/* Header */}
        <div className="checkout-header">
          <h3>
            {step < 4 ? `Secure Checkout (Step ${step} of 3)` : 'Order Placed Successfully! 🎉'}
          </h3>
          <button className="close-checkout-btn" onClick={handleCloseAndReset}>✕</button>
        </div>

        {/* Steps tracker */}
        {step < 4 && (
          <div className="steps-indicator">
            <span className={`step-dot ${step >= 1 ? 'active' : ''}`}>1. Contact</span>
            <span className="step-line"></span>
            <span className={`step-dot ${step >= 2 ? 'active' : ''}`}>2. Delivery</span>
            <span className="step-line"></span>
            <span className={`step-dot ${step >= 3 ? 'active' : ''}`}>3. Payment</span>
          </div>
        )}

        <div className="checkout-body">
          {/* STEP 1: Contact details */}
          {step === 1 && (
            <div className="checkout-form animate-fade-in">
              <h4>Contact Information</h4>
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  placeholder="Enter full name" 
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                />
                {errors.name && <span className="error-text">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input 
                  type="email" 
                  placeholder="name@example.com" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                />
                {errors.email && <span className="error-text">{errors.email}</span>}
              </div>

              <div className="form-group">
                <label>Mobile Number</label>
                <input 
                  type="tel" 
                  placeholder="10-digit mobile number" 
                  maxLength={10}
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value.replace(/\D/g, '')})}
                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}
              </div>
            </div>
          )}

          {/* STEP 2: Address and Delivery Slot */}
          {step === 2 && (
            <div className="checkout-form animate-fade-in">
              <h4>Delivery Information</h4>
              <div className="form-group">
                <label>Street Address</label>
                <textarea 
                  rows={2}
                  placeholder="House/Flat number, building name, street name" 
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                />
                {errors.address && <span className="error-text">{errors.address}</span>}
              </div>

              <div className="form-row">
                <div className="form-group flex-1">
                  <label>Landmark (Optional)</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Near Amogha Cafe" 
                    value={formData.landmark}
                    onChange={e => setFormData({...formData, landmark: e.target.value})}
                  />
                </div>
                <div className="form-group flex-1">
                  <label>Pincode</label>
                  <input 
                    type="text" 
                    maxLength={6}
                    placeholder="6-digit Pincode" 
                    value={formData.pincode}
                    onChange={e => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '')})}
                  />
                  {errors.pincode && <span className="error-text">{errors.pincode}</span>}
                </div>
              </div>

              <div className="form-group">
                <label>Select Delivery Slot</label>
                <div className="slots-list">
                  {DELIVERY_SLOTS.map(slot => (
                    <label key={slot.id} className={`slot-radio ${formData.slotId === slot.id ? 'active' : ''}`}>
                      <input 
                        type="radio" 
                        name="delivery-slot" 
                        value={slot.id} 
                        checked={formData.slotId === slot.id}
                        onChange={e => setFormData({...formData, slotId: e.target.value})}
                      />
                      <div className="slot-info">
                        <span className="slot-name">{slot.name}</span>
                        <span className="slot-time">{slot.time}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Payment details */}
          {step === 3 && (
            <div className="checkout-form animate-fade-in">
              <h4>Select Payment Method</h4>
              <div className="payment-options">
                <label className={`payment-radio ${formData.paymentMethod === 'upi' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="upi" 
                    checked={formData.paymentMethod === 'upi'}
                    onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <span>📱 UPI (Google Pay, PhonePe, Paytm)</span>
                </label>

                <label className={`payment-radio ${formData.paymentMethod === 'card' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="card" 
                    checked={formData.paymentMethod === 'card'}
                    onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <span>💳 Credit or Debit Card</span>
                </label>

                <label className={`payment-radio ${formData.paymentMethod === 'cod' ? 'active' : ''}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={formData.paymentMethod === 'cod'}
                    onChange={e => setFormData({...formData, paymentMethod: e.target.value})}
                  />
                  <span>💵 Cash on Delivery (COD)</span>
                </label>
              </div>

              {/* Secure payment banner */}
              <div className="secure-badge">
                🔒 Your transaction is secured with 256-bit SSL encryption.
              </div>
            </div>
          )}

          {/* STEP 4: Success confirmation screen */}
          {step === 4 && (
            <div className="success-screen animate-fade-in">
              <div className="success-tick">✓</div>
              <h2>Order Confirmed!</h2>
              <p className="order-number">Order ID: <strong>{orderId}</strong></p>
              
              <div className="success-receipt glass">
                <h4>Delivery Details</h4>
                <p>Deliver to: <strong>{formData.name}</strong></p>
                <p>Address: <strong>{formData.address}, {formData.landmark ? `${formData.landmark}, ` : ''}{formData.pincode}</strong></p>
                <p>Delivery Slot: <strong>{selectedSlot.name} ({selectedSlot.time})</strong></p>
                <p>Payment Mode: <strong>{formData.paymentMethod.toUpperCase()}</strong></p>
                <p className="receipt-total">Amount Paid: <strong>₹{finalGrandTotal}</strong></p>
              </div>

              <p className="success-info">A confirmation email and SMS with live tracking link has been sent to your registered contacts.</p>
              
              <button className="btn-primary" onClick={handleCloseAndReset}>
                Continue Cravings 🍰
              </button>
            </div>
          )}

          {/* Right Side Summary panel (Only for Step 1, 2, 3) */}
          {step < 4 && (
            <div className="checkout-summary-panel glass">
              <h4>Order Summary</h4>
              <div className="summary-items">
                {cartItems.map(item => (
                  <div key={item.id} className="summary-item-row">
                    <span className="summary-item-name">
                      {item.product.name} (x{item.quantity})
                    </span>
                    <span className="summary-item-price">₹{item.totalPrice}</span>
                  </div>
                ))}
              </div>

              <div className="summary-calc-breakdown">
                <div className="calc-row">
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="calc-row discount">
                    <span>Discount</span>
                    <span>-₹{discountAmount}</span>
                  </div>
                )}
                {getSlotFee() > 0 && (
                  <div className="calc-row slot-extra">
                    <span>Delivery Slot Fee</span>
                    <span>+₹{getSlotFee()}</span>
                  </div>
                )}
                <div className="calc-row final-total">
                  <span>Payable Amount</span>
                  <span>₹{finalGrandTotal}</span>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Action Controls for steps */}
        {step < 4 && (
          <div className="checkout-footer">
            {step > 1 && (
              <button className="btn-outline" onClick={handlePrevStep}>
                ← Back
              </button>
            )}
            
            {step < 3 ? (
              <button className="btn-primary flex-1 margin-left-auto" onClick={handleNextStep}>
                Continue →
              </button>
            ) : (
              <button 
                className="btn-primary flex-1 margin-left-auto pay-btn" 
                onClick={handleConfirmOrder}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing Payment...' : `Pay & Place Order (₹${finalGrandTotal})`}
              </button>
            )}
          </div>
        )}

      </div>

      <style>{`
        .checkout-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0,0,0,0.5);
          z-index: 300;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .checkout-container {
          width: 100%;
          max-width: 800px;
          background: #ffffff;
          border-radius: var(--border-radius-lg);
          box-shadow: var(--shadow-lg);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          max-height: 90vh;
        }

        .checkout-header {
          padding: 18px 24px;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .close-checkout-btn {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-muted);
        }

        .steps-indicator {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 14px 24px;
          background: var(--bg-main);
          border-bottom: 1px solid var(--border-color);
        }

        .step-dot {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
        }

        .step-dot.active {
          color: var(--primary);
        }

        .step-line {
          height: 1px;
          background: var(--border-color);
          flex: 1;
          max-width: 60px;
        }

        .checkout-body {
          display: flex;
          flex: 1;
          overflow-y: auto;
        }

        .checkout-form {
          flex: 1.2;
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .checkout-form h4 {
          font-size: 1.1rem;
          color: var(--secondary);
          margin-bottom: 8px;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .form-group label {
          font-size: 0.8rem;
          font-weight: 600;
          color: var(--text-muted);
        }

        .form-group input, .form-group textarea {
          padding: 10px 12px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
          font-size: 0.85rem;
          outline: none;
        }

        .form-group input:focus, .form-group textarea:focus {
          border-color: var(--primary);
        }

        .form-row {
          display: flex;
          gap: 12px;
        }

        .error-text {
          font-size: 0.75rem;
          color: var(--accent);
          font-weight: 600;
        }

        .slots-list {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .slot-radio {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
          cursor: pointer;
        }

        .slot-radio input {
          accent-color: var(--primary);
        }

        .slot-radio.active {
          border-color: var(--primary);
          background: rgba(212, 175, 55, 0.05);
        }

        .slot-info {
          display: flex;
          flex-direction: column;
        }

        .slot-name {
          font-size: 0.85rem;
          font-weight: 700;
        }

        .slot-time {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .payment-options {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .payment-radio {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 14px 16px;
          border-radius: var(--border-radius-sm);
          border: 1px solid var(--border-color);
          cursor: pointer;
          font-weight: 600;
          font-size: 0.9rem;
        }

        .payment-radio input {
          accent-color: var(--primary);
        }

        .payment-radio.active {
          border-color: var(--primary);
          background: rgba(212, 175, 55, 0.05);
        }

        .secure-badge {
          margin-top: 12px;
          text-align: center;
          font-size: 0.75rem;
          color: #4CAF50;
          font-weight: 600;
          background: rgba(76, 175, 80, 0.08);
          padding: 10px;
          border-radius: var(--border-radius-sm);
        }

        .checkout-summary-panel {
          flex: 0.8;
          border-left: 1px solid var(--border-color);
          padding: 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
          background: var(--bg-main);
        }

        .checkout-summary-panel h4 {
          font-size: 1rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 8px;
        }

        .summary-items {
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-height: 180px;
          overflow-y: auto;
        }

        .summary-item-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          color: var(--text-muted);
        }

        .summary-item-name {
          font-weight: 600;
        }

        .summary-calc-breakdown {
          border-top: 1px solid var(--border-color);
          padding-top: 14px;
          margin-top: auto;
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .calc-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.85rem;
          color: var(--text-muted);
        }

        .calc-row.discount {
          color: #4CAF50;
          font-weight: 600;
        }

        .calc-row.slot-extra {
          color: var(--accent);
          font-weight: 600;
        }

        .calc-row.final-total {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--secondary);
          border-top: 1px dashed var(--border-color);
          padding-top: 10px;
          margin-top: 4px;
        }

        .checkout-footer {
          padding: 16px 24px;
          border-top: 1px solid var(--border-color);
          display: flex;
          gap: 16px;
          background: #ffffff;
        }

        .margin-left-auto {
          margin-left: auto;
        }

        .success-screen {
          width: 100%;
          padding: 40px 24px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .success-tick {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: #4CAF50;
          color: #ffffff;
          font-size: 2.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 16px;
          box-shadow: 0 6px 16px rgba(76, 175, 80, 0.3);
          animation: pulse 2s infinite;
        }

        .success-screen h2 {
          font-size: 1.8rem;
          margin-bottom: 4px;
        }

        .order-number {
          font-size: 0.95rem;
          color: var(--text-muted);
          margin-bottom: 24px;
        }

        .success-receipt {
          width: 100%;
          max-width: 500px;
          padding: 20px;
          border-radius: var(--border-radius-md);
          text-align: left;
          margin-bottom: 24px;
          border: 1px dashed var(--primary);
        }

        .success-receipt h4 {
          font-size: 0.9rem;
          margin-bottom: 10px;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 6px;
        }

        .success-receipt p {
          font-size: 0.8rem;
          margin-bottom: 6px;
          color: var(--text-muted);
        }

        .success-receipt p strong {
          color: var(--text-dark);
        }

        .receipt-total {
          border-top: 1px solid var(--border-color);
          padding-top: 6px;
          margin-top: 10px;
          font-size: 0.9rem !important;
          color: var(--secondary) !important;
        }

        .success-info {
          font-size: 0.85rem;
          color: var(--text-muted);
          max-width: 460px;
          margin-bottom: 24px;
        }

        .pay-btn {
          height: 44px;
          font-size: 0.95rem;
        }

        @media (max-width: 768px) {
          .checkout-body {
            flex-direction: column;
          }

          .checkout-summary-panel {
            border-left: none;
            border-top: 1px solid var(--border-color);
            flex: none;
          }
        }
      `}</style>
    </div>
  );
}
