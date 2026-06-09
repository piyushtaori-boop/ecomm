import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import API from '../utils/api';
import toast from 'react-hot-toast';
import './Checkout.css';

const steps = ['Shipping', 'Review & Pay'];

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, itemsPrice, shippingPrice, taxPrice, totalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [shipping, setShipping] = useState({
    fullName: user?.name || '', street: '', city: '', state: '', zip: '', country: 'US',
  });

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep(1);
  };

  const handlePlaceOrder = async () => {
    setSubmitting(true);
    try {
      const orderData = {
        orderItems: cartItems.map((i) => ({
          product: i.product, name: i.name, image: i.image,
          price: i.price, size: i.size, color: i.color, quantity: i.quantity,
        })),
        shippingAddress: shipping,
        paymentMethod: 'Stripe (Demo)',
        itemsPrice, shippingPrice, taxPrice, totalPrice,
      };
      const { data: order } = await API.post('/orders', orderData);
      // Simulate payment success
      await API.put(`/orders/${order._id}/pay`, {
        id: `pi_demo_${Date.now()}`,
        status: 'succeeded',
        update_time: new Date().toISOString(),
        email_address: user.email,
      });
      clearCart();
      toast.success('Order placed successfully!');
      navigate(`/orders/${order._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Order failed');
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) { navigate('/cart'); return null; }

  return (
    <div className="checkout-page page-wrapper">
      <div className="container">
        <div className="checkout-header">
          <h1 className="checkout-title">Checkout</h1>
          <div className="checkout-steps">
            {steps.map((s, i) => (
              <React.Fragment key={s}>
                <div className={`step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
                  <span className="step-num">{i < step ? '✓' : i + 1}</span>
                  <span className="step-label">{s}</span>
                </div>
                {i < steps.length - 1 && <div className={`step-line ${i < step ? 'done' : ''}`} />}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="checkout-layout">
          <div className="checkout-main">
            {step === 0 && (
              <form className="checkout-form" onSubmit={handleShippingSubmit}>
                <h2 className="form-section-title">Shipping Address</h2>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input required className="form-input" value={shipping.fullName}
                    onChange={(e) => setShipping({ ...shipping, fullName: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Street Address</label>
                  <input required className="form-input" placeholder="123 Main St"
                    value={shipping.street} onChange={(e) => setShipping({ ...shipping, street: e.target.value })} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input required className="form-input" value={shipping.city}
                      onChange={(e) => setShipping({ ...shipping, city: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input required className="form-input" placeholder="CA" maxLength={2}
                      value={shipping.state} onChange={(e) => setShipping({ ...shipping, state: e.target.value })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">ZIP</label>
                    <input required className="form-input" placeholder="90210"
                      value={shipping.zip} onChange={(e) => setShipping({ ...shipping, zip: e.target.value })} />
                  </div>
                </div>
                <button type="submit" className="btn btn-primary checkout-next-btn">
                  Continue to Review →
                </button>
              </form>
            )}

            {step === 1 && (
              <div className="review-step">
                <h2 className="form-section-title">Review Your Order</h2>
                <div className="review-shipping">
                  <h4>Shipping to</h4>
                  <p>{shipping.fullName}</p>
                  <p>{shipping.street}</p>
                  <p>{shipping.city}, {shipping.state} {shipping.zip}</p>
                  <button className="btn-ghost" onClick={() => setStep(0)}>Edit</button>
                </div>

                <div className="review-items">
                  {cartItems.map((item) => (
                    <div key={item.key} className="review-item">
                      <img src={item.image} alt={item.name} />
                      <div className="review-item-info">
                        <p className="review-item-name">{item.name}</p>
                        <p className="review-item-variant">{item.size} · {item.color} · Qty {item.quantity}</p>
                      </div>
                      <span className="review-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="demo-payment-notice">
                  <span>🔒</span>
                  <span>This is a demo checkout. No real payment will be charged.</span>
                </div>

                <button
                  className="btn btn-primary checkout-next-btn"
                  onClick={handlePlaceOrder}
                  disabled={submitting}
                >
                  {submitting ? 'Placing Order...' : `Place Order · $${totalPrice.toFixed(2)}`}
                </button>
              </div>
            )}
          </div>

          {/* Order summary sidebar */}
          <div className="checkout-sidebar">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-items">
              {cartItems.map((item) => (
                <div key={item.key} className="summary-item">
                  <span>{item.name} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="divider" />
            <div className="summary-row"><span>Subtotal</span><span>${itemsPrice.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{shippingPrice === 0 ? 'Free' : `$${shippingPrice}`}</span></div>
            <div className="summary-row"><span>Tax</span><span>${taxPrice.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><span>${totalPrice.toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
