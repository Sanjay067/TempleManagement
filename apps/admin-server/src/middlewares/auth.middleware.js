const jwt = require('jsonwebtoken');
const env = require('../config/env');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

/**
 * Strict Admin JWT Authentication Middleware.
 * Uses ADMIN_JWT_SECRET (isolated from client-server MEMBER_JWT_SECRET).
 */
function adminAuthMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Missing or invalid authorization header.'));
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, env.ADMIN_JWT_SECRET);
    if (!decoded || !decoded._id || decoded.scope !== 'ADMIN') {
      return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Invalid admin token scope.'));
    }

    req.admin = decoded;
    next();
  } catch {
    return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Invalid or expired admin session token.'));
  }
}

module.exports = {
  adminAuthMiddleware
};
