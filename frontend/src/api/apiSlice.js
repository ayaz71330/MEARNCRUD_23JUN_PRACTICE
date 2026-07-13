import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { mockApi } from '../services/mockApi';

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fakeBaseQuery(),
  tagTypes: ['Product', 'Category', 'Order', 'Review', 'Coupon', 'User', 'Dashboard'],
  endpoints: (builder) => ({
    login: builder.mutation({
      queryFn: async (credentials) => {
        try {
          const data = await mockApi.auth.login(credentials);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
    }),
    register: builder.mutation({
      queryFn: async (userData) => {
        try {
          const data = await mockApi.auth.register(userData);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
    }),
    forgotPassword: builder.mutation({
      queryFn: async (email) => {
        try {
          const data = await mockApi.auth.forgotPassword(email);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
    }),
    getProducts: builder.query({
      queryFn: async (params) => {
        try {
          const data = await mockApi.products.getAll(params);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
      providesTags: ['Product'],
    }),
    getProduct: builder.query({
      queryFn: async (id) => {
        try {
          const data = await mockApi.products.getById(id);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
      providesTags: (_r, _e, id) => [{ type: 'Product', id }],
    }),
    getFeaturedProducts: builder.query({
      queryFn: async () => {
        const data = await mockApi.products.getFeatured();
        return { data };
      },
    }),
    getNewArrivals: builder.query({
      queryFn: async () => {
        const data = await mockApi.products.getNewArrivals();
        return { data };
      },
    }),
    getBestSellers: builder.query({
      queryFn: async () => {
        const data = await mockApi.products.getBestSellers();
        return { data };
      },
    }),
    createProduct: builder.mutation({
      queryFn: async (product) => {
        const data = await mockApi.products.create(product);
        return { data };
      },
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation({
      queryFn: async ({ id, ...product }) => {
        const data = await mockApi.products.update(id, product);
        return { data };
      },
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation({
      queryFn: async (id) => {
        const data = await mockApi.products.delete(id);
        return { data };
      },
      invalidatesTags: ['Product'],
    }),
    getCategories: builder.query({
      queryFn: async () => {
        const data = await mockApi.categories.getAll();
        return { data };
      },
      providesTags: ['Category'],
    }),
    createCategory: builder.mutation({
      queryFn: async (category) => {
        const data = await mockApi.categories.create(category);
        return { data };
      },
      invalidatesTags: ['Category'],
    }),
    updateCategory: builder.mutation({
      queryFn: async ({ id, ...category }) => {
        const data = await mockApi.categories.update(id, category);
        return { data };
      },
      invalidatesTags: ['Category'],
    }),
    deleteCategory: builder.mutation({
      queryFn: async (id) => {
        const data = await mockApi.categories.delete(id);
        return { data };
      },
      invalidatesTags: ['Category'],
    }),
    getOrders: builder.query({
      queryFn: async (userId) => {
        const data = await mockApi.orders.getAll(userId);
        return { data };
      },
      providesTags: ['Order'],
    }),
    createOrder: builder.mutation({
      queryFn: async (order) => {
        const data = await mockApi.orders.create(order);
        return { data };
      },
      invalidatesTags: ['Order'],
    }),
    updateOrderStatus: builder.mutation({
      queryFn: async ({ id, status }) => {
        const data = await mockApi.orders.updateStatus(id, status);
        return { data };
      },
      invalidatesTags: ['Order'],
    }),
    getReviews: builder.query({
      queryFn: async (productId) => {
        const data = await mockApi.reviews.getByProduct(productId);
        return { data };
      },
      providesTags: ['Review'],
    }),
    getAllReviews: builder.query({
      queryFn: async () => {
        const data = await mockApi.reviews.getAll();
        return { data };
      },
      providesTags: ['Review'],
    }),
    createReview: builder.mutation({
      queryFn: async (review) => {
        const data = await mockApi.reviews.create(review);
        return { data };
      },
      invalidatesTags: ['Review'],
    }),
    deleteReview: builder.mutation({
      queryFn: async (id) => {
        const data = await mockApi.reviews.delete(id);
        return { data };
      },
      invalidatesTags: ['Review'],
    }),
    getCoupons: builder.query({
      queryFn: async () => {
        const data = await mockApi.coupons.getAll();
        return { data };
      },
      providesTags: ['Coupon'],
    }),
    validateCoupon: builder.mutation({
      queryFn: async ({ code, orderAmount }) => {
        try {
          const data = await mockApi.coupons.validate(code, orderAmount);
          return { data };
        } catch (error) {
          return { error: error.data || error };
        }
      },
    }),
    createCoupon: builder.mutation({
      queryFn: async (coupon) => {
        const data = await mockApi.coupons.create(coupon);
        return { data };
      },
      invalidatesTags: ['Coupon'],
    }),
    updateCoupon: builder.mutation({
      queryFn: async ({ id, ...coupon }) => {
        const data = await mockApi.coupons.update(id, coupon);
        return { data };
      },
      invalidatesTags: ['Coupon'],
    }),
    deleteCoupon: builder.mutation({
      queryFn: async (id) => {
        const data = await mockApi.coupons.delete(id);
        return { data };
      },
      invalidatesTags: ['Coupon'],
    }),
    getUsers: builder.query({
      queryFn: async () => {
        const data = await mockApi.users.getAll();
        return { data };
      },
      providesTags: ['User'],
    }),
    updateProfile: builder.mutation({
      queryFn: async ({ userId, ...data }) => {
        const result = await mockApi.users.updateProfile(userId, data);
        return { data: result };
      },
      invalidatesTags: ['User'],
    }),
    deleteUser: builder.mutation({
      queryFn: async (id) => {
        const data = await mockApi.users.delete(id);
        return { data };
      },
      invalidatesTags: ['User'],
    }),
    getDashboardStats: builder.query({
      queryFn: async () => {
        const data = await mockApi.dashboard.getStats();
        return { data };
      },
      providesTags: ['Dashboard'],
    }),
  }),
});

export const {
  useLoginMutation, useRegisterMutation, useForgotPasswordMutation,
  useGetProductsQuery, useGetProductQuery, useGetFeaturedProductsQuery,
  useGetNewArrivalsQuery, useGetBestSellersQuery,
  useCreateProductMutation, useUpdateProductMutation, useDeleteProductMutation,
  useGetCategoriesQuery, useCreateCategoryMutation, useUpdateCategoryMutation, useDeleteCategoryMutation,
  useGetOrdersQuery, useCreateOrderMutation, useUpdateOrderStatusMutation,
  useGetReviewsQuery, useGetAllReviewsQuery, useCreateReviewMutation, useDeleteReviewMutation,
  useGetCouponsQuery, useValidateCouponMutation,
  useCreateCouponMutation, useUpdateCouponMutation, useDeleteCouponMutation,
  useGetUsersQuery, useUpdateProfileMutation, useDeleteUserMutation,
  useGetDashboardStatsQuery,
} = apiSlice;
