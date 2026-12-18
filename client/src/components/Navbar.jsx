import { useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../store/authSlice';
import { fetchCart, clearCartLocal, selectCartCount } from '../store/cartSlice';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, user } = useSelector((s) => s.auth);
  const count = useSelector(selectCartCount);

  // Load the cart from the backend whenever a user is logged in
  useEffect(() => {
    if (token) dispatch(fetchCart());
  }, [token, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCartLocal());
    navigate('/');
  };

  return (
    <header className="navbar-wrap">
      <nav className="navbar">
        <Link to="/" className="brand">
          Veloris
        </Link>

        <div className="nav-links">
          <NavLink to="/" end className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Home
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            About
          </NavLink>
          <NavLink to="/products" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Products
          </NavLink>
          <NavLink to="/dashboard" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Dashboard
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Cart <span className="cart-count">({count})</span>
          </NavLink>
          <NavLink to="/orders" className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
            Orders
          </NavLink>
        </div>

        <span className="spacer" />

        {token ? (
          <div className="nav-user">
            <span>Hi, {user?.name || 'User'}</span>
            <button className="sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        ) : (
          <NavLink to="/login" className="btn btn-primary sm">
            Login
          </NavLink>
        )}
      </nav>
    </header>
  );
}
