import { createSlice } from '@reduxjs/toolkit';

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState: [], // lista di job preferiti
  reducers: {
    toggleFavorite: (state, action) => {
      // action.payload = id del job (job._id)
      const exists = state.find((job) => job._id === action.payload._id);
      if (exists) {
        // già preferito → lo rimuovo
        return state.filter((job) => job._id !== action.payload._id);
      }
      // non è preferito → lo aggiungo
      state.push(action.payload);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;