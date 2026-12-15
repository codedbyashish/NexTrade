const NodeCache = require("node-cache");

// Shared in-memory cache for market data and quote lookups
const cache = new NodeCache({
  stdTTL: 60,
  checkperiod: 120,
  useClones: false,
});

/**
 * Return cached value for `key` if present; otherwise resolve `fetcher()`,
 * store non-null/non-undefined results for `ttlSeconds`, and return it.
 */
async function getOrSet(key, ttlSeconds, fetcher) {
  const cached = cache.get(key);
  if (cached !== undefined) {
    return { value: cached, hit: true };
  }

  const value = await fetcher();
  if (value !== null && value !== undefined) {
    cache.set(key, value, ttlSeconds);
  }

  return { value, hit: false };
}

module.exports = {
  cache,
  getOrSet,
};
