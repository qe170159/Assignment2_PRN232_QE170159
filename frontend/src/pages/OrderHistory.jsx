import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { orderAPI } from '../api/api';
import './OrderHistory.css';

export const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) return;
      try {
        const response = await orderAPI.getAll();
        setOrders(response.data);
      } catch (err) {
        setError('Failed to load orders');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user]);

  if (!user) {
    return (
      <div className="order-history">
        <div className="error-message">Please login to view your orders</div>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading orders...</div>;
  }

  if (error) {
    return <div className="error-message">{error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div className="order-history">
        <h1>Order History</h1>
        <div className="no-orders">
          <p>You haven't placed any orders yet.</p>
          <a href="/">Start Shopping</a>
        </div>
      </div>
    );
  }

  return (
    <div className="order-history">
      <h1>Order History</h1>
      <div className="orders-list">
        {orders.map((order) => (
          <div key={order._id} className="order-card">
            <div className="order-header">
              <div>
                <h3>Order {order._id.substring(0, 8)}</h3>
                <p className="order-date">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="order-status">
                <span className={`status ${order.status}`}>{order.status.toUpperCase()}</span>
              </div>
            </div>

            <div className="order-items">
              <h4>Items</h4>
              {order.items.map((item, idx) => (
                <div key={idx} className="order-item">
                  <span>{item.productName}</span>
                  <span>Qty: {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-footer">
              <div className="total">
                <strong>Total:</strong>
                <strong>${order.totalAmount.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
