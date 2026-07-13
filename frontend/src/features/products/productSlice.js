import { createSlice } from '@reduxjs/toolkit';

const productSlice = createSlice({
  name: 'product',
  initialState: {
    filters: { search: '', category: '', minPrice: 0, maxPrice: Infinity, sort: 'newest' },
    selectedProduct: null,
    loading: false,
    error: null,
  },
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
    },
    resetFilters: (state) => {
      state.filters = { search: '', category: '', minPrice: 0, maxPrice: Infinity, sort: 'newest' };
    },
    setSelectedProduct: (state, action) => {
      state.selectedProduct = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setFilters, resetFilters, setSelectedProduct, setLoading, setError } = productSlice.actions;
export default productSlice.reducer;
