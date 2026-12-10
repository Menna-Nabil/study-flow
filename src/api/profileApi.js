import axiosClient from './axiosClient';

export const profileApi = {
  getProfile: () => axiosClient.get('/profile'),
  updateProfile: (payload) => axiosClient.put('/profile', payload),
  updatePreferences: (payload) => axiosClient.patch('/profile/preferences', payload),
};
