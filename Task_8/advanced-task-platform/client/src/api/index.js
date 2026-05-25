import api from './client.js';

// ─── Auth ──────────────────────────────────────────────────────────────────────
export const authApi = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// ─── Tasks ────────────────────────────────────────────────────────────────────
export const tasksApi = {
  getAll: (params) => api.get('/tasks', { params }),
  getById: (id) => api.get(`/tasks/${id}`),
  getStats: () => api.get('/tasks/stats'),
  create: (data) => api.post('/tasks', data),
  update: (id, data) => api.put(`/tasks/${id}`, data),
  delete: (id) => api.delete(`/tasks/${id}`),
};

// ─── Analytics ───────────────────────────────────────────────────────────────
export const analyticsApi = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getLogs: (params) => api.get('/analytics/logs', { params }),
  getCacheStats: () => api.get('/analytics/cache'),
  clearCache: () => api.post('/analytics/cache/clear'),
};

// ─── Jobs ─────────────────────────────────────────────────────────────────────
export const jobsApi = {
  sendEmail: (data) => api.post('/jobs/email', data),
  getStatus: (id) => api.get(`/jobs/status/${id}`),
  getQueueStats: () => api.get('/jobs/queues'),
  getRecent: (limit = 20) => api.get('/jobs/recent', { params: { limit } }),
  retry: (id) => api.post(`/jobs/retry/${id}`),
};
