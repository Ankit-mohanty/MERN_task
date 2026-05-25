// server/routes/taskRoutes.js
import { Router } from 'express';
import {
  getTasks,
  getTaskStats,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import validateRequest from '../middleware/validateRequest.js';
import { createTaskSchema, updateTaskSchema } from '../validations/taskValidation.js';

const router = Router();

// Stats must come BEFORE /:id to avoid being treated as an ID
router.get('/stats', getTaskStats);

router.route('/')
  .get(getTasks)
  .post(validateRequest(createTaskSchema), createTask);

router.route('/:id')
  .get(getTask)
  .put(validateRequest(updateTaskSchema), updateTask)
  .delete(deleteTask);

export default router;
