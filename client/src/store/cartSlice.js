import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';

// Convert the backend cart format into the flat shape used by the UI
const normalize = (rows) =>
  rows.map((r) => ({
    productId: r.productId,
    name: r.Product.name,
    price: Number(r.Product.price),
    quantity: r.quantity,
  }));

// ---- Async thunks: each one talks to the backend /cart API ----
export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/cart');
    return normalize(data);
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to load cart');
  }
});

// arg: { product: {id, name, price}, quantity }
export const addToCart = createAsyncThunk('cart/add', async ({ product, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await api.post('/cart', { productId: product.id, quantity });
    return normalize(data);
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to add item to cart');
  }
});

// arg: { productId, quantity }
export const updateQuantity = createAsyncThunk('cart/update', async ({ productId, quantity }, { rejectWithValue }) => {
  try {
    const { data } = await api.put(`/cart/${productId}`, { quantity });
    return normalize(data);
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to update quantity');
  }
});

export const removeFromCart = createAsyncThunk('cart/remove', async (productId, { rejectWithValue }) => {
  try {
    const { data } = await api.delete(`/cart/${productId}`);
    return normalize(data);
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to remove item');
  }
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    clearCartLocal: (state) => {
      state.items = [];
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // Optimistic update in Redux (instant UI) ...
    builder
      .addCase(addToCart.pending, (state, action) => {
        state.error = null;
        const { product, quantity } = action.meta.arg;
        const existing = state.items.find((i) => i.productId === product.id);
        if (existing) existing.quantity += quantity;
        else
          state.items.push({
            productId: product.id,
            name: product.name,
            price: Number(product.price),
            quantity,
          });
      })
      .addCase(updateQuantity.pending, (state, action) => {
        state.error = null;
        const { productId, quantity } = action.meta.arg;
        if (quantity < 1) state.items = state.items.filter((i) => i.productId !== productId);
        else {
          const item = state.items.find((i) => i.productId === productId);
          if (item) item.quantity = quantity;
        }
      })
      .addCase(removeFromCart.pending, (state, action) => {
        state.error = null;
        state.items = state.items.filter((i) => i.productId !== action.meta.arg);
      });

    // ... then synchronise with the authoritative cart returned by the backend
    [fetchCart, addToCart, updateQuantity, removeFromCart].forEach((thunk) => {
      builder
        .addCase(thunk.fulfilled, (state, action) => {
          state.items = action.payload;
          state.status = 'succeeded';
          state.error = null;
        })
        .addCase(thunk.rejected, (state, action) => {
          state.status = 'failed';
          state.error = action.payload || action.error.message;
        });
    });
  },
});

export const { clearCartLocal } = cartSlice.actions;

// Selectors
export const selectCartCount = (state) => state.cart.items.reduce((n, i) => n + i.quantity, 0);
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export default cartSlice.reducer;
