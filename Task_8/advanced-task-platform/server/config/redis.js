import { createClient } from 'redis';
import IORedis from 'ioredis';
import logger from './logger.js';

// ─── Redis Cloud credentials ───────────────────────────────────────────────
const REDIS_CLOUD = {
  username: process.env.REDIS_USERNAME || 'default',
  password: process.env.REDIS_PASSWORD || 'Vd8Cttnm2vmhvIVou6VbRLtehgcVkaHE',
  socket: {
    host: process.env.REDIS_HOST || 'meat-dust-instrument-96666.db.redis.io',
    port: parseInt(process.env.REDIS_PORT) || 19091,
    tls: false,
    reconnectStrategy: (retries) => {
      if (retries > 10) {
        logger.error('Redis Cloud: max reconnect attempts reached');
        return new Error('Max reconnect attempts reached');
      }
      const delay = Math.min(retries * 100, 3000);
      logger.warn(`Redis Cloud: reconnecting in ${delay}ms (attempt ${retries})`);
      return delay;
    },
  },
};

// ─── Official redis client (used by CacheService & app layer) ─────────────
class RedisCloudClient {
  constructor() {
    this._client = null;
    this._isReady = false;
  }

  async connect() {
    if (this._client && this._isReady) return this._client;

    this._client = createClient({
      username: REDIS_CLOUD.username,
      password: REDIS_CLOUD.password,
      socket: REDIS_CLOUD.socket,
    });

    this._client.on('connect', () => logger.info('Redis Cloud: connecting...'));
    this._client.on('ready', () => {
      this._isReady = true;
      logger.info('Redis Cloud: connection ready ✓');
    });
    this._client.on('error', (err) => logger.error('Redis Cloud client error:', err.message));
    this._client.on('reconnecting', () => {
      this._isReady = false;
      logger.warn('Redis Cloud: reconnecting...');
    });
    this._client.on('end', () => {
      this._isReady = false;
      logger.warn('Redis Cloud: connection closed');
    });

    await this._client.connect();
    return this._client;
  }

  getClient() {
    if (!this._client || !this._isReady) {
      throw new Error('Redis Cloud client not initialized. Call connect() first.');
    }
    return this._client;
  }

  async disconnect() {
    if (this._client) {
      await this._client.quit();
      this._client = null;
      this._isReady = false;
      logger.info('Redis Cloud: disconnected');
    }
  }
}

// ─── ioredis connection factory — used ONLY by BullMQ ─────────────────────
// BullMQ requires an ioredis-compatible connection internally.
// We keep ioredis scoped to BullMQ only; all app-level caching uses official redis client.
export const createBullMQConnection = () => {
  const conn = new IORedis({
    host: process.env.REDIS_HOST || 'meat-dust-instrument-96666.db.redis.io',
    port: parseInt(process.env.REDIS_PORT) || 19091,
    username: process.env.REDIS_USERNAME || 'default',
    password: process.env.REDIS_PASSWORD || 'Vd8Cttnm2vmhvIVou6VbRLtehgcVkaHE',
    tls: false,
    maxRetriesPerRequest: null,
    enableReadyCheck: false,
    retryStrategy(times) {
      return Math.min(times * 100, 3000);
    },
  });

  conn.on('error', (err) => logger.error('BullMQ IORedis error:', err.message));
  conn.on('ready', () => logger.info('BullMQ IORedis connection ready ✓'));
  return conn;
};

// ─── Singleton export ──────────────────────────────────────────────────────
export const redisCloudClient = new RedisCloudClient();

// Convenience: returns the connected client (use after server init)
export const getRedisClient = () => redisCloudClient.getClient();
