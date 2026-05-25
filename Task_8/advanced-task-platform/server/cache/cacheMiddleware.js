import cacheService from './cacheService.js';
import logger from '../config/logger.js';
import { CACHE_TTL } from '../constants/index.js';

/**
 * Cache middleware factory - caches API responses in Redis
 * @param {string} keyPrefix - Cache key prefix
 * @param {number} ttl - Time to live in seconds
 * @param {Function} keyBuilder - Optional custom key builder
 */
export const cacheMiddleware = (keyPrefix, ttl = CACHE_TTL.MEDIUM, keyBuilder = null) => {
  return async (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const cacheKey = keyBuilder
      ? keyBuilder(req)
      : `${keyPrefix}:${req.userId || 'anon'}:${JSON.stringify(req.query)}`;

    try {
      const cached = await cacheService.get(cacheKey);
      if (cached) {
        res.setHeader('X-Cache', 'HIT');
        res.setHeader('X-Cache-Key', cacheKey);
        return res.json({ success: true, ...cached, fromCache: true });
      }

      // Override res.json to cache the response
      const originalJson = res.json.bind(res);
      res.json = async (data) => {
        res.setHeader('X-Cache', 'MISS');
        if (res.statusCode === 200 && data?.success) {
          const { success, ...cacheData } = data;
          await cacheService.set(cacheKey, cacheData, ttl);
        }
        return originalJson(data);
      };

      next();
    } catch (error) {
      logger.error('Cache middleware error:', error);
      next();
    }
  };
};
