const cache = require('../config/cache');

/**
 * Reusable In-Memory Cache Middleware (Tier 2 Cache)
 * Caches successful JSON responses for public or high-read GET endpoints.
 *
 * @param {number} [ttlSeconds] - Cache Time-To-Live in seconds (defaults to env stdTTL)
 * @param {Function} [keyGenerator] - Custom key generator (req) => string
 * @returns {Function} Express middleware
 */
function cacheMiddleware(ttlSeconds, keyGenerator) {
  return (req, res, next) => {
    // Only cache GET requests
    if (req.method !== 'GET') {
      return next();
    }

    const cacheKey = keyGenerator ? keyGenerator(req) : `cache:${req.originalUrl || req.url}`;
    const cachedData = cache.get(cacheKey);

    if (cachedData !== undefined) {
      res.setHeader('X-Cache-Status', 'HIT');
      return res.json(cachedData);
    }

    res.setHeader('X-Cache-Status', 'MISS');

    // Intercept res.json to store response in cache on success
    const originalJson = res.json.bind(res);
    res.json = (body) => {
      if (res.statusCode >= 200 && res.statusCode < 300 && body && body.success) {
        cache.set(cacheKey, body, ttlSeconds);
      }
      return originalJson(body);
    };

    next();
  };
}

/**
 * Helper to clear specific keys or invalidate cached routes
 * @param {string|string[]} keys 
 */
function clearCacheKeys(keys) {
  const keyList = Array.isArray(keys) ? keys : [keys];
  keyList.forEach((k) => cache.del(k));
}

/**
 * Helper to flush entire in-memory cache
 */
function flushCache() {
  cache.flushAll();
}

module.exports = {
  cacheMiddleware,
  clearCacheKeys,
  flushCache
};
