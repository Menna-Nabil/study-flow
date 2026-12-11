import axiosClient from './axiosClient';

export const tasksApi = {
  getAll: (params) => axiosClient.get('/Tasks', { params }),
  getById: (taskId) => axiosClient.get(`/Tasks/${taskId}`),
  create: (payload) => axiosClient.post('/Tasks', payload),
  update: (taskId, payload) => axiosClient.put(`/Tasks/${taskId}`, payload),
  remove: (taskId) => axiosClient.delete(`/Tasks/${taskId}`),
};
