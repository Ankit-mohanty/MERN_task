import { Worker } from 'bullmq';
import { createBullMQConnection } from '../config/redis.js';
import { QUEUE_NAMES, JOB_NAMES } from '../constants/index.js';
import { jobProcessors } from '../jobs/processors.js';
import logger from '../config/logger.js';
import Job from '../models/Job.js';

const createWorker = (queueName, jobHandlers) => {
  const worker = new Worker(
    queueName,
    async (job) => {
      logger.info(`[Worker:${queueName}] Processing job ${job.id}: ${job.name}`);

      const handler = jobHandlers[job.name];
      if (!handler) {
        throw new Error(`No handler found for job: ${job.name}`);
      }

      // Update job record in DB
      await Job.findOneAndUpdate(
        { jobId: job.id },
        { status: 'active', processedAt: new Date(), attempts: job.attemptsMade + 1 }
      );

      const result = await handler(job);

      // Mark as completed in DB
      await Job.findOneAndUpdate(
        { jobId: job.id },
        { status: 'completed', result, completedAt: new Date() }
      );

      return result;
    },
    {
      connection: createBullMQConnection(),
      concurrency: 5,
      limiter: {
        max: 10,
        duration: 1000,
      },
    }
  );

  worker.on('completed', (job, result) => {
    logger.info(`[Worker:${queueName}] Job ${job.id} completed`, { result });
  });

  worker.on('failed', async (job, err) => {
    logger.error(`[Worker:${queueName}] Job ${job?.id} failed:`, err);
    if (job) {
      await Job.findOneAndUpdate(
        { jobId: job.id },
        {
          status: job.attemptsMade >= job.opts.attempts ? 'failed' : 'waiting',
          error: err.message,
          failedAt: new Date(),
          attempts: job.attemptsMade,
        }
      );
    }
  });

  worker.on('error', (err) => {
    logger.error(`[Worker:${queueName}] Worker error:`, err);
  });

  worker.on('stalled', (jobId) => {
    logger.warn(`[Worker:${queueName}] Job ${jobId} stalled`);
  });

  logger.info(`Worker started for queue: ${queueName}`);
  return worker;
};

// Email queue handles email and reminder jobs
export const emailWorker = createWorker(QUEUE_NAMES.EMAIL, {
  [JOB_NAMES.SEND_EMAIL]: jobProcessors[JOB_NAMES.SEND_EMAIL],
  [JOB_NAMES.SEND_REMINDER]: jobProcessors[JOB_NAMES.SEND_REMINDER],
});

// Reports queue
export const reportsWorker = createWorker(QUEUE_NAMES.REPORTS, {
  [JOB_NAMES.GENERATE_REPORT]: jobProcessors[JOB_NAMES.GENERATE_REPORT],
});

// Notifications queue
export const notificationsWorker = createWorker(QUEUE_NAMES.NOTIFICATIONS, {
  [JOB_NAMES.TRACK_ACTIVITY]: jobProcessors[JOB_NAMES.TRACK_ACTIVITY],
});

// Cleanup queue
export const cleanupWorker = createWorker(QUEUE_NAMES.CLEANUP, {
  [JOB_NAMES.CLEANUP]: jobProcessors[JOB_NAMES.CLEANUP],
});

export const allWorkers = [emailWorker, reportsWorker, notificationsWorker, cleanupWorker];

export const gracefulShutdown = async () => {
  logger.info('Shutting down workers gracefully...');
  await Promise.all(allWorkers.map((w) => w.close()));
  logger.info('All workers closed');
};
