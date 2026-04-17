import { configureStore } from '@reduxjs/toolkit';
import cartReducer from './features/cartSlice';
import languageReducer from './features/languageSlice';
import currencyReducer from './features/currencySlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    language: languageReducer,
    currency: currencyReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
