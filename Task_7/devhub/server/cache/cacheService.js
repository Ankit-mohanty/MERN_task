import NodeCache from 'node-cache';

const DEFAULT_TTL = parseInt(process.env.CACHE_TTL) || 300; // 5 minutes

class CacheService {
  constructor() {
    this.cache = new NodeCache({
      stdTTL: DEFAULT_TTL,
      checkperiod: 120, // Check for expired keys every 2 minutes
      useClones: false,
    });

    this.cache.on('expired', (key) => {
      console.log(`🗑️  Cache expired: ${key}`);
    });
  }

  get(key) {
    const value = this.cache.get(key);
    if (value !== undefined) {
      console.log(`✅ Cache HIT: ${key}`);
      return value;
    }
    console.log(`❌ Cache MISS: ${key}`);
    return null;
  }

  set(key, value, ttl = DEFAULT_TTL) {
    this.cache.set(key, value, ttl);
    console.log(`💾 Cache SET: ${key} (TTL: ${ttl}s)`);
    return true;
  }

  del(key) {
    this.cache.del(key);
    console.log(`🗑️  Cache DEL: ${key}`);
  }

  flush() {
    this.cache.flushAll();
    console.log('🧹 Cache FLUSHED');
  }

  getStats() {
    return this.cache.getStats();
  }

  has(key) {
    return this.cache.has(key);
  }

  // Cache wrapper: get or fetch and cache
  async getOrSet(key, fetchFn, ttl = DEFAULT_TTL) {
    const cached = this.get(key);
    if (cached !== null) return { data: cached, fromCache: true };

    const data = await fetchFn();
    this.set(key, data, ttl);
    return { data, fromCache: false };
  }
}

// Singleton instance
const cacheService = new CacheService();
export default cacheService;
