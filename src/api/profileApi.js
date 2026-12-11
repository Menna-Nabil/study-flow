import axiosClient from './axiosClient';

const USER_BASE =
  import.meta.env.VITE_USER_API_BASE_URL ||
  'https://6b1c0ffb11ecea21e8b7dabf.mockapi.io';

export const profileApi = {
  getAll: () => axiosClient.get(`${USER_BASE}/profile`),
  getProfile: (profileId = '1') =>
    axiosClient.get(`${USER_BASE}/profile/${profileId}`),
  updateProfile: (profileId = '1', payload) =>
    axiosClient.put(`${USER_BASE}/profile/${profileId}`, payload),
};
