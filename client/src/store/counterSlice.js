import { createSlice } from '@reduxjs/toolkit';

// Holds the "quantity to add" chosen for each product (keyed by product id).
const counterSlice = createSlice({
  name: 'counter',
  initialState: { quantities: {} },
  reducers: {
    increment: (state, action) => {
      const id = action.payload;
      state.quantities[id] = (state.quantities[id] || 1) + 1;
    },
    decrement: (state, action) => {
      const id = action.payload;
      state.quantities[id] = Math.max((state.quantities[id] || 1) - 1, 1);
    },
    reset: (state, action) => {
      state.quantities[action.payload] = 1;
    },
  },
});

export const { increment, decrement, reset } = counterSlice.actions;
export const selectQuantity = (id) => (state) => state.counter.quantities[id] || 1;
export default counterSlice.reducer;
