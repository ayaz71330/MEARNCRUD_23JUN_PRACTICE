import axios from './axios';

export const orderApi = {
  getAll: (params) => axios.get('/orders', { params }),
  getById: (id) => axios.get(`/orders/${id}`),
  create: (data) => axios.post('/orders', data),
  updateStatus: (id, status) => axios.patch(`/orders/${id}/status`, { status }),
};

export default orderApi;
