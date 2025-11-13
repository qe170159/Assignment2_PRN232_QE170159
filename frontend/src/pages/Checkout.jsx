import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api/api';
import './Checkout.css';

export const Checkout = () => {
  const { cart, getTotalPrice, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);

  if (!user) {
    return (
      <div className="checkout">
        <div className="error-message">
          Please <a href="/login">login</a> to place an order
        </div>
      </div>
    );
  }

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="checkout">
        <div className="error-message">Your cart is empty. Add items before checkout.</div>
      </div>
    );
  }

  const handlePlaceOrder = async () => {
    setLoading(true);
    setError('');
    try {
      const orderItems = cart.map((item) => ({
        productId: item._id,
        quantity: item.quantity
      }));

      await orderAPI.create({ items: orderItems });
      setOrderPlaced(true);
      clearCart();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place order');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="checkout">
        <div className="success-container">
          <div className="success-icon">✓</div>
          <h1>Order Placed Successfully!</h1>
          <p>Thank you for your purchase. Your order has been confirmed.</p>
          <button onClick={() => navigate('/orders')}>View Orders</button>
          <button onClick={() => navigate('/')}>Continue Shopping</button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>
      <div className="checkout-container">
        <div className="order-review">
          <h2>Order Review</h2>
          {error && <div className="error-message">{error}</div>}

          <div className="review-items">
            {cart.map((item) => (
              <div key={item._id} className="review-item">
                <div>
                  <h4>{item.name}</h4>
                  <p>Qty: {item.quantity}</p>
                </div>
                <p className="item-price">${(item.price * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="review-summary">
            <div className="summary-row">
              <span>Subtotal:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span>$0.00</span>
            </div>
            <div className="summary-row">
              <span>Tax:</span>
              <span>$0.00</span>
            </div>
            <div className="summary-row total">
              <span>Total:</span>
              <span>${getTotalPrice().toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="payment-section">
          <h2>Payment Information</h2>

          <div className="shipping-info">
            <h3>Shipping To</h3>
            <p>
              <strong>{user.name || user.email}</strong>
            </p>
            <p>{user.email}</p>
          </div>

          <div className="payment-method">
            <h3>Payment Method</h3>
            <div className="payment-option">
              <input type="radio" id="card" name="payment" defaultChecked />
              <label htmlFor="card">Credit/Debit Card</label>
            </div>
            <div className="card-form">
              <input type="text" placeholder="Card Number" disabled value="**** **** **** 1234" />
              <div className="card-row">
                <input type="text" placeholder="MM/YY" disabled value="12/25" />
                <input type="text" placeholder="CVV" disabled value="***" />
              </div>
            </div>
          </div>

          <button className="place-order-btn" onClick={handlePlaceOrder} disabled={loading}>
            {loading ? 'Processing...' : 'Place Order'}
          </button>

          <button className="cancel-btn" onClick={() => navigate('/cart')}>
            Back to Cart
          </button>
        </div>
      </div>
    </div>
  );
};
