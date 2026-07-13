import { createSlice } from '@reduxjs/toolkit';
import { getStorageItem, setStorageItem } from '../../utils';

const storedCart = getStorageItem('cart', []);

const cartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: storedCart,
    coupon: null,
  },
  reducers: {
    addToCart: (state, action) => {
      const existing = state.items.find((i) => i.productId === action.payload.productId);
      if (existing) {
        existing.quantity += action.payload.quantity || 1;
      } else {
        state.items.push({ ...action.payload, quantity: action.payload.quantity || 1 });
      }
      setStorageItem('cart', state.items);
    },
    removeFromCart: (state, action) => {
      state.items = state.items.filter((i) => i.productId !== action.payload);
      setStorageItem('cart', state.items);
    },
    updateQuantity: (state, action) => {
      const item = state.items.find((i) => i.productId === action.payload.productId);
      if (item) {
        item.quantity = Math.max(1, action.payload.quantity);
      }
      setStorageItem('cart', state.items);
    },
    clearCart: (state) => {
      state.items = [];
      state.coupon = null;
      setStorageItem('cart', []);
    },
    applyCoupon: (state, action) => {
      state.coupon = action.payload;
    },
    removeCoupon: (state) => {
      state.coupon = null;
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart, applyCoupon, removeCoupon } = cartSlice.actions;

export const selectCartTotal = (state) => {
  const subtotal = state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const coupon = state.cart.coupon;
  let discount = 0;
  if (coupon) {
    if (coupon.discountType === 'percentage') {
      discount = Math.min((subtotal * coupon.discountValue) / 100, coupon.maxDiscount);
    } else {
      discount = coupon.discountValue;
    }
  }
  return { subtotal, discount, total: Math.max(0, subtotal - discount), itemCount: state.cart.items.reduce((s, i) => s + i.quantity, 0) };
};

export default cartSlice.reducer;
