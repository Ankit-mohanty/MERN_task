import api from './axios.js';

export const itemsApi = {
  getItems: (params) => api.get('/items', { params }),
  getItem: (id) => api.get(`/items/${id}`),
  createItem: (data) => api.post('/items', data),
  updateItem: (id, data) => api.put(`/items/${id}`, data),
  deleteItem: (id) => api.delete(`/items/${id}`),

  // Saved external data
  getSavedData: (source) => api.get('/items/saved/external', { params: { source } }),
  saveExternalData: (data) => api.post('/items/saved/external', data),
  deleteSavedData: (id) => api.delete(`/items/saved/external/${id}`),
};

export default itemsApi;
