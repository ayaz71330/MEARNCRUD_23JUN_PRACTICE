import { createSlice } from '@reduxjs/toolkit';
import { getStorageItem, setStorageItem } from '../../utils';

const storedWishlist = getStorageItem('wishlist', []);

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: storedWishlist },
  reducers: {
    addToWishlist: (state, action) => {
      if (!state.items.find((i) => i.productId === action.payload.productId)) {
        state.items.push(action.payload);
        setStorageItem('wishlist', state.items);
      }
    },
    removeFromWishlist: (state, action) => {
      state.items = state.items.filter((i) => i.productId !== action.payload);
      setStorageItem('wishlist', state.items);
    },
    clearWishlist: (state) => {
      state.items = [];
      setStorageItem('wishlist', []);
    },
  },
});

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistSlice.actions;
export default wishlistSlice.reducer;
