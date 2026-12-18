import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .get('/orders')
      .then((r) => setOrders(r.data))
      .catch((e) => setError(e.response?.data?.message || 'Failed to load orders'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="muted">Loading orders...</p>;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>My Orders</h1>
          <p>History of your completed orders.</p>
        </div>
      </div>

      {error && (
        <div className="error-banner" style={{ marginBottom: 14 }}>
          {error}
        </div>
      )}

      {!error && orders.length === 0 && (
        <div className="empty-state">
          <h3>No orders yet</h3>
          <p>You have not placed any orders yet.</p>
          <Link to="/products" className="btn btn-primary">
            Shop Products
          </Link>
        </div>
      )}

      {orders.map((o) => (
        <div className="card" key={o.id}>
          <div className="order-head">
            <div>
              <h3>
                Order #{o.id} <span className="badge">{o.status}</span>
              </h3>
              <p className="muted" style={{ margin: '4px 0 0' }}>
                {new Date(o.createdAt).toLocaleString()}
              </p>
            </div>
            <span className="tag tabular">{o.paymentRef}</span>
          </div>

          <ul className="receipt-list">
            {o.OrderItems.map((i) => (
              <li key={i.id}>
                <span>
                  {i.name} × {i.quantity}
                </span>
                <span className="tabular">${(Number(i.price) * i.quantity).toFixed(2)}</span>
              </li>
            ))}
          </ul>

          <div className="order-foot">
            <span>Total</span>
            <span className="tabular">${Number(o.total).toFixed(2)}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
