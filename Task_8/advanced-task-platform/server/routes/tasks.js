import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  getDashboardStats,
} from '../controllers/taskController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { createTaskSchema, updateTaskSchema, paginationSchema } from '../validations/schemas.js';
import { activityLogger } from '../middleware/requestLogger.js';

const router = Router();

router.use(authenticate);
router.use(activityLogger('task'));

router.get('/stats', getDashboardStats);
router.get('/', validate(paginationSchema, 'query'), getTasks);
router.get('/:id', getTaskById);
router.post('/', validate(createTaskSchema), createTask);
router.put('/:id', validate(updateTaskSchema), updateTask);
router.delete('/:id', deleteTask);

export default router;
