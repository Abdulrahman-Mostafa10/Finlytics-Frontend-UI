import { configureStore } from '@reduxjs/toolkit';
import counterReducer from './slices/counterSlice';
import authSlice from './slices/authSlice';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    authentication : authSlice,
  },
});

// Infer types for RootState and AppDispatch
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
