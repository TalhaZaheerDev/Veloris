import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import api from '../api';
import {
  updateQuantity,
  removeFromCart,
  fetchCart,
  selectCartTotal,
  selectCartCount,
} from '../store/cartSlice';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector((s) => s.cart.items);
  const cartError = useSelector((s) => s.cart.error);
  const total = useSelector(selectCartTotal);
  const count = useSelector(selectCartCount);

  const [card, setCard] = useState('4242 4242 4242 4242');
  const [paying, setPaying] = useState(false);
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState(null); // order returned by backend

  const checkout = async () => {
    setPaying(true);
    setError('');
    try {
      const { data } = await api.post('/orders/checkout', { cardNumber: card });
      setConfirmed(data);
      dispatch(fetchCart()); // backend emptied the cart -> sync Redux
    } catch (e) {
      setError(e.response?.data?.message || 'Checkout failed');
    } finally {
      setPaying(false);
    }
  };

  if (confirmed) {
    return (
      <div className="card confirm">
        <h2>Order Confirmed</h2>
        <p className="muted" style={{ margin: '4px 0 12px' }}>
          Thank you for your purchase. Order #{confirmed.id} · Ref: {confirmed.paymentRef}
        </p>

        <ul className="receipt-list">
          {confirmed.OrderItems.map((i) => (
            <li key={i.id}>
              <span>
                {i.name} × {i.quantity}
              </span>
              <span className="tabular">${(Number(i.price) * i.quantity).toFixed(2)}</span>
            </li>
          ))}
        </ul>

        <div className="summary-total" style={{ borderTop: 'none', paddingTop: 0, marginBottom: 20 }}>
          <span>Total paid</span>
          <span>${Number(confirmed.total).toFixed(2)}</span>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/orders" className="btn btn-primary">
            View My Orders
          </Link>
          <Link to="/products" className="btn">
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <div>
          <h1>Shopping Cart</h1>
          <p>Update quantities or remove items before completing checkout.</p>
        </div>
      </div>

      {cartError && (
        <div className="error-banner" style={{ marginBottom: 14 }}>
          {cartError}
        </div>
      )}

      {items.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Add some products to get started.</p>
          <Link to="/products" className="btn btn-primary">
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="table-shell">
            <table>
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Subtotal</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {items.map((i) => (
                  <tr key={i.productId}>
                    <td className="cell-product-name">{i.name}</td>
                    <td className="tabular">${i.price.toFixed(2)}</td>
                    <td>
                      <span className="qty">
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: i.productId, quantity: i.quantity - 1 }))
                          }
                        >
                          -
                        </button>
                        <strong>{i.quantity}</strong>
                        <button
                          type="button"
                          onClick={() =>
                            dispatch(updateQuantity({ productId: i.productId, quantity: i.quantity + 1 }))
                          }
                        >
                          +
                        </button>
                      </span>
                    </td>
                    <td className="tabular">${(i.price * i.quantity).toFixed(2)}</td>
                    <td>
                      <button
                        type="button"
                        className="danger sm"
                        onClick={() => dispatch(removeFromCart(i.productId))}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card">
            <h3 style={{ marginBottom: 12 }}>Order Summary</h3>
            <div className="summary-row">
              <span>Items ({count})</span>
              <span className="tabular">${total.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-total">
              <span>Total bill</span>
              <span>${total.toFixed(2)}</span>
            </div>

            <div className="form" style={{ marginTop: 18 }}>
              <div>
                <label className="field-label" htmlFor="card-input">
                  Card number (mock payment)
                </label>
                <input
                  id="card-input"
                  value={card}
                  onChange={(e) => setCard(e.target.value)}
                  placeholder="16-digit card number"
                />
              </div>
              <p className="muted" style={{ margin: 0 }}>
                Any 16-digit number works. A card ending in 0000 is declined.
              </p>
              {error && <div className="error-banner">{error}</div>}
              <button type="button" className="primary" onClick={checkout} disabled={paying}>
                {paying ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
