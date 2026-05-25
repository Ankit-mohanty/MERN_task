import { Router } from 'express';
import {
  getGithubUser,
  getGithubRepos,
  searchGithubRepos,
  getWeather,
  getNews,
  getCacheStats,
  clearCache,
} from '../controllers/externalApiController.js';
import { protect, adminOnly } from '../middleware/auth.js';
import { externalApiLimiter } from '../middleware/rateLimiter.js';

const router = Router();

// All external API routes are protected + rate limited
router.use(protect, externalApiLimiter);

// GitHub routes
router.get('/github/user/:username', getGithubUser);
router.get('/github/repos/:username', getGithubRepos);
router.get('/github/search', searchGithubRepos);

// Weather routes
router.get('/weather', getWeather);

// News routes
router.get('/news', getNews);

// Cache management (admin only)
router.get('/cache/stats', getCacheStats);
router.delete('/cache', clearCache);

export default router;
