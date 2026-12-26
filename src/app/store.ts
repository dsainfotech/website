import { configureStore } from '@reduxjs/toolkit';
import uiReducer from './uiSlice';
import { baseApi } from '../services/baseApi';

export const store = createStore();

function createStore() {
  return configureStore({
    reducer: {
      ui: uiReducer,
      [baseApi.reducerPath]: baseApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(baseApi.middleware),
  });
}

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
