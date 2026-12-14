import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../favorites/favoritesSlice';
export const store = configureStore({
  reducer: {
    // Qui definisci il nome con cui leggerai i dati: state.favorites
    favorites: favoritesReducer,
  },
});