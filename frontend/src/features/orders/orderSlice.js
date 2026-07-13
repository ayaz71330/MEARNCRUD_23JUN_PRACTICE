import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
  name: 'order',
  initialState: { orders: [], currentOrder: null, loading: false, error: null },
  reducers: {
    setOrders: (state, action) => { state.orders = action.payload; },
    addOrder: (state, action) => { state.orders.unshift(action.payload); },
    setCurrentOrder: (state, action) => { state.currentOrder = action.payload; },
    updateOrderStatus: (state, action) => {
      const order = state.orders.find((o) => o._id === action.payload.id);
      if (order) order.status = action.payload.status;
    },
    setLoading: (state, action) => { state.loading = action.payload; },
    setError: (state, action) => { state.error = action.payload; },
  },
});

export const { setOrders, addOrder, setCurrentOrder, updateOrderStatus, setLoading, setError } = orderSlice.actions;
export default orderSlice.reducer;
