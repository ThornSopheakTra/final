import api from './api';

export const reportService = {
  summary: () => api.get('/reports/summary').then((res) => res.data),
  list: (params) => api.get('/reports/sales', { params }).then((res) => res.data),
};
