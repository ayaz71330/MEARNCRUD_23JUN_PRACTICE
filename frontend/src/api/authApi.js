// Auth API - connects to real backend when implemented
// Currently frontend uses mockApi via RTK Query fakeBaseQuery
import axios from './axios';

export const authApi = {
  login: (credentials) => axios.post('/auth/login', credentials),
  register: (userData) => axios.post('/auth/register', userData),
  forgotPassword: (email) => axios.post('/auth/forgot-password', email),
  resetPassword: (token, password) => axios.post(`/auth/reset-password/${token}`, { password }),
  changePassword: (data) => axios.put('/auth/change-password', data),
  getMe: () => axios.get('/auth/me'),
};

export default authApi;
