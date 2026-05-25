import 'dotenv/config';
import app from './app.js';
import connectDB from './config/database.js';
import { redisCloudClient } from './config/redis.js';
import { allWorkers, gracefulShutdown } from './workers/index.js';
import { startAllSchedulers } from './schedulers/index.js';
import logger from './config/logger.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) fs.mkdirSync(logsDir, { recursive: true });

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // 1. Connect MongoDB
    await connectDB();

    // 2. Connect Redis Cloud (official redis client — must await before any cache calls)
    logger.info('Connecting to Redis Cloud...');
    await redisCloudClient.connect();
    logger.info('Redis Cloud connected ✓');

    // 3. Verify connection with PING
    const pong = await redisCloudClient.getClient().ping();
    logger.info(`Redis Cloud PING → ${pong}`);

    // 4. Start BullMQ workers (use ioredis connections internally)
    logger.info(`Starting ${allWorkers.length} BullMQ workers...`);

    // 5. Start cron schedulers
    startAllSchedulers();

    // 6. Start HTTP server
    const server = app.listen(PORT, () => {
      logger.info(`🚀 Server running on port ${PORT} [${process.env.NODE_ENV}]`);
      logger.info(`📋 Health:    http://localhost:${PORT}/health`);
      logger.info(`🔌 API Base:  http://localhost:${PORT}/api`);
      logger.info(`☁️  Redis:     Redis Cloud (meat-dust-instrument-96666.db.redis.io:19091)`);
    });

    // ─── Graceful Shutdown ─────────────────────────────────────────────────
    const shutdown = async (signal) => {
      logger.info(`${signal} received — graceful shutdown starting...`);

      server.close(async () => {
        logger.info('HTTP server closed');
        await gracefulShutdown();           // close BullMQ workers
        await redisCloudClient.disconnect(); // disconnect official redis client
        logger.info('Graceful shutdown complete ✓');
        process.exit(0);
      });

      setTimeout(() => {
        logger.error('Shutdown timeout exceeded — forcing exit');
        process.exit(1);
      }, 30_000);
    };

    process.on('SIGTERM', () => shutdown('SIGTERM'));
    process.on('SIGINT',  () => shutdown('SIGINT'));

    process.on('unhandledRejection', (reason, promise) => {
      logger.error('Unhandled Rejection:', { promise, reason });
    });

    process.on('uncaughtException', (error) => {
      logger.error('Uncaught Exception:', error);
      shutdown('uncaughtException');
    });

  } catch (error) {
    logger.error('Server startup failed:', error);
    process.exit(1);
  }
};

startServer();
