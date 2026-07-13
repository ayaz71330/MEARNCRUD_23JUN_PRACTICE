import { createSlice } from '@reduxjs/toolkit';

const userSlice = createSlice({
  name: 'user',
  initialState: {
    profile: null,
    addresses: [],
    loading: false,
    error: null,
  },
  reducers: {
    setProfile: (state, action) => {
      state.profile = action.payload;
    },
    setAddresses: (state, action) => {
      state.addresses = action.payload;
    },
    addAddress: (state, action) => {
      state.addresses.push(action.payload);
    },
    updateAddress: (state, action) => {
      const idx = state.addresses.findIndex((a) => a._id === action.payload._id);
      if (idx !== -1) state.addresses[idx] = action.payload;
    },
    removeAddress: (state, action) => {
      state.addresses = state.addresses.filter((a) => a._id !== action.payload);
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { setProfile, setAddresses, addAddress, updateAddress, removeAddress, setLoading, setError } = userSlice.actions;
export default userSlice.reducer;
