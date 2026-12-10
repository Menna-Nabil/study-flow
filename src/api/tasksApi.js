import axiosClient from './axiosClient';

export const tasksApi = {
  getAll: (params) => axiosClient.get('/tasks', { params }),
  getById: (taskId) => axiosClient.get(`/tasks/${taskId}`),
  create: (payload) => axiosClient.post('/tasks', payload),
  update: (taskId, payload) => axiosClient.put(`/tasks/${taskId}`, payload),
  remove: (taskId) => axiosClient.delete(`/tasks/${taskId}`),
};
