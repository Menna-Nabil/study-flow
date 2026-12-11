import axios from 'axios';

const axiosClient = axios.create({
  baseURL:
    import.meta.env.VITE_API_BASE_URL ||
    'https://6b1b516c11ecea21e8b6f146.mockapi.io',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

axiosClient.interceptors.request.use(
  (config) => {
    // TODO: Attach auth token when authentication is implemented
    return config;
  },
  (error) => Promise.reject(error)
);

axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error?.response?.data?.message || error?.message || 'Unexpected network error';
    return Promise.reject(new Error(message));
  }
);

export default axiosClient;
