import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import './Cart.css';

const Cart = () => {
  const { cartItems, removeFromCart, updateQuantity, itemsPrice, shippingPrice, taxPrice, totalPrice } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!user) navigate('/login?redirect=checkout');
    else navigate('/checkout');
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-empty page-wrapper">
        <div className="container">
          <div className="empty-cart-content">
            <div className="empty-cart-icon">◡</div>
            <h2>Your cart is empty</h2>
            <p>Discover pieces worth adding to yours.</p>
            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-wrapper">
      <div className="container">
        <h1 className="cart-title">Shopping Cart <span>({cartItems.length} items)</span></h1>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.key} className="cart-item">
                <div className="cart-item-image">
                  <img src={item.image || 'https://via.placeholder.com/120x160'} alt={item.name} />
                </div>
                <div className="cart-item-info">
                  <h3 className="cart-item-name">{item.name}</h3>
                  <p className="cart-item-variant">{item.size} · {item.color}</p>
                  <div className="cart-item-bottom">
                    <div className="quantity-control">
                      <button onClick={() => updateQuantity(item.key, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.key, item.quantity + 1)}>+</button>
                    </div>
                    <span className="cart-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                </div>
                <button className="cart-item-remove" onClick={() => removeFromCart(item.key)} aria-label="Remove">
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="cart-summary">
            <h3 className="summary-title">Order Summary</h3>
            <div className="summary-rows">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${itemsPrice.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shippingPrice === 0 ? <span style={{ color: 'var(--color-success)' }}>Free</span> : `$${shippingPrice.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax (8%)</span>
                <span>${taxPrice.toFixed(2)}</span>
              </div>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            {shippingPrice > 0 && (
              <p className="free-shipping-note">
                Add ${(150 - itemsPrice).toFixed(2)} more for free shipping
              </p>
            )}
            <button className="btn btn-primary checkout-btn" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <Link to="/products" className="continue-shopping-link">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
