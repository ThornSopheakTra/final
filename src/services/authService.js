import api from './api';

export const authService = {
  login: (credentials) => api.post('/auth/login', credentials).then((res) => res.data),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }).then((res) => res.data),
};
