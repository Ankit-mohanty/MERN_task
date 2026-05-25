import taskService from '../services/taskService.js';
import asyncHandler from '../utils/asyncHandler.js';
import { sendSuccess, sendCreated, sendSuccess as sendOk } from '../utils/apiResponse.js';
import mongoose from 'mongoose';

export const getTasks = asyncHandler(async (req, res) => {
  const { tasks, pagination } = await taskService.getTasks(
    new mongoose.Types.ObjectId(req.userId),
    req.query
  );
  return res.json({ success: true, message: 'Tasks retrieved', data: tasks, pagination });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await taskService.getTaskById(req.params.id, new mongoose.Types.ObjectId(req.userId));
  return sendSuccess(res, { task }, 'Task retrieved');
});

export const createTask = asyncHandler(async (req, res) => {
  const task = await taskService.createTask(req.body, new mongoose.Types.ObjectId(req.userId));
  return sendCreated(res, { task }, 'Task created successfully');
});

export const updateTask = asyncHandler(async (req, res) => {
  const task = await taskService.updateTask(
    req.params.id,
    req.body,
    new mongoose.Types.ObjectId(req.userId)
  );
  return sendSuccess(res, { task }, 'Task updated successfully');
});

export const deleteTask = asyncHandler(async (req, res) => {
  await taskService.deleteTask(req.params.id, new mongoose.Types.ObjectId(req.userId));
  return sendSuccess(res, {}, 'Task deleted successfully');
});

export const getDashboardStats = asyncHandler(async (req, res) => {
  const stats = await taskService.getDashboardStats(new mongoose.Types.ObjectId(req.userId));
  return sendSuccess(res, { stats }, 'Dashboard stats retrieved');
});
