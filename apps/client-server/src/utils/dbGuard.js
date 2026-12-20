const env = require('../config/env');

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { isDatabaseConnected, ensureDatabaseConnected } = database;

/**
 * Ensures MongoDB is connected in development/production before running queries.
 * Uses @temple/database's single connection helper to avoid Windows drive-letter
 * case mismatches in Node's require.cache for mongoose.
 * Returns `false` only in automated `test` runs without a live DB; throws 503 otherwise.
 */
async function ensureDatabaseReady() {
  if (isDatabaseConnected()) {
    return true;
  }

  if (process.env.NODE_ENV === 'test') {
    return false;
  }

  try {
    await ensureDatabaseConnected(env.DATABASE_URL);
    if (isDatabaseConnected()) {
      return true;
    }
  } catch (err) {
    console.error('[Database] Reconnect attempt failed:', err?.message || err);
  }

  const dbErr = new Error('Database temporarily unavailable. Please try again shortly.');
  dbErr.status = 503;
  throw dbErr;
}

module.exports = {
  ensureDatabaseReady
};
