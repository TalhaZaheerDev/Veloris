import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import api from '../api';
import { selectCartCount, selectCartTotal } from '../store/cartSlice';

export default function Dashboard() {
  const user = useSelector((s) => s.auth.user);
  const cartCount = useSelector(selectCartCount);
  const cartTotal = useSelector(selectCartTotal);
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.get('/orders').then((r) => setOrders(r.data)).catch(() => {});
  }, []);

  const spent = orders.reduce((s, o) => s + Number(o.total), 0);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p>
            Welcome back, <strong>{user?.name || 'User'}</strong> ({user?.email})
          </p>
        </div>
      </div>

      <div className="stats">
        <div className="stat-card">
          <p>Items in cart</p>
          <h3>{cartCount}</h3>
        </div>
        <div className="stat-card">
          <p>Current cart value</p>
          <h3>${cartTotal.toFixed(2)}</h3>
        </div>
        <div className="stat-card">
          <p>Orders placed</p>
          <h3>{orders.length}</h3>
        </div>
        <div className="stat-card">
          <p>Total spent</p>
          <h3>${spent.toFixed(2)}</h3>
        </div>
      </div>

      <div className="quick-links">
        <Link to="/products" className="btn btn-primary">
          Browse Products
        </Link>
        <Link to="/cart" className="btn">
          View Cart
        </Link>
        <Link to="/orders" className="btn">
          My Orders
        </Link>
      </div>
    </div>
  );
}
