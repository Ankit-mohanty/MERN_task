// client/src/services/taskService.js
import api from './api.js';

export const taskService = {
  /** GET /api/tasks — supports ?status, ?priority, ?search, ?sort */
  getAll: async (params = {}) => {
    const { data } = await api.get('/tasks', { params });
    return data.data; // array of tasks
  },

  /** GET /api/tasks/stats */
  getStats: async () => {
    const { data } = await api.get('/tasks/stats');
    return data.data;
  },

  /** GET /api/tasks/:id */
  getById: async (id) => {
    const { data } = await api.get(`/tasks/${id}`);
    return data.data;
  },

  /** POST /api/tasks */
  create: async (payload) => {
    const { data } = await api.post('/tasks', payload);
    return data.data;
  },

  /** PUT /api/tasks/:id */
  update: async (id, payload) => {
    const { data } = await api.put(`/tasks/${id}`, payload);
    return data.data;
  },

  /** DELETE /api/tasks/:id */
  remove: async (id) => {
    await api.delete(`/tasks/${id}`);
  },
};
