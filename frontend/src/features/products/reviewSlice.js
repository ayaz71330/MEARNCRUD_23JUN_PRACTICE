import { createSlice } from '@reduxjs/toolkit';

const reviewSlice = createSlice({
  name: 'review',
  initialState: { reviews: [], loading: false, error: null },
  reducers: {
    setReviews: (state, action) => { state.reviews = action.payload; },
    addReview: (state, action) => { state.reviews.unshift(action.payload); },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
  },
});

export const { setReviews, addReview, setLoading, setError } = reviewSlice.actions;
export default reviewSlice.reducer;
