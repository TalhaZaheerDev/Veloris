import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';

// Fetch a page of products from the backend (search / filter / sort / pagination)
export const fetchProducts = createAsyncThunk('products/fetch', async (params, { rejectWithValue }) => {
  try {
    const { data } = await api.get('/products', { params });
    return data;
  } catch (e) {
    return rejectWithValue(e.response?.data?.message || 'Failed to load products');
  }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const { data } = await api.get('/products/categories');
  return data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], total: 0, pageCount: 1, categories: [], status: 'idle', error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload.data;
        state.total = action.payload.total;
        state.pageCount = action.payload.pageCount;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload;
      });
  },
});

export default productsSlice.reducer;
