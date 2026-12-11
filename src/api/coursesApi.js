import axiosClient from './axiosClient';

export const coursesApi = {
  getAll: (params) => axiosClient.get('/Courses', { params }),
  getById: (courseId) => axiosClient.get(`/Courses/${courseId}`),
  create: (payload) => axiosClient.post('/Courses', payload),
  update: (courseId, payload) => axiosClient.put(`/Courses/${courseId}`, payload),
  remove: (courseId) => axiosClient.delete(`/Courses/${courseId}`),
};
