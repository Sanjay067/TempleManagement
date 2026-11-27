const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const { adminAuthMiddleware } = require('../middlewares/auth.middleware');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse, errorResponse, ErrorCode } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Admin } = database;

// POST /api/v1/admin/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, 'Email and password are required.'));
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const dbAdmin = await Admin.findOne({ email: normalizedEmail });

    if (!dbAdmin || !dbAdmin.passwordHash) {
      return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Invalid email or password.'));
    }

    const isPasswordValid = await bcrypt.compare(String(password), dbAdmin.passwordHash);
    if (!isPasswordValid) {
      return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Invalid email or password.'));
    }

    const token = jwt.sign(
      {
        _id: String(dbAdmin._id),
        email: dbAdmin.email,
        name: dbAdmin.name,
        scope: 'ADMIN'
      },
      env.ADMIN_JWT_SECRET,
      { expiresIn: env.JWT_EXPIRES_IN || '7d' }
    );

    return res.json(successResponse({
      token,
      admin: {
        _id: dbAdmin._id,
        name: dbAdmin.name,
        email: dbAdmin.email
      }
    }, 'Login successful'));
  } catch (error) {
    return res.status(500).json(errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, error.message));
  }
});

// GET /api/v1/admin/auth/me
router.get('/me', adminAuthMiddleware, async (req, res) => {
  try {
    const dbAdmin = await Admin.findById(req.admin._id).select('-passwordHash');
    if (!dbAdmin) {
      return res.status(401).json(errorResponse(ErrorCode.UNAUTHORIZED, 'Admin account no longer exists.'));
    }
    return res.json(successResponse({
      _id: dbAdmin._id,
      name: dbAdmin.name,
      email: dbAdmin.email
    }));
  } catch (error) {
    return res.status(500).json(errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, error.message));
  }
});

// POST /api/v1/admin/auth/forgot-password (SRS 9.7 email-based)
router.post('/forgot-password', async (req, res) => {
  try {
    const { email } = req.body || {};
    if (!email || !String(email).trim()) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, 'Admin email is required.'));
    }
    const normalizedEmail = String(email).toLowerCase().trim();
    const dbAdmin = await Admin.findOne({ email: normalizedEmail });

    if (dbAdmin) {
      console.log(`[Admin Auth] Password reset requested for ${normalizedEmail}`);
    }

    // Generic response to prevent email enumeration
    return res.json(successResponse({
      message: `If ${normalizedEmail} matches our Sree Bathira Kaali Amman Kovil trustee account, password reset instructions have been dispatched.`
    }));
  } catch (error) {
    return res.status(500).json(errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, error.message));
  }
});

module.exports = router;
