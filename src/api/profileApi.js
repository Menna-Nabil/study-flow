import axiosClient from './axiosClient';

const USER_BASE =
  import.meta.env.VITE_USER_API_BASE_URL ||
  'https://6b1c0ffb11ecea21e8b7dabf.mockapi.io';

/**
 * Student profile endpoints (MockAPI: `/profile`).
 * Documented fields: id, name, email, major, university, theme.
 */
export const profileApi = {
  getAll: () => axiosClient.get(`${USER_BASE}/profile`),
  getProfile: (profileId = '1') =>
    axiosClient.get(`${USER_BASE}/profile/${profileId}`),
  updateProfile: (profileId = '1', payload) =>
    axiosClient.put(`${USER_BASE}/profile/${profileId}`, payload),
  /** Partial update – only the fields that are sent get changed. */
  patchProfile: (profileId = '1', payload) =>
    axiosClient.patch(`${USER_BASE}/profile/${profileId}`, payload),

  /**
   * Resolve the current user's profile: try `/profile/:id` first and fall back
   * to the first record of `/profile` when that id does not exist.
   * The record is returned as-is, keeping the id the API gave it.
   */
  getCurrentProfile: async (profileId = '1') => {
    try {
      return await profileApi.getProfile(profileId);
    } catch (error) {
      if (error?.status !== 404) throw error;

      const list = await profileApi.getAll();
      const records = Array.isArray(list) ? list : list?.data;
      if (!Array.isArray(records) || records.length === 0) {
        throw new Error('No profile found');
      }
      return records[0];
    }
  },
};
