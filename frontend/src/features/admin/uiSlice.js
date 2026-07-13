import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: {
    sidebarOpen: false,
    adminSidebarOpen: true,
    snackbar: { open: false, message: '', severity: 'info' },
    theme: 'light',
    searchOpen: false,
  },
  reducers: {
    toggleSidebar: (state) => { state.sidebarOpen = !state.sidebarOpen; },
    toggleAdminSidebar: (state) => { state.adminSidebarOpen = !state.adminSidebarOpen; },
    showSnackbar: (state, action) => {
      state.snackbar = { open: true, message: action.payload.message, severity: action.payload.severity || 'info' };
    },
    hideSnackbar: (state) => { state.snackbar.open = false; },
    toggleSearch: (state) => { state.searchOpen = !state.searchOpen; },
  },
});

export const { toggleSidebar, toggleAdminSidebar, showSnackbar, hideSnackbar, toggleSearch } = uiSlice.actions;
export default uiSlice.reducer;
