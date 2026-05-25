import { Queue, QueueEvents } from 'bullmq';
import { createBullMQConnection } from '../config/redis.js';
import { QUEUE_NAMES } from '../constants/index.js';
import logger from '../config/logger.js';

const queues = {};
const queueEvents = {};

const getQueueConnection = () =>
  createBullMQConnection();

export const getQueue = (queueName) => {
  if (!queues[queueName]) {
    queues[queueName] = new Queue(queueName, {
      connection: getQueueConnection(),
      defaultJobOptions: {
        attempts: 3,
        backoff: {
          type: 'exponential',
          delay: 2000,
        },
        removeOnComplete: {
          age: 24 * 3600, // keep for 24 hours
          count: 100,
        },
        removeOnFail: {
          age: 7 * 24 * 3600, // keep failures for 7 days
        },
      },
    });

    queues[queueName].on('error', (err) => {
      logger.error(`Queue [${queueName}] error:`, err);
    });

    logger.info(`Queue initialized: ${queueName}`);
  }
  return queues[queueName];
};

export const getQueueEvents = (queueName) => {
  if (!queueEvents[queueName]) {
    queueEvents[queueName] = new QueueEvents(queueName, {
      connection: getQueueConnection(),
    });
  }
  return queueEvents[queueName];
};

export const emailQueue = getQueue(QUEUE_NAMES.EMAIL);
export const reportsQueue = getQueue(QUEUE_NAMES.REPORTS);
export const notificationsQueue = getQueue(QUEUE_NAMES.NOTIFICATIONS);
export const cleanupQueue = getQueue(QUEUE_NAMES.CLEANUP);

export const addJobToQueue = async (queue, jobName, data, options = {}) => {
  try {
    const job = await queue.add(jobName, data, options);
    logger.info(`Job added to ${queue.name}: ${jobName} [${job.id}]`);
    return job;
  } catch (error) {
    logger.error(`Failed to add job ${jobName} to ${queue.name}:`, error);
    throw error;
  }
};

export const getQueueStats = async (queueName) => {
  const queue = getQueue(queueName);
  const [waiting, active, completed, failed, delayed, paused] = await Promise.all([
    queue.getWaitingCount(),
    queue.getActiveCount(),
    queue.getCompletedCount(),
    queue.getFailedCount(),
    queue.getDelayedCount(),
    queue.getPausedCount(),
  ]);

  return { queueName, waiting, active, completed, failed, delayed, paused };
};

export const getAllQueuesStats = async () => {
  const queueNames = Object.values(QUEUE_NAMES);
  return Promise.all(queueNames.map(getQueueStats));
};
