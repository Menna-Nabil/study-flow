import axiosClient from './axiosClient';

export const coursesApi = {
  getAll: (params) => axiosClient.get('/courses', { params }),
  getById: (courseId) => axiosClient.get(`/courses/${courseId}`),
  create: (payload) => axiosClient.post('/courses', payload),
  update: (courseId, payload) => axiosClient.put(`/courses/${courseId}`, payload),
  remove: (courseId) => axiosClient.delete(`/courses/${courseId}`),
};
