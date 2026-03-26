import axios from 'axios';
import { API_BASE_URL, TOKEN_KEY } from '../utils/constants';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    if (response?.data && typeof response.data === 'object' && response.data.status === 'success' && 'data' in response.data) {
      return { ...response, data: response.data.data };
    }
    return response;
  },
  (error) => {
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.error ||
      error?.message ||
      'Unexpected API error';

    if (typeof window !== 'undefined') {
      console.error('API request failed', {
        url: error?.config?.url,
        method: error?.config?.method,
        status: error?.response?.status,
        message,
      });
    }

    return Promise.reject(error);
  }
);

export default apiClient;
