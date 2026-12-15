import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from './favoritesSlice';
import apiJobs from './jobsapi';

export const store = configureStore({
  reducer: {
    // Qui definisci il nome con cui leggerai i dati: state.favorites
    favorites: favoritesReducer,
    [apiJobs.reducerPath]: apiJobs.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiJobs.middleware),
});
