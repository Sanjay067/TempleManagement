const crypto = require('crypto');

/**
 * Generate a cryptographically secure random hexadecimal token.
 *
 * @param {number} bytes - Number of random bytes (default: 32 -> 64 hex chars)
 * @returns {string} Hexadecimal string
 */
function generateSecureToken(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

/**
 * Generate a SHA-256 hash of a string (useful for token matching if needed).
 *
 * @param {string} input
 * @returns {string} Hex hash
 */
function hashToken(input) {
  return crypto.createHash('sha256').update(input).digest('hex');
}

module.exports = {
  generateSecureToken,
  hashToken
};
