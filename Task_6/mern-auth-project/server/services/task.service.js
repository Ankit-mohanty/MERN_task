import Task from '../models/Task.js';
import AppError from '../utils/AppError.js';
import { HTTP_STATUS, MESSAGES, ROLES } from '../constants/index.js';

export const getAllTasks = async (userId, userRole, query = {}) => {
  const filter = userRole === ROLES.ADMIN ? {} : { owner: userId };

  // Search by title
  if (query.search) {
    filter.title = { $regex: query.search, $options: 'i' };
  }

  // Filter by status
  if (query.status) {
    filter.status = query.status;
  }

  // Filter by priority
  if (query.priority) {
    filter.priority = query.priority;
  }

  const page = parseInt(query.page) || 1;
  const limit = parseInt(query.limit) || 10;
  const skip = (page - 1) * limit;

  const sortField = query.sortBy || 'createdAt';
  const sortOrder = query.order === 'asc' ? 1 : -1;

  const [tasks, total] = await Promise.all([
    Task.find(filter)
      .populate('owner', 'name email')
      .sort({ [sortField]: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean(),
    Task.countDocuments(filter),
  ]);

  return {
    tasks,
    pagination: {
      total,
      page,
      limit,
      pages: Math.ceil(total / limit),
    },
  };
};

export const getTaskById = async (taskId, userId, userRole) => {
  const task = await Task.findById(taskId).populate('owner', 'name email');
  if (!task) {
    throw new AppError(MESSAGES.TASK.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
  }

  // Only owner or admin can access
  if (userRole !== ROLES.ADMIN && task.owner._id.toString() !== userId.toString()) {
    throw new AppError(MESSAGES.AUTH.FORBIDDEN, HTTP_STATUS.FORBIDDEN);
  }

  return task;
};

export const createTask = async (taskData, userId) => {
  const task = await Task.create({ ...taskData, owner: userId });
  return task;
};

export const updateTask = async (taskId, updates, userId, userRole) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new AppError(MESSAGES.TASK.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
  }

  if (userRole !== ROLES.ADMIN && task.owner.toString() !== userId.toString()) {
    throw new AppError(MESSAGES.AUTH.FORBIDDEN, HTTP_STATUS.FORBIDDEN);
  }

  const updatedTask = await Task.findByIdAndUpdate(taskId, updates, {
    new: true,
    runValidators: true,
  }).populate('owner', 'name email');

  return updatedTask;
};

export const deleteTask = async (taskId, userId, userRole) => {
  const task = await Task.findById(taskId);
  if (!task) {
    throw new AppError(MESSAGES.TASK.NOT_FOUND, HTTP_STATUS.NOT_FOUND);
  }

  if (userRole !== ROLES.ADMIN && task.owner.toString() !== userId.toString()) {
    throw new AppError(MESSAGES.AUTH.FORBIDDEN, HTTP_STATUS.FORBIDDEN);
  }

  await task.deleteOne();
};

export const getTaskStats = async (userId, userRole) => {
  const matchStage = userRole === ROLES.ADMIN ? {} : { owner: userId };

  const stats = await Task.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: '$status',
        count: { $sum: 1 },
      },
    },
  ]);

  const result = { pending: 0, in_progress: 0, completed: 0, total: 0 };
  stats.forEach(({ _id, count }) => {
    result[_id] = count;
    result.total += count;
  });

  return result;
};
