const delay = (ms = 400) => new Promise((resolve) => setTimeout(resolve, ms));

import productsData from '../mocks/products.json';
import categoriesData from '../mocks/categories.json';
import usersData from '../mocks/users.json';
import ordersData from '../mocks/orders.json';
import reviewsData from '../mocks/reviews.json';
import couponsData from '../mocks/coupons.json';
import { filterProducts, paginate, generateId } from '../utils';

let products = [...productsData];
let categories = [...categoriesData];
let users = [...usersData];
let orders = [...ordersData];
let reviews = [...reviewsData];
let coupons = [...couponsData];

export const mockApi = {
  auth: {
    login: async ({ email, password }) => {
      await delay();
      const user = users.find((u) => u.email === email && u.password === password);
      if (!user) throw { status: 401, data: { success: false, message: 'Invalid email or password' } };
      const { password: _, ...safeUser } = user;
      return { success: true, token: `mock_jwt_${user._id}`, user: safeUser };
    },
    register: async (data) => {
      await delay();
      if (users.find((u) => u.email === data.email)) {
        throw { status: 400, data: { success: false, message: 'Email already exists' } };
      }
      const newUser = { _id: generateId(), ...data, role: 'user', avatar: `https://i.pravatar.cc/150?u=${generateId()}`, addresses: [], createdAt: new Date().toISOString() };
      users.push(newUser);
      const { password: _, ...safeUser } = newUser;
      return { success: true, token: `mock_jwt_${newUser._id}`, user: safeUser };
    },
    forgotPassword: async ({ email }) => {
      await delay();
      const user = users.find((u) => u.email === email);
      if (!user) throw { status: 404, data: { success: false, message: 'User not found' } };
      return { success: true, message: 'Password reset link sent to your email' };
    },
    resetPassword: async () => {
      await delay();
      return { success: true, message: 'Password reset successfully' };
    },
    changePassword: async () => {
      await delay();
      return { success: true, message: 'Password changed successfully' };
    },
  },

  products: {
    getAll: async (params = {}) => {
      await delay();
      const filtered = filterProducts(products, params);
      const page = parseInt(params.page) || 1;
      const limit = parseInt(params.limit) || 8;
      const result = paginate(filtered, page, limit);
      return { success: true, ...result };
    },
    getById: async (id) => {
      await delay();
      const product = products.find((p) => p._id === id || p.slug === id);
      if (!product) throw { status: 404, data: { success: false, message: 'Product not found' } };
      return { success: true, data: product };
    },
    getFeatured: async () => {
      await delay(200);
      return { success: true, data: products.filter((p) => p.featured) };
    },
    getNewArrivals: async () => {
      await delay(200);
      return { success: true, data: products.filter((p) => p.newArrival) };
    },
    getBestSellers: async () => {
      await delay(200);
      return { success: true, data: products.filter((p) => p.bestSeller) };
    },
    create: async (data) => {
      await delay();
      const newProduct = { _id: generateId(), ...data, rating: 0, reviewCount: 0, createdAt: new Date().toISOString() };
      products.push(newProduct);
      return { success: true, data: newProduct };
    },
    update: async (id, data) => {
      await delay();
      const idx = products.findIndex((p) => p._id === id);
      if (idx === -1) throw { status: 404, data: { success: false, message: 'Product not found' } };
      products[idx] = { ...products[idx], ...data };
      return { success: true, data: products[idx] };
    },
    delete: async (id) => {
      await delay();
      products = products.filter((p) => p._id !== id);
      return { success: true, message: 'Product deleted' };
    },
  },

  categories: {
    getAll: async () => {
      await delay(200);
      return { success: true, data: categories };
    },
    create: async (data) => {
      await delay();
      const cat = { _id: generateId(), ...data, productCount: 0 };
      categories.push(cat);
      return { success: true, data: cat };
    },
    update: async (id, data) => {
      await delay();
      const idx = categories.findIndex((c) => c._id === id);
      if (idx === -1) throw { status: 404, data: { success: false, message: 'Category not found' } };
      categories[idx] = { ...categories[idx], ...data };
      return { success: true, data: categories[idx] };
    },
    delete: async (id) => {
      await delay();
      categories = categories.filter((c) => c._id !== id);
      return { success: true, message: 'Category deleted' };
    },
  },

  orders: {
    getAll: async (userId) => {
      await delay();
      const data = userId ? orders.filter((o) => o.userId === userId) : orders;
      return { success: true, data };
    },
    getById: async (id) => {
      await delay();
      const order = orders.find((o) => o._id === id);
      if (!order) throw { status: 404, data: { success: false, message: 'Order not found' } };
      return { success: true, data: order };
    },
    create: async (data) => {
      await delay();
      const newOrder = { _id: generateId(), orderNumber: `ORD-2024-${String(orders.length + 1).padStart(3, '0')}`, ...data, status: 'pending', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() };
      orders.unshift(newOrder);
      return { success: true, data: newOrder };
    },
    updateStatus: async (id, status) => {
      await delay();
      const order = orders.find((o) => o._id === id);
      if (!order) throw { status: 404, data: { success: false, message: 'Order not found' } };
      order.status = status;
      order.updatedAt = new Date().toISOString();
      return { success: true, data: order };
    },
  },

  reviews: {
    getByProduct: async (productId) => {
      await delay(200);
      return { success: true, data: reviews.filter((r) => r.productId === productId) };
    },
    getAll: async () => {
      await delay();
      return { success: true, data: reviews };
    },
    create: async (data) => {
      await delay();
      const review = { _id: generateId(), ...data, createdAt: new Date().toISOString() };
      reviews.unshift(review);
      return { success: true, data: review };
    },
    delete: async (id) => {
      await delay();
      reviews = reviews.filter((r) => r._id !== id);
      return { success: true, message: 'Review deleted' };
    },
  },

  coupons: {
    getAll: async () => {
      await delay();
      return { success: true, data: coupons };
    },
    validate: async (code, orderAmount) => {
      await delay();
      const coupon = coupons.find((c) => c.code === code && c.isActive);
      if (!coupon) throw { status: 404, data: { success: false, message: 'Invalid coupon code' } };
      if (new Date(coupon.expiresAt) < new Date()) throw { status: 400, data: { success: false, message: 'Coupon has expired' } };
      if (orderAmount < coupon.minOrderAmount) throw { status: 400, data: { success: false, message: `Minimum order amount is $${coupon.minOrderAmount}` } };
      return { success: true, data: coupon };
    },
    create: async (data) => {
      await delay();
      const coupon = { _id: generateId(), usedCount: 0, ...data };
      coupons.push(coupon);
      return { success: true, data: coupon };
    },
    update: async (id, data) => {
      await delay();
      const idx = coupons.findIndex((c) => c._id === id);
      if (idx === -1) throw { status: 404, data: { success: false, message: 'Coupon not found' } };
      coupons[idx] = { ...coupons[idx], ...data };
      return { success: true, data: coupons[idx] };
    },
    delete: async (id) => {
      await delay();
      coupons = coupons.filter((c) => c._id !== id);
      return { success: true, message: 'Coupon deleted' };
    },
  },

  users: {
    getAll: async () => {
      await delay();
      return { success: true, data: users.map(({ password, ...u }) => u) };
    },
    getProfile: async (userId) => {
      await delay();
      const user = users.find((u) => u._id === userId);
      if (!user) throw { status: 404, data: { success: false, message: 'User not found' } };
      const { password, ...safeUser } = user;
      return { success: true, data: safeUser };
    },
    updateProfile: async (userId, data) => {
      await delay();
      const idx = users.findIndex((u) => u._id === userId);
      if (idx === -1) throw { status: 404, data: { success: false, message: 'User not found' } };
      users[idx] = { ...users[idx], ...data };
      const { password, ...safeUser } = users[idx];
      return { success: true, data: safeUser };
    },
    delete: async (id) => {
      await delay();
      users = users.filter((u) => u._id !== id);
      return { success: true, message: 'User deleted' };
    },
  },

  dashboard: {
    getStats: async () => {
      await delay();
      return {
        success: true,
        data: {
          revenue: 45280,
          orders: orders.length,
          users: users.length,
          products: products.length,
          revenueChart: [
            { month: 'Jan', revenue: 4200 }, { month: 'Feb', revenue: 5100 },
            { month: 'Mar', revenue: 4800 }, { month: 'Apr', revenue: 6200 },
            { month: 'May', revenue: 7100 }, { month: 'Jun', revenue: 8800 },
          ],
          salesChart: [
            { month: 'Jan', sales: 45 }, { month: 'Feb', sales: 52 },
            { month: 'Mar', sales: 48 }, { month: 'Apr', sales: 61 },
            { month: 'May', sales: 73 }, { month: 'Jun', sales: 89 },
          ],
          ordersChart: [
            { month: 'Jan', orders: 38 }, { month: 'Feb', orders: 45 },
            { month: 'Mar', orders: 42 }, { month: 'Apr', orders: 55 },
            { month: 'May', orders: 62 }, { month: 'Jun', orders: 78 },
          ],
        },
      };
    },
  },
};
