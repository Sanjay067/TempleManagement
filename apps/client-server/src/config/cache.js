let NodeCache;
try {
  NodeCache = require('node-cache');
} catch {
  // Resilient in-memory fallback cache if node-cache module is loading
  NodeCache = class SimpleMemoryCache {
    constructor(options = {}) {
      this.stdTTL = (options.stdTTL || 60) * 1000;
      this.store = new Map();
    }
    get(key) {
      const item = this.store.get(key);
      if (!item) return undefined;
      if (Date.now() > item.expiresAt) {
        this.store.delete(key);
        return undefined;
      }
      return item.value;
    }
    set(key, value, ttlSeconds) {
      const ttl = (ttlSeconds !== undefined ? ttlSeconds : this.stdTTL / 1000) * 1000;
      this.store.set(key, { value, expiresAt: Date.now() + ttl });
      return true;
    }
    del(key) {
      return this.store.delete(key);
    }
    flushAll() {
      this.store.clear();
    }
  };
}

const env = require('./env');

const cache = new NodeCache({
  stdTTL: env.DEFAULT_CACHE_TTL_SECONDS,
  checkperiod: 120,
  useClones: false
});

module.exports = cache;
