// server/controllers/taskController.js
import * as taskService from '../services/taskService.js';
import { sendSuccess, sendError } from '../utils/apiResponse.js';

// GET /api/tasks
export const getTasks = async (req, res, next) => {
  try {
    const { status, priority, search, sort } = req.query;
    const tasks = await taskService.getAllTasks({ status, priority, search, sort });
    sendSuccess(res, 200, 'Tasks fetched successfully', tasks);
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/stats
export const getTaskStats = async (req, res, next) => {
  try {
    const stats = await taskService.getStats();
    sendSuccess(res, 200, 'Stats fetched', stats);
  } catch (err) {
    next(err);
  }
};

// GET /api/tasks/:id
export const getTask = async (req, res, next) => {
  try {
    const task = await taskService.getTaskById(req.params.id);
    if (!task) return sendError(res, 404, 'Task not found');
    sendSuccess(res, 200, 'Task fetched', task);
  } catch (err) {
    next(err);
  }
};

// POST /api/tasks
export const createTask = async (req, res, next) => {
  try {
    const task = await taskService.createTask(req.body);
    sendSuccess(res, 201, 'Task created', task);
  } catch (err) {
    next(err);
  }
};

// PUT /api/tasks/:id
export const updateTask = async (req, res, next) => {
  try {
    const task = await taskService.updateTask(req.params.id, req.body);
    if (!task) return sendError(res, 404, 'Task not found');
    sendSuccess(res, 200, 'Task updated', task);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/tasks/:id
export const deleteTask = async (req, res, next) => {
  try {
    const task = await taskService.deleteTask(req.params.id);
    if (!task) return sendError(res, 404, 'Task not found');
    sendSuccess(res, 200, 'Task deleted');
  } catch (err) {
    next(err);
  }
};
