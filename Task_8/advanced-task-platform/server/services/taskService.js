import Task from '../models/Task.js';
import { AppError } from '../middleware/errorHandler.js';
import { HTTP_STATUS, CACHE_KEYS, CACHE_TTL } from '../constants/index.js';
import cacheService from '../cache/cacheService.js';
import { getPaginationParams, buildPaginationMeta } from '../utils/pagination.js';
import logger from '../config/logger.js';

class TaskService {
  buildTaskQuery(userId, filters) {
    const query = { createdBy: userId };

    if (filters.status && filters.status !== 'all') {
      query.status = filters.status;
    }
    if (filters.priority && filters.priority !== 'all') {
      query.priority = filters.priority;
    }
    if (filters.search) {
      query.$text = { $search: filters.search };
    }

    return query;
  }

  async getTasks(userId, queryParams) {
    const { page, limit, skip } = getPaginationParams(queryParams);
    const { sortBy = 'createdAt', sortOrder = 'desc', search, status, priority } = queryParams;

    const query = this.buildTaskQuery(userId, { search, status, priority });
    const sortObj = { [sortBy]: sortOrder === 'asc' ? 1 : -1 };

    const [tasks, total] = await Promise.all([
      Task.find(query)
        .sort(sortObj)
        .skip(skip)
        .limit(limit)
        .populate('createdBy', 'name email')
        .lean(),
      Task.countDocuments(query),
    ]);

    const pagination = buildPaginationMeta(total, page, limit);
    return { tasks, pagination };
  }

  async getTaskById(taskId, userId) {
    const cacheKey = CACHE_KEYS.TASK_DETAIL(taskId);

    return cacheService.getOrSet(
      cacheKey,
      async () => {
        const task = await Task.findOne({ _id: taskId, createdBy: userId })
          .populate('createdBy', 'name email')
          .lean();

        if (!task) throw new AppError('Task not found', HTTP_STATUS.NOT_FOUND);
        return task;
      },
      CACHE_TTL.SHORT
    );
  }

  async createTask(data, userId) {
    const task = await Task.create({ ...data, createdBy: userId });
    await this.invalidateTaskCaches(userId);
    logger.info(`Task created: ${task._id} by user ${userId}`);
    return task;
  }

  async updateTask(taskId, data, userId) {
    const task = await Task.findOneAndUpdate(
      { _id: taskId, createdBy: userId },
      { $set: data },
      { new: true, runValidators: true }
    ).populate('createdBy', 'name email');

    if (!task) throw new AppError('Task not found', HTTP_STATUS.NOT_FOUND);

    // Invalidate specific task and list caches
    await Promise.all([
      cacheService.del(CACHE_KEYS.TASK_DETAIL(taskId)),
      this.invalidateTaskCaches(userId),
    ]);

    logger.info(`Task updated: ${taskId} by user ${userId}`);
    return task;
  }

  async deleteTask(taskId, userId) {
    const task = await Task.findOneAndDelete({ _id: taskId, createdBy: userId });
    if (!task) throw new AppError('Task not found', HTTP_STATUS.NOT_FOUND);

    await Promise.all([
      cacheService.del(CACHE_KEYS.TASK_DETAIL(taskId)),
      this.invalidateTaskCaches(userId),
    ]);

    logger.info(`Task deleted: ${taskId} by user ${userId}`);
    return task;
  }

  async invalidateTaskCaches(userId) {
    await Promise.all([
      cacheService.delPattern(`tasks:list:${userId}:*`),
      cacheService.del(CACHE_KEYS.DASHBOARD_STATS),
    ]);
  }

  async getDashboardStats(userId) {
    const cacheKey = `${CACHE_KEYS.DASHBOARD_STATS}:${userId}`;

    return cacheService.getOrSet(
      cacheKey,
      async () => {
        const [statusStats, priorityStats, recentTasks, overdueCount] = await Promise.all([
          Task.aggregate([
            { $match: { createdBy: userId } },
            { $group: { _id: '$status', count: { $sum: 1 } } },
          ]),
          Task.aggregate([
            { $match: { createdBy: userId } },
            { $group: { _id: '$priority', count: { $sum: 1 } } },
          ]),
          Task.find({ createdBy: userId })
            .sort({ createdAt: -1 })
            .limit(5)
            .select('title status priority createdAt dueDate')
            .lean(),
          Task.countDocuments({
            createdBy: userId,
            dueDate: { $lt: new Date() },
            status: { $nin: ['completed', 'cancelled'] },
          }),
        ]);

        const statusMap = statusStats.reduce((acc, s) => {
          acc[s._id] = s.count;
          return acc;
        }, {});

        const priorityMap = priorityStats.reduce((acc, p) => {
          acc[p._id] = p.count;
          return acc;
        }, {});

        const total = Object.values(statusMap).reduce((a, b) => a + b, 0);

        return {
          totalTasks: total,
          statusBreakdown: statusMap,
          priorityBreakdown: priorityMap,
          recentTasks,
          overdueCount,
          completionRate: total > 0 ? ((statusMap.completed || 0) / total * 100).toFixed(1) : 0,
        };
      },
      CACHE_TTL.SHORT
    );
  }
}

export default new TaskService();
