import api from './axios.js';

export const externalApi = {
  // GitHub
  getGithubUser: (username) => api.get(`/external/github/user/${username}`),
  getGithubRepos: (username, params) => api.get(`/external/github/repos/${username}`, { params }),
  searchGithubRepos: (params) => api.get('/external/github/search', { params }),

  // Weather
  getWeather: (city) => api.get('/external/weather', { params: { city } }),

  // News
  getNews: (params) => api.get('/external/news', { params }),

  // Cache
  getCacheStats: () => api.get('/external/cache/stats'),
  clearCache: () => api.delete('/external/cache'),
};

export default externalApi;
