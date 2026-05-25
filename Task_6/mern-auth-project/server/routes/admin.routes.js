import { Router } from 'express';
import { protect, restrictTo } from '../middleware/auth.middleware.js';
import { getAllUsers, updateUserRole, toggleUserActive } from '../controllers/admin.controller.js';
import { ROLES } from '../constants/index.js';

const router = Router();

// All admin routes: must be authenticated AND have admin role
router.use(protect, restrictTo(ROLES.ADMIN));

router.get('/users', getAllUsers);
router.patch('/users/:id/role', updateUserRole);
router.patch('/users/:id/toggle-active', toggleUserActive);

export default router;
