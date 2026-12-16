/**
 * Reusable Async Handler wrapper to eliminate try/catch boilerplate in controllers.
 * Any unhandled rejection is automatically forwarded to the central error middleware.
 *
 * @param {Function} fn - Async controller function (req, res, next)
 * @returns {Function} Express middleware handler
 */
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = asyncHandler;
