import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearAuthError } from '../store/authSlice';

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { token, status, error } = useSelector((s) => s.auth);
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({ name: '', email: 'demo@shop.com', password: 'demo123' });

  const from = location.state?.from?.pathname || '/dashboard';
  if (token) return <Navigate to={from} replace />;

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const switchMode = (registerMode) => {
    setIsRegister(registerMode);
    dispatch(clearAuthError());
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const action = isRegister
      ? registerUser(form)
      : loginUser({ email: form.email, password: form.password });
    const result = await dispatch(action);
    if (result.meta.requestStatus === 'fulfilled') navigate(from, { replace: true });
  };

  return (
    <div className="auth-wrap">
      <div className="card" style={{ padding: 26 }}>
        <h2 style={{ marginBottom: 4 }}>Veloris Account</h2>
        <p className="muted" style={{ margin: '0 0 16px' }}>
          {isRegister ? 'Create an account to start shopping.' : 'Sign in to access your cart and orders.'}
        </p>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            className={!isRegister ? 'active' : ''}
            onClick={() => switchMode(false)}
          >
            Login
          </button>
          <button
            type="button"
            className={isRegister ? 'active' : ''}
            onClick={() => switchMode(true)}
          >
            Register
          </button>
        </div>

        <form className="form" onSubmit={onSubmit}>
          {isRegister && (
            <div>
              <label className="field-label" htmlFor="auth-name">
                Full name
              </label>
              <input
                id="auth-name"
                name="name"
                placeholder="Full name"
                value={form.name}
                onChange={onChange}
                required
              />
            </div>
          )}
          <div>
            <label className="field-label" htmlFor="auth-email">
              Email
            </label>
            <input
              id="auth-email"
              name="email"
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={onChange}
              required
            />
          </div>
          <div>
            <label className="field-label" htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={onChange}
              required
            />
          </div>

          {error && <div className="error-banner">{error}</div>}

          <button className="primary" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? 'Please wait...' : isRegister ? 'Create Account' : 'Login'}
          </button>
        </form>

        <div className="demo-hint">
          <span>Demo: demo@shop.com / demo123</span>
          <button
            type="button"
            className="sm"
            onClick={() => {
              switchMode(false);
              setForm({ name: '', email: 'demo@shop.com', password: 'demo123' });
            }}
          >
            Fill Demo
          </button>
        </div>
      </div>
    </div>
  );
}
