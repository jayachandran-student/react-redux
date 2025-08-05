import { createSlice } from '@reduxjs/toolkit';
import items from '../../data/items.json';

const initialState = {
  cartItems: items,
  totalQuantity: items.reduce((total, item) => total + item.quantity, 0),
  totalAmount: items.reduce((total, item) => total + item.price * item.quantity, 0)
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    increment: (state, action) => {
      const item = state.cartItems.find(i => i.id === action.payload);
      if (item) {
        item.quantity++;
        state.totalQuantity++;
        state.totalAmount += item.price;
      }
    },
    decrement: (state, action) => {
      const item = state.cartItems.find(i => i.id === action.payload);
      if (item && item.quantity > 1) {
        item.quantity--;
        state.totalQuantity--;
        state.totalAmount -= item.price;
      }
    }
  }
});

export const { increment, decrement } = cartSlice.actions;
export default cartSlice.reducer;
