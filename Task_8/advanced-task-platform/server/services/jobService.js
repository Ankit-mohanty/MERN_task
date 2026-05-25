import { emailQueue, reportsQueue, addJobToQueue, getAllQueuesStats } from '../queues/index.js';
import { JOB_NAMES } from '../constants/index.js';
import Job from '../models/Job.js';
import { AppError } from '../middleware/errorHandler.js';
import { HTTP_STATUS } from '../constants/index.js';
import logger from '../config/logger.js';

class JobService {
  async addEmailJob(data, userId) {
    const { to, subject, body, delay = 0 } = data;

    const job = await addJobToQueue(
      emailQueue,
      JOB_NAMES.SEND_EMAIL,
      { to, subject, body, userId },
      { delay }
    );

    // Persist to DB for tracking
    const jobRecord = await Job.create({
      jobId: job.id,
      queueName: emailQueue.name,
      jobName: JOB_NAMES.SEND_EMAIL,
      status: delay > 0 ? 'delayed' : 'waiting',
      data: { to, subject },
      maxAttempts: 3,
      userId: userId || null,
    });

    logger.info(`Email job queued: ${job.id} → ${to}`);
    return { jobId: job.id, status: jobRecord.status };
  }

  async addReportJob(reportType, userId, filters = {}) {
    const job = await addJobToQueue(reportsQueue, JOB_NAMES.GENERATE_REPORT, {
      reportType,
      userId,
      filters,
    });

    await Job.create({
      jobId: job.id,
      queueName: reportsQueue.name,
      jobName: JOB_NAMES.GENERATE_REPORT,
      status: 'waiting',
      data: { reportType, filters },
      maxAttempts: 2,
      userId: userId || null,
    });

    return { jobId: job.id, status: 'waiting' };
  }

  async getJobStatus(jobId) {
    const jobRecord = await Job.findOne({ jobId }).lean();
    if (!jobRecord) throw new AppError('Job not found', HTTP_STATUS.NOT_FOUND);

    // Try to get live BullMQ status
    let liveStatus = null;
    try {
      const bullJob = await emailQueue.getJob(jobId);
      if (bullJob) {
        liveStatus = await bullJob.getState();
      }
    } catch (_) {}

    return {
      ...jobRecord,
      liveStatus: liveStatus || jobRecord.status,
    };
  }

  async getQueueStats() {
    const stats = await getAllQueuesStats();
    return stats;
  }

  async getRecentJobs(limit = 20) {
    return Job.find().sort({ createdAt: -1 }).limit(limit).lean();
  }

  async retryFailedJob(jobId) {
    const bullJob = await emailQueue.getJob(jobId);
    if (!bullJob) throw new AppError('Job not found in queue', HTTP_STATUS.NOT_FOUND);

    await bullJob.retry();
    await Job.findOneAndUpdate({ jobId }, { status: 'waiting', error: null });

    logger.info(`Job retried: ${jobId}`);
    return { jobId, retried: true };
  }
}

export default new JobService();
