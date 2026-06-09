import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import API from '../utils/api';
import './Orders.css';

const statusClass = (s) => `status-chip status-${s}`;

export const OrdersList = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get('/orders/my').then(({ data }) => { setOrders(data); setLoading(false); }).catch(() => setLoading(false));
  }, []);

  if (loading) return <div className="spinner" style={{ paddingTop: 120 }} />;

  return (
    <div className="orders-page page-wrapper">
      <div className="container">
        <h1 className="orders-title">My Orders</h1>
        {orders.length === 0 ? (
          <div className="orders-empty">
            <p>No orders yet.</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: 16 }}>Start Shopping</Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <Link key={order._id} to={`/orders/${order._id}`} className="order-card">
                <div className="order-card-header">
                  <div>
                    <p className="order-id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                  </div>
                  <span className={statusClass(order.orderStatus)}>{order.orderStatus}</span>
                </div>
                <div className="order-card-items">
                  {order.orderItems.slice(0, 3).map((item, i) => (
                    <img key={i} src={item.image} alt={item.name} className="order-thumb" />
                  ))}
                  {order.orderItems.length > 3 && <span className="order-more-items">+{order.orderItems.length - 3}</span>}
                </div>
                <div className="order-card-footer">
                  <span>{order.orderItems.length} items</span>
                  <span className="order-total">${order.totalPrice.toFixed(2)}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const OrderDetail = () => {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get(`/orders/${id}`).then(({ data }) => { setOrder(data); setLoading(false); }).catch(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="spinner" style={{ paddingTop: 120 }} />;
  if (!order) return <div className="container" style={{ padding: '120px 0', textAlign: 'center' }}>Order not found</div>;

  return (
    <div className="order-detail-page page-wrapper">
      <div className="container">
        <div className="order-detail-header">
          <div>
            <h1 className="orders-title">Order #{order._id.slice(-8).toUpperCase()}</h1>
            <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
          <span className={statusClass(order.orderStatus)}>{order.orderStatus}</span>
        </div>

        <div className="order-detail-layout">
          <div>
            <div className="order-section">
              <h3>Items Ordered</h3>
              {order.orderItems.map((item, i) => (
                <div key={i} className="order-detail-item">
                  <img src={item.image} alt={item.name} />
                  <div>
                    <p className="order-item-name">{item.name}</p>
                    <p className="order-item-variant">{item.size} · {item.color}</p>
                    <p className="order-item-qty">Qty: {item.quantity}</p>
                  </div>
                  <span className="order-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            <div className="order-section">
              <h3>Shipping Address</h3>
              <p>{order.shippingAddress.fullName}</p>
              <p>{order.shippingAddress.street}</p>
              <p>{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zip}</p>
              <p>{order.shippingAddress.country}</p>
            </div>
          </div>

          <div className="order-summary-card">
            <h3>Order Summary</h3>
            <div className="summary-row"><span>Subtotal</span><span>${order.itemsPrice.toFixed(2)}</span></div>
            <div className="summary-row"><span>Shipping</span><span>{order.shippingPrice === 0 ? 'Free' : `$${order.shippingPrice}`}</span></div>
            <div className="summary-row"><span>Tax</span><span>${order.taxPrice.toFixed(2)}</span></div>
            <div className="summary-total"><span>Total</span><span>${order.totalPrice.toFixed(2)}</span></div>
            <div className="divider" />
            <div className="summary-row"><span>Payment</span><span>{order.isPaid ? '✅ Paid' : '⏳ Pending'}</span></div>
            <div className="summary-row"><span>Delivery</span><span>{order.isDelivered ? '✅ Delivered' : '📦 Pending'}</span></div>
            {order.trackingNumber && <div className="summary-row"><span>Tracking</span><span>{order.trackingNumber}</span></div>}
          </div>
        </div>

        <Link to="/orders" className="btn btn-outline" style={{ marginTop: 32 }}>← Back to Orders</Link>
      </div>
    </div>
  );
};
