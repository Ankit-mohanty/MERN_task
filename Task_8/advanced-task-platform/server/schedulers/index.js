import cron from 'node-cron';
import { cleanupQueue, emailQueue, addJobToQueue } from '../queues/index.js';
import { JOB_NAMES } from '../constants/index.js';
import Task from '../models/Task.js';
import logger from '../config/logger.js';
import { TASK_STATUS } from '../constants/index.js';
import cacheService from '../cache/cacheService.js';

/**
 * Schedule: Daily cleanup job at 2:00 AM
 */
export const scheduleCleanupJob = () => {
  cron.schedule('0 2 * * *', async () => {
    logger.info('[Scheduler] Running daily cleanup job');
    try {
      await addJobToQueue(cleanupQueue, JOB_NAMES.CLEANUP, {
        olderThanDays: 30,
        scheduledAt: new Date().toISOString(),
      });
    } catch (error) {
      logger.error('[Scheduler] Failed to schedule cleanup job:', error);
    }
  });
  logger.info('[Scheduler] Daily cleanup scheduled at 2:00 AM');
};

/**
 * Schedule: Check for due task reminders every 30 minutes
 */
export const scheduleTaskReminders = () => {
  cron.schedule('*/30 * * * *', async () => {
    logger.info('[Scheduler] Checking for due task reminders');
    try {
      const now = new Date();
      const thirtyMinutesFromNow = new Date(now.getTime() + 30 * 60 * 1000);

      const dueTasks = await Task.find({
        dueDate: { $gte: now, $lte: thirtyMinutesFromNow },
        status: { $nin: [TASK_STATUS.COMPLETED, TASK_STATUS.CANCELLED] },
        reminderSent: false,
      }).populate('createdBy', 'email name');

      logger.info(`[Scheduler] Found ${dueTasks.length} tasks due soon`);

      for (const task of dueTasks) {
        await addJobToQueue(
          emailQueue,
          JOB_NAMES.SEND_REMINDER,
          {
            taskId: task._id.toString(),
            userId: task.createdBy?._id?.toString(),
            taskTitle: task.title,
            dueDate: task.dueDate,
            userEmail: task.createdBy?.email,
          },
          { delay: 0 }
        );
      }
    } catch (error) {
      logger.error('[Scheduler] Task reminder check failed:', error);
    }
  });
  logger.info('[Scheduler] Task reminders scheduled every 30 minutes');
};

/**
 * Schedule: Cache invalidation for dashboard stats every 5 minutes
 */
export const scheduleCacheInvalidation = () => {
  cron.schedule('*/5 * * * *', async () => {
    try {
      await cacheService.del('dashboard:stats');
      logger.debug('[Scheduler] Dashboard cache invalidated');
    } catch (error) {
      logger.error('[Scheduler] Cache invalidation failed:', error);
    }
  });
  logger.info('[Scheduler] Cache invalidation scheduled every 5 minutes');
};

/**
 * Schedule: Heartbeat log every hour
 */
export const scheduleHeartbeat = () => {
  cron.schedule('0 * * * *', () => {
    logger.info('[Scheduler] System heartbeat - all systems operational');
  });
};

export const startAllSchedulers = () => {
  scheduleCleanupJob();
  scheduleTaskReminders();
  scheduleCacheInvalidation();
  scheduleHeartbeat();
  logger.info('[Scheduler] All scheduled jobs started');
};
