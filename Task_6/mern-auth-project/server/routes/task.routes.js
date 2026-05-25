import { Router } from 'express';
import * as taskController from '../controllers/task.controller.js';
import { protect, restrictTo } from '../middleware/auth.middleware.js';
import validate from '../middleware/validate.middleware.js';
import { createTaskSchema, updateTaskSchema } from '../validations/task.validation.js';
import { ROLES } from '../constants/index.js';

const router = Router();

// All task routes require authentication
router.use(protect);

router.get('/stats', taskController.getTaskStats);
router.get('/', taskController.getTasks);
router.post('/', validate(createTaskSchema), taskController.createTask);
router.get('/:id', taskController.getTask);
router.put('/:id', validate(updateTaskSchema), taskController.updateTask);
router.delete('/:id', taskController.deleteTask);

// Admin only: example route
router.get('/admin/all', restrictTo(ROLES.ADMIN), taskController.getTasks);

export default router;
