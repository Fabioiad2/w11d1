import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '../favorites/favoritesSlice';
import counterslice from '../Counter/CounterSlice';
import cartSlice from '../Cart/cartSlice';

export const store = configureStore({
  reducer: {
    // Qui definisci il nome con cui leggerai i dati: state.favorites
    favorites: favoritesReducer,
    counter: counterslice,
    cart:cartSlice
  },
});