import { createSlice } from '@reduxjs/toolkit';
import { getStorageItem, setStorageItem, removeStorageItem } from '../../utils';

const storedAuth = getStorageItem('auth');

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: storedAuth?.user || null,
    token: storedAuth?.token || null,
    isAuthenticated: !!storedAuth?.token,
    loading: false,
    error: null,
  },
  reducers: {
    loginStart: (state) => {
      state.loading = true;
      state.error = null;
    },
    loginSuccess: (state, action) => {
      state.loading = false;
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      setStorageItem('auth', { user: action.payload.user, token: action.payload.token });
    },
    loginFailure: (state, action) => {
      state.loading = false;
      state.error = action.payload;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isAuthenticated = false;
      removeStorageItem('auth');
    },
    updateUser: (state, action) => {
      state.user = { ...state.user, ...action.payload };
      setStorageItem('auth', { user: state.user, token: state.token });
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { loginStart, loginSuccess, loginFailure, logout, updateUser, clearError } = authSlice.actions;
export default authSlice.reducer;
