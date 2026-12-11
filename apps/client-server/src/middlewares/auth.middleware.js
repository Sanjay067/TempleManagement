const jwt = require('jsonwebtoken');
const env = require('../config/env');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Member } = database;

/**
 * Reusable JWT Authentication Middleware for Member API
 * Enforces:
 * 1. Valid signature using MEMBER_JWT_SECRET
 * 2. Active account status (soft delete enforcement: isActive === true)
 * 3. Verified email status (isEmailVerified === true)
 */
async function requireMemberAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json(
        errorResponse(ErrorCode.UNAUTHORIZED, 'Authentication token missing or invalid format')
      );
    }

    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = jwt.verify(token, env.MEMBER_JWT_SECRET);
    } catch (err) {
      return res.status(401).json(
        errorResponse(ErrorCode.UNAUTHORIZED, 'Invalid or expired session token')
      );
    }

    const member = await Member.findById(decoded.memberId);
    if (!member) {
      return res.status(401).json(
        errorResponse(ErrorCode.UNAUTHORIZED, 'Member account not found')
      );
    }

    if (!member.isActive) {
      return res.status(401).json(
        errorResponse(ErrorCode.UNAUTHORIZED, 'This account has been deactivated or deleted')
      );
    }

    if (!member.isEmailVerified) {
      return res.status(403).json(
        errorResponse(ErrorCode.FORBIDDEN, 'Email verification required before accessing this service')
      );
    }

    req.member = member;
    next();
  } catch (error) {
    next(error);
  }
}

/**
 * Optional Authentication Middleware
 * If a valid token is provided, populates req.member; otherwise continues as guest.
 */
async function optionalMemberAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.split(' ')[1];
      const decoded = jwt.verify(token, env.MEMBER_JWT_SECRET);
      const member = await Member.findById(decoded.memberId);
      if (member && member.isActive) {
        req.member = member;
      }
    }
    next();
  } catch {
    // Silently continue for optional auth
    next();
  }
}

module.exports = {
  requireMemberAuth,
  optionalMemberAuth
};
