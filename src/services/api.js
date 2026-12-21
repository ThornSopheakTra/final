import axios from 'axios';
import { STORAGE_KEYS } from '../utils/constants';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE_KEYS.TOKEN);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      window.dispatchEvent(new Event('auth:expired'));
    }
    error.userMessage = error.response?.data?.message || error.message || 'The request failed.';
    return Promise.reject(error);
  }
);

// list() expects the API to answer with { data: [...], total: number }.
export const createResource = (path) => ({
  list: (params) => api.get(path, { params }).then((res) => res.data),
  get: (id) => api.get(`${path}/${id}`).then((res) => res.data),
  create: (payload) => api.post(path, payload).then((res) => res.data),
  update: (id, payload) => api.put(`${path}/${id}`, payload).then((res) => res.data),
  remove: (id) => api.delete(`${path}/${id}`).then((res) => res.data),
});

export default api;
