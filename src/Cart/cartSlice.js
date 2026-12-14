import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: [],
  reducers: {
    addProduct: (state, action) => {
      if (state.some((s) => s.id == action.payload.id)) {
        return;
      } 
        console.log(action.payload);
        state.push(action.payload);
      
    },
    removeFromCart: (state, action) => {
      console.log(action.payload);
      return state.filter((s) => s.id !== action.payload);
    },
  },
});
export const { addProduct, removeFromCart } = cartSlice.actions;

export default cartSlice.reducer;
