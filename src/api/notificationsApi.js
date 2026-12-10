import axiosClient from './axiosClient';

export const notificationsApi = {
  getAll: () => axiosClient.get('/notifications'),
  markAsRead: (notificationId) =>
    axiosClient.patch(`/notifications/${notificationId}/read`),
  markAllAsRead: () => axiosClient.patch('/notifications/read-all'),
};
