import * as taskService from '../services/task.service.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess } from '../utils/apiResponse.js';
import { HTTP_STATUS, MESSAGES } from '../constants/index.js';

export const getTasks = asyncHandler(async (req, res) => {
  const result = await taskService.getAllTasks(req.user._id, req.user.role, req.query);
  sendSuccess(res, HTTP_STATUS.OK, MESSAGES.TASK.FETCHED, result);
});

export const getTaskStats = asyncHandler(async (req, res) => {
  const stats = await taskService.getTaskStats(req.user._id, req.user.role);
  sendSuccess(res, HTTP_STATUS.OK, 'Task stats fetched', { stats });
});

export const getTask = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, req.user._id, req.user.role);
  sendSuccess(res, HTTP_STATUS.OK, 'Task fetched', { task });
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body, req.user._id);
  sendSuccess(res, HTTP_STATUS.CREATED, MESSAGES.TASK.CREATED, { task });
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(req.params.id, req.body, req.user._id, req.user.role);
  sendSuccess(res, HTTP_STATUS.OK, MESSAGES.TASK.UPDATED, { task });
});

export const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id, req.user._id, req.user.role);
  sendSuccess(res, HTTP_STATUS.OK, MESSAGES.TASK.DELETED);
});
