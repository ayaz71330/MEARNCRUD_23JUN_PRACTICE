import axios from './axios';

export const userApi = {
  getAll: () => axios.get('/users'),
  getProfile: (id) => axios.get(`/users/${id}`),
  updateProfile: (id, data) => axios.put(`/users/${id}`, data),
  delete: (id) => axios.delete(`/users/${id}`),
};

export default userApi;
