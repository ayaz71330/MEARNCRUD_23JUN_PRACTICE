import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notification',
  initialState: {
    notifications: [
      { _id: 'n1', title: 'Order Shipped', message: 'Your order ORD-2024-002 has been shipped!', read: false, createdAt: '2024-06-12T16:00:00Z' },
      { _id: 'n2', title: 'Flash Sale', message: 'Get 20% off on all electronics this weekend!', read: false, createdAt: '2024-06-15T09:00:00Z' },
      { _id: 'n3', title: 'Welcome!', message: 'Welcome to ShopVerse! Enjoy shopping with us.', read: true, createdAt: '2024-01-15T10:00:00Z' },
    ],
  },
  reducers: {
    markAsRead: (state, action) => {
      const n = state.notifications.find((n) => n._id === action.payload);
      if (n) n.read = true;
    },
    markAllAsRead: (state) => {
      state.notifications.forEach((n) => { n.read = true; });
    },
    addNotification: (state, action) => {
      state.notifications.unshift(action.payload);
    },
  },
});

export const { markAsRead, markAllAsRead, addNotification } = notificationSlice.actions;
export default notificationSlice.reducer;
