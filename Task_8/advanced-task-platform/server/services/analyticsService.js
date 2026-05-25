import Task from '../models/Task.js';
import User from '../models/User.js';
import ActivityLog from '../models/ActivityLog.js';
import Job from '../models/Job.js';
import cacheService from '../cache/cacheService.js';
import { CACHE_TTL } from '../constants/index.js';
import mongoose from 'mongoose';

class AnalyticsService {
  async getDashboardStats() {
    return cacheService.getOrSet(
      'analytics:dashboard',
      async () => {
        const [totalUsers, totalTasks, completedTasks, totalJobs, recentActivity, taskTrend] =
          await Promise.all([
            User.countDocuments({ isActive: true }),
            Task.countDocuments(),
            Task.countDocuments({ status: 'completed' }),
            Job.countDocuments(),
            ActivityLog.find()
              .sort({ createdAt: -1 })
              .limit(10)
              .populate('userId', 'name email')
              .lean(),
            Task.aggregate([
              {
                $group: {
                  _id: {
                    year: { $year: '$createdAt' },
                    month: { $month: '$createdAt' },
                    day: { $dayOfMonth: '$createdAt' },
                  },
                  count: { $sum: 1 },
                },
              },
              { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } },
              { $limit: 30 },
            ]),
          ]);

        const successRate = totalJobs > 0
          ? ((await Job.countDocuments({ status: 'completed' })) / totalJobs * 100).toFixed(1)
          : 0;

        return {
          overview: {
            totalUsers,
            totalTasks,
            completedTasks,
            totalJobs,
            completionRate: totalTasks > 0 ? ((completedTasks / totalTasks) * 100).toFixed(1) : 0,
            jobSuccessRate: successRate,
          },
          recentActivity,
          taskTrend: taskTrend.map((t) => ({
            date: `${t._id.year}-${String(t._id.month).padStart(2, '0')}-${String(t._id.day).padStart(2, '0')}`,
            count: t.count,
          })),
        };
      },
      CACHE_TTL.SHORT
    );
  }

  async getActivityLogs(queryParams) {
    const { page = 1, limit = 20, level, resource } = queryParams;
    const skip = (page - 1) * limit;

    const filter = {};
    if (level) filter.level = level;
    if (resource) filter.resource = resource;

    const [logs, total] = await Promise.all([
      ActivityLog.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(parseInt(limit))
        .populate('userId', 'name email')
        .lean(),
      ActivityLog.countDocuments(filter),
    ]);

    return {
      logs,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(total / limit),
      },
    };
  }
}

export default new AnalyticsService();
