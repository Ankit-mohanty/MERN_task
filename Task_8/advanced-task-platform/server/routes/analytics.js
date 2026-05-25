import { Router } from 'express';
import {
  getDashboardStats,
  getActivityLogs,
  getCacheStats,
  clearCache,
} from '../controllers/analyticsController.js';
import { authenticate, authorizeRoles } from '../middleware/auth.js';

const router = Router();
router.use(authenticate);

router.get('/dashboard', getDashboardStats);
router.get('/logs', getActivityLogs);
router.get('/cache', getCacheStats);
router.post('/cache/clear', authorizeRoles('admin'), clearCache);

export default router;
