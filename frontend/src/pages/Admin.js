import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../utils/api';
import './Admin.css';

const statusClass = (s) => `status-chip status-${s}`;

const StatCard = ({ label, value, icon, color }) => (
  <div className="stat-card">
    <div className="stat-icon" style={{ background: color }}>{icon}</div>
    <div>
      <p className="stat-value">{value}</p>
      <p className="stat-label">{label}</p>
    </div>
  </div>
);

const Admin = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [s, p, o] = await Promise.all([
          API.get('/admin/stats'),
          API.get('/products?limit=50'),
          API.get('/orders?limit=20'),
        ]);
        setStats(s.data);
        setProducts(p.data.products);
        setOrders(o.data.orders);
      } catch (err) { console.error(err); }
      finally { setLoading(false); }
    };
    fetchData();
  }, []);

  const updateOrderStatus = async (id, status) => {
    try {
      await API.put(`/orders/${id}/status`, { status });
      setOrders((prev) => prev.map((o) => o._id === id ? { ...o, orderStatus: status } : o));
    } catch { alert('Failed to update order'); }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm('Delete this product?')) return;
    try {
      await API.delete(`/products/${id}`);
      setProducts((prev) => prev.filter((p) => p._id !== id));
    } catch { alert('Failed to delete'); }
  };

  if (loading) return <div className="spinner" style={{ paddingTop: 120 }} />;

  return (
    <div className="admin-page page-wrapper">
      <div className="container">
        <div className="admin-header">
          <h1 className="admin-title">Admin Dashboard</h1>
          <div className="admin-tabs">
            {['dashboard', 'products', 'orders'].map((tab) => (
              <button key={tab} className={`admin-tab ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}>
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {activeTab === 'dashboard' && stats && (
          <div>
            <div className="stats-grid">
              <StatCard label="Total Revenue" value={`$${stats.totalRevenue.toFixed(2)}`} icon="$" color="#c9a96e22" />
              <StatCard label="Total Orders" value={stats.totalOrders} icon="📦" color="#3498db22" />
              <StatCard label="Products" value={stats.totalProducts} icon="👔" color="#27ae6022" />
              <StatCard label="Customers" value={stats.totalUsers} icon="👤" color="#9b59b622" />
            </div>

            <h3 className="admin-section-title">Recent Orders</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead>
                <tbody>
                  {stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td><Link to={`/orders/${order._id}`}>#{order._id.slice(-8).toUpperCase()}</Link></td>
                      <td>{order.user?.name || 'N/A'}</td>
                      <td>${order.totalPrice.toFixed(2)}</td>
                      <td><span className={statusClass(order.orderStatus)}>{order.orderStatus}</span></td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="admin-section-title">Top Products</h3>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Product</th><th>Units Sold</th><th>Revenue</th></tr></thead>
                <tbody>
                  {stats.topProducts.map((p) => (
                    <tr key={p._id}>
                      <td>{p.name}</td>
                      <td>{p.sold}</td>
                      <td>${p.revenue.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'products' && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 24 }}>
              <Link to="/admin/products/new" className="btn btn-primary">+ Add Product</Link>
            </div>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead><tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Actions</th></tr></thead>
                <tbody>
                  {products.map((p) => {
                    const totalStock = p.variants.reduce((a, v) => a + v.stock, 0);
                    return (
                      <tr key={p._id}>
                        <td><img src={p.images[0]?.url} alt={p.name} className="admin-product-thumb" /></td>
                        <td>{p.name}</td>
                        <td style={{ textTransform: 'capitalize' }}>{p.category}</td>
                        <td>${p.price}</td>
                        <td><span className={totalStock < 10 ? 'low-stock' : ''}>{totalStock}</span></td>
                        <td>
                          <div className="admin-actions">
                            <Link to={`/products/${p._id}`} className="admin-action-btn">View</Link>
                            <button onClick={() => deleteProduct(p._id)} className="admin-action-btn danger">Delete</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Paid</th><th>Status</th><th>Update</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td><Link to={`/orders/${order._id}`}>#{order._id.slice(-8).toUpperCase()}</Link></td>
                    <td>{order.user?.name || 'N/A'}</td>
                    <td>{order.orderItems.length}</td>
                    <td>${order.totalPrice.toFixed(2)}</td>
                    <td>{order.isPaid ? '✅' : '❌'}</td>
                    <td><span className={statusClass(order.orderStatus)}>{order.orderStatus}</span></td>
                    <td>
                      <select
                        className="status-select"
                        value={order.orderStatus}
                        onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                      >
                        {['pending','processing','shipped','delivered','cancelled'].map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
