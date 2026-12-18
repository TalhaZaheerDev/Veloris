import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Products from './pages/Products';
import Dashboard from './pages/Dashboard';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import Login from './pages/Login';

// Lazy loading: the About page is only downloaded when the user visits /about
const About = lazy(() => import('./pages/About'));

export default function App() {
  return (
    <>
      <Navbar />
      <main className="container">
        <Suspense fallback={<p className="muted">Loading page...</p>}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/login" element={<Login />} />

            {/* Protected routes */}
            <Route element={<PrivateRoute />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/orders" element={<Orders />} />
            </Route>

            <Route
              path="*"
              element={
                <div className="empty-state">
                  <h3>404 - Page not found</h3>
                  <p>The page you requested does not exist.</p>
                  <Link to="/" className="btn btn-primary">
                    Go to Home
                  </Link>
                </div>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <footer className="site-footer">
        <div className="footer-inner">
          <span>© 2026 Veloris Store</span>
        </div>
      </footer>
    </>
  );
}
