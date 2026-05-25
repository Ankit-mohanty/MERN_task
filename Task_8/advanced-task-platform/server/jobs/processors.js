import logger from '../config/logger.js';
import { JOB_NAMES } from '../constants/index.js';
import ActivityLog from '../models/ActivityLog.js';
import Task from '../models/Task.js';
import { TASK_STATUS } from '../constants/index.js';

/**
 * Email Job Processor - Simulates sending emails
 */
export const processEmailJob = async (job) => {
  const { to, subject, body, userId } = job.data;
  logger.info(`[EmailJob] Processing: ${job.id} → ${to}`);

  // Simulate email sending delay
  await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000));

  // Simulate occasional failure for retry demonstration
  if (Math.random() < 0.05) {
    throw new Error('SMTP connection timeout (simulated)');
  }

  logger.info(`[EmailJob] Email sent successfully to ${to}: "${subject}"`);

  await ActivityLog.create({
    userId: userId || null,
    action: 'email_sent',
    resource: 'system',
    details: { to, subject, jobId: job.id },
    level: 'info',
  });

  return { sent: true, to, subject, timestamp: new Date().toISOString() };
};

/**
 * Report Generation Job Processor
 */
export const processReportJob = async (job) => {
  const { reportType, userId, filters } = job.data;
  logger.info(`[ReportJob] Generating report: ${reportType} for user ${userId}`);

  await new Promise((resolve) => setTimeout(resolve, 2000 + Math.random() * 3000));

  const reportData = {
    reportType,
    generatedAt: new Date().toISOString(),
    totalTasks: Math.floor(Math.random() * 100),
    completedTasks: Math.floor(Math.random() * 50),
    pendingTasks: Math.floor(Math.random() * 30),
    filters,
  };

  logger.info(`[ReportJob] Report generated: ${reportType}`);

  await ActivityLog.create({
    userId: userId || null,
    action: 'report_generated',
    resource: 'system',
    details: { reportType, jobId: job.id },
    level: 'info',
  });

  return reportData;
};

/**
 * Activity Tracking Job Processor
 */
export const processActivityJob = async (job) => {
  const { userId, action, resourceId, details } = job.data;
  logger.debug(`[ActivityJob] Tracking: ${action}`);

  await ActivityLog.create({
    userId: userId || null,
    action,
    resource: 'system',
    resourceId,
    details,
    level: 'info',
  });

  return { tracked: true, action };
};

/**
 * Cleanup Job Processor - Removes old completed tasks
 */
export const processCleanupJob = async (job) => {
  const { olderThanDays = 30 } = job.data;
  logger.info(`[CleanupJob] Running cleanup for records older than ${olderThanDays} days`);

  const cutoffDate = new Date();
  cutoffDate.setDate(cutoffDate.getDate() - olderThanDays);

  const result = await Task.deleteMany({
    status: TASK_STATUS.CANCELLED,
    updatedAt: { $lt: cutoffDate },
  });

  logger.info(`[CleanupJob] Deleted ${result.deletedCount} cancelled tasks`);

  await ActivityLog.create({
    action: 'cleanup_completed',
    resource: 'system',
    details: { deletedCount: result.deletedCount, cutoffDate },
    level: 'info',
  });

  return { deletedCount: result.deletedCount };
};

/**
 * Reminder Job Processor
 */
export const processReminderJob = async (job) => {
  const { taskId, userId, taskTitle } = job.data;
  logger.info(`[ReminderJob] Sending reminder for task: ${taskTitle}`);

  await new Promise((resolve) => setTimeout(resolve, 500));

  await Task.findByIdAndUpdate(taskId, { reminderSent: true });

  await ActivityLog.create({
    userId: userId || null,
    action: 'reminder_sent',
    resource: 'task',
    resourceId: taskId,
    details: { taskTitle, jobId: job.id },
    level: 'info',
  });

  logger.info(`[ReminderJob] Reminder sent for task: ${taskTitle}`);
  return { reminded: true, taskId, taskTitle };
};

export const jobProcessors = {
  [JOB_NAMES.SEND_EMAIL]: processEmailJob,
  [JOB_NAMES.GENERATE_REPORT]: processReportJob,
  [JOB_NAMES.TRACK_ACTIVITY]: processActivityJob,
  [JOB_NAMES.CLEANUP]: processCleanupJob,
  [JOB_NAMES.SEND_REMINDER]: processReminderJob,
};
