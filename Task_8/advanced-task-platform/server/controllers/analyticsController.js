import analyticsService from '../services/analyticsService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import cacheService from '../cache/cacheService.js';

export const getDashboardStats = asyncHandler(async (req, res) => {
  const data = await analyticsService.getDashboardStats();
  return sendSuccess(res, data, 'Dashboard analytics retrieved');
});

export const getActivityLogs = asyncHandler(async (req, res) => {
  const data = await analyticsService.getActivityLogs(req.query);
  return sendSuccess(res, data, 'Activity logs retrieved');
});

export const getCacheStats = asyncHandler(async (req, res) => {
  const stats = await cacheService.getStats();
  return sendSuccess(res, { cacheStats: stats }, 'Cache stats retrieved');
});

export const clearCache = asyncHandler(async (req, res) => {
  await cacheService.flush();
  return sendSuccess(res, {}, 'Cache cleared successfully');
});
