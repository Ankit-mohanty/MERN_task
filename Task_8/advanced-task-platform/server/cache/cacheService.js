import { getRedisClient } from '../config/redis.js';
import logger from '../config/logger.js';
import { CACHE_TTL } from '../constants/index.js';

class CacheService {
  // ─── Internal helper — get live client ───────────────────────────────────
  get client() {
    return getRedisClient();
  }

  // ─── GET ─────────────────────────────────────────────────────────────────
  async get(key) {
    try {
      const data = await this.client.get(key);
      if (data) {
        logger.debug(`Cache HIT: ${key}`);
        return JSON.parse(data);
      }
      logger.debug(`Cache MISS: ${key}`);
      return null;
    } catch (error) {
      logger.error(`Cache get error for key "${key}":`, error.message);
      return null;
    }
  }

  // ─── SET ─────────────────────────────────────────────────────────────────
  async set(key, value, ttl = CACHE_TTL.MEDIUM) {
    try {
      // Official redis v4 uses { EX: ttl } options object syntax
      await this.client.set(key, JSON.stringify(value), { EX: ttl });
      logger.debug(`Cache SET: ${key} (TTL: ${ttl}s)`);
      return true;
    } catch (error) {
      logger.error(`Cache set error for key "${key}":`, error.message);
      return false;
    }
  }

  // ─── DELETE ──────────────────────────────────────────────────────────────
  async del(key) {
    try {
      await this.client.del(key);
      logger.debug(`Cache DELETE: ${key}`);
      return true;
    } catch (error) {
      logger.error(`Cache delete error for key "${key}":`, error.message);
      return false;
    }
  }

  // ─── DELETE BY PATTERN ───────────────────────────────────────────────────
  async delPattern(pattern) {
    try {
      // Official redis v4: use scanIterator for safe pattern deletion
      const keys = [];
      for await (const key of this.client.scanIterator({ MATCH: pattern, COUNT: 100 })) {
        keys.push(key);
      }
      if (keys.length > 0) {
        await this.client.del(keys);
        logger.debug(`Cache DELETE pattern "${pattern}": ${keys.length} keys removed`);
      }
      return true;
    } catch (error) {
      logger.error(`Cache delPattern error for "${pattern}":`, error.message);
      return false;
    }
  }

  // ─── EXISTS ──────────────────────────────────────────────────────────────
  async exists(key) {
    try {
      const count = await this.client.exists(key);
      return count > 0;
    } catch (error) {
      logger.error(`Cache exists error for key "${key}":`, error.message);
      return false;
    }
  }

  // ─── FLUSH DB ────────────────────────────────────────────────────────────
  async flush() {
    try {
      await this.client.flushDb();
      logger.info('Cache: database flushed');
      return true;
    } catch (error) {
      logger.error('Cache flush error:', error.message);
      return false;
    }
  }

  // ─── STATS ───────────────────────────────────────────────────────────────
  async getStats() {
    try {
      // Official redis v4 returns parsed objects for INFO
      const [statsRaw, memRaw, dbSize] = await Promise.all([
        this.client.info('stats'),
        this.client.info('memory'),
        this.client.dbSize(),
      ]);

      const parseInfo = (str) =>
        str.split('\r\n').reduce((acc, line) => {
          const [k, v] = line.split(':');
          if (k && v !== undefined) acc[k.trim()] = v.trim();
          return acc;
        }, {});

      const stats = parseInfo(statsRaw);
      const mem   = parseInfo(memRaw);

      const hits   = parseInt(stats.keyspace_hits  || '0');
      const misses = parseInt(stats.keyspace_misses || '0');
      const total  = hits + misses;

      return {
        totalKeys:        dbSize,
        hitRate:          total > 0 ? ((hits / total) * 100).toFixed(2) : '0.00',
        hits,
        misses,
        usedMemory:       mem.used_memory_human   || '0B',
        connectedClients: stats.connected_clients || '0',
      };
    } catch (error) {
      logger.error('Cache getStats error:', error.message);
      return null;
    }
  }

  // ─── GET OR SET ──────────────────────────────────────────────────────────
  async getOrSet(key, fetchFn, ttl = CACHE_TTL.MEDIUM) {
    const cached = await this.get(key);
    if (cached !== null) return cached;

    const data = await fetchFn();
    if (data !== null && data !== undefined) {
      await this.set(key, data, ttl);
    }
    return data;
  }
}

export default new CacheService();
