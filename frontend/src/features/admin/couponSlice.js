import { createSlice } from '@reduxjs/toolkit';

const couponSlice = createSlice({
  name: 'coupon',
  initialState: { coupons: [], loading: false, error: null },
  reducers: {
    setCoupons: (state, action) => { state.coupons = action.payload; },
    addCoupon: (state, action) => { state.coupons.push(action.payload); },
    updateCoupon: (state, action) => {
      const idx = state.coupons.findIndex((c) => c._id === action.payload._id);
      if (idx !== -1) state.coupons[idx] = action.payload;
    },
    removeCoupon: (state, action) => {
      state.coupons = state.coupons.filter((c) => c._id !== action.payload);
    },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
  },
});

export const { setCoupons, addCoupon, updateCoupon, removeCoupon, setLoading, setError } = couponSlice.actions;
export default couponSlice.reducer;
