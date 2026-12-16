let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

/**
 * Centralized Error Handling Middleware
 * Converts any application error or Mongoose exception into a standard @temple/contracts errorResponse.
 */
function errorHandler(err, req, res, next) {
  console.error(`[Error] ${req.method} ${req.originalUrl}:`, err);

  // 1. Mongoose Duplicate Key Error (E11000)
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || 'field';
    const message = field === 'mobileNumber'
      ? 'An active account with this mobile number already exists.'
      : field === 'email'
      ? 'An active account with this email address already exists.'
      : `A record with this ${field} already exists.`;

    return res.status(409).json(
      errorResponse(ErrorCode.CONFLICT, message, [err.message])
    );
  }

  // 2. Mongoose Validation Error
  if (err.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => e.message);
    return res.status(400).json(
      errorResponse(ErrorCode.VALIDATION_ERROR, details[0] || 'Database validation error', details)
    );
  }

  // 3. CastError (Invalid MongoDB ObjectId)
  if (err.name === 'CastError' && err.kind === 'ObjectId') {
    return res.status(400).json(
      errorResponse(ErrorCode.VALIDATION_ERROR, `Invalid ID format: ${err.value}`)
    );
  }

  // 4. Custom status errors
  const status = err.status || err.statusCode || 500;
  const code = err.code || (status === 404 ? ErrorCode.NOT_FOUND : status === 401 ? ErrorCode.UNAUTHORIZED : status === 403 ? ErrorCode.FORBIDDEN : ErrorCode.INTERNAL_SERVER_ERROR);
  const message = err.message || 'An unexpected internal server error occurred.';

  return res.status(status).json(
    errorResponse(code, message, err.details || [])
  );
}

module.exports = errorHandler;
