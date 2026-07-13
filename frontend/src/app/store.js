import { configureStore } from '@reduxjs/toolkit';
import { apiSlice } from '../api/apiSlice';
import authReducer from '../features/auth/authSlice';
import userReducer from '../features/users/userSlice';
import productReducer from '../features/products/productSlice';
import cartReducer from '../features/cart/cartSlice';
import wishlistReducer from '../features/wishlist/wishlistSlice';
import orderReducer from '../features/orders/orderSlice';
import categoryReducer from '../features/products/categorySlice';
import reviewReducer from '../features/products/reviewSlice';
import couponReducer from '../features/admin/couponSlice';
import notificationReducer from '../features/users/notificationSlice';
import uiReducer from '../features/admin/uiSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    user: userReducer,
    product: productReducer,
    cart: cartReducer,
    wishlist: wishlistReducer,
    order: orderReducer,
    category: categoryReducer,
    review: reviewReducer,
    coupon: couponReducer,
    notification: notificationReducer,
    ui: uiReducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(apiSlice.middleware),
});

export default store;
