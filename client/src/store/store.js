import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './counterSlice';
import productsReducer from './productsSlice';
import cartReducer from './cartSlice';
import authReducer from './authSlice';

const store = configureStore({
  reducer: {
    counter: counterReducer,
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
  },
});

export default store;
