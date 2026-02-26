import axios from 'axios';
import { API_BASE_URL } from '@/lib/constants';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth interceptor — will be wired up when Clerk is configured
apiClient.interceptors.request.use((config) => {
  // TODO: inject auth token from secure storage
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // TODO: handle token refresh
    }
    return Promise.reject(error);
  },
);
