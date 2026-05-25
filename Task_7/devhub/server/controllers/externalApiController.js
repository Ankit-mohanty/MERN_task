import { asyncHandler, ApiError } from '../utils/ApiError.js';
import { ApiResponse } from '../utils/ApiResponse.js';
import externalApiService from '../services/externalApiService.js';
import cacheService from '../cache/cacheService.js';

export const getGithubUser = asyncHandler(async (req, res) => {
  const { username } = req.params;
  if (!username?.trim()) throw ApiError.badRequest('GitHub username is required');

  const { data, fromCache } = await externalApiService.getGithubUser(username);

  res.set('X-Cache', fromCache ? 'HIT' : 'MISS');
  ApiResponse.success(res, { profile: data, fromCache });
});

export const getGithubRepos = asyncHandler(async (req, res) => {
  const { username } = req.params;
  const { page, per_page, sort } = req.query;

  const { data, fromCache } = await externalApiService.getGithubRepos(username, {
    page,
    per_page,
    sort,
  });

  res.set('X-Cache', fromCache ? 'HIT' : 'MISS');
  ApiResponse.success(res, { repos: data, fromCache });
});

export const searchGithubRepos = asyncHandler(async (req, res) => {
  const { q, page, per_page, sort } = req.query;
  if (!q?.trim()) throw ApiError.badRequest('Search query is required');

  const { data, fromCache } = await externalApiService.searchGithubRepos(q, {
    page,
    per_page,
    sort,
  });

  res.set('X-Cache', fromCache ? 'HIT' : 'MISS');
  ApiResponse.success(res, { ...data, fromCache });
});

export const getWeather = asyncHandler(async (req, res) => {
  const { city } = req.query;
  if (!city?.trim()) throw ApiError.badRequest('City is required');

  const { data, fromCache } = await externalApiService.getWeather(city);

  res.set('X-Cache', fromCache ? 'HIT' : 'MISS');
  ApiResponse.success(res, { weather: data, fromCache });
});

export const getNews = asyncHandler(async (req, res) => {
  const { category, page, pageSize, q } = req.query;

  const { data, fromCache } = await externalApiService.getNews({
    category,
    page,
    pageSize,
    q,
  });

  res.set('X-Cache', fromCache ? 'HIT' : 'MISS');
  ApiResponse.success(res, { ...data, fromCache });
});

export const getCacheStats = asyncHandler(async (req, res) => {
  const stats = cacheService.getStats();
  ApiResponse.success(res, { cacheStats: stats });
});

export const clearCache = asyncHandler(async (req, res) => {
  cacheService.flush();
  ApiResponse.success(res, null, 'Cache cleared successfully');
});
