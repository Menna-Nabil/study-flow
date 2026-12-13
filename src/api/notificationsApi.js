import axiosClient from './axiosClient';

const USER_BASE =
  import.meta.env.VITE_USER_API_BASE_URL ||
  'https://6b1c0ffb11ecea21e8b7dabf.mockapi.io';

export const notificationsApi = {
  getAll: () => axiosClient.get(`${USER_BASE}/notifications`),
  markAsRead: (notificationId) =>
    axiosClient.put(`${USER_BASE}/notifications/${notificationId}`, {
      isRead: true,
      read: true,
    }),
  create: (payload) => axiosClient.post(`${USER_BASE}/notifications`, payload),
};
