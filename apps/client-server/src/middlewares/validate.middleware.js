let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

/**
 * Reusable Higher-Order Validation Middleware
 * Accepts any validator function returning { isValid: boolean, errors: string[] }
 *
 * @param {Function} validatorFn - Domain validator from @temple/shared
 * @param {'body' | 'query' | 'params'} [source='body'] - Request property to validate
 * @returns {Function} Express middleware
 */
function validateRequest(validatorFn, source = 'body') {
  return (req, res, next) => {
    const data = req[source] || {};
    const result = validatorFn(data);

    if (!result.isValid) {
      return res.status(400).json(
        errorResponse(
          ErrorCode.VALIDATION_ERROR,
          result.errors[0] || 'Request validation failed',
          result.errors
        )
      );
    }

    next();
  };
}

module.exports = {
  validateRequest
};
