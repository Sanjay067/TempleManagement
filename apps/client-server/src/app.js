const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch {
  // Ignore if DNS servers cannot be modified
}

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const env = require('./config/env');
const apiRoutes = require('./routes');
const errorHandler = require('./middlewares/error.middleware');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../packages/contracts');
}
const { successResponse, errorResponse, ErrorCode } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../packages/database');
}
const { isDatabaseConnected } = database;

const app = express();

// Required on Render / reverse-proxied hosts so express-rate-limit reads client IP safely
app.set('trust proxy', 1);

// Security Headers (allow cross-origin media embeds from client/admin portals)
app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

const normalizeOrigin = (origin) => String(origin || '').trim().replace(/\/+$/, '');
const configuredOrigins = [
  env.CLIENT_URL || 'http://localhost:3000',
  process.env.CORS_ORIGINS || ''
]
  .join(',')
  .split(',')
  .map(normalizeOrigin)
  .filter(Boolean);

const corsOptions = {
  origin: (requestOrigin, callback) => {
    if (!requestOrigin) {
      return callback(null, true);
    }
    const cleanOrigin = normalizeOrigin(requestOrigin);
    if (configuredOrigins.includes(cleanOrigin) || configuredOrigins.includes('*')) {
      return callback(null, true);
    }
    console.warn(`[Client CORS Blocked] Origin "${cleanOrigin}" not in allowed origins:`, configuredOrigins);
    const corsErr = new Error(`CORS policy blocked origin: ${cleanOrigin}`);
    corsErr.status = 403;
    return callback(corsErr);
  },
  credentials: true,
  maxAge: 600
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions))
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

// Rate Limiting (bypassed in test runs and OPTIONS preflight requests)
const skipLimiter = (req) =>
  req.method === 'OPTIONS' || env.NODE_ENV === 'test' || process.env.NODE_ENV === 'test';

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipLimiter,
  message: errorResponse(ErrorCode.VALIDATION_ERROR, 'Too many authentication attempts. Please try again later.')
});

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 250,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipLimiter,
  message: errorResponse(ErrorCode.VALIDATION_ERROR, 'Too many requests. Please slow down.')
});

app.use('/api/v1/auth', authLimiter);
app.use('/api/v1', apiLimiter);

// Serve static uploaded files (payment proof screenshots, avatars)
app.use('/uploads', express.static(env.UPLOAD_DIR));

// Health Check
app.get('/health', (req, res) => {
  res.json(successResponse({
    status: 'healthy',
    service: 'client-server',
    temple: 'Sree Bathira Kaali Amman Kovil',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
    timestamp: new Date().toISOString()
  }));
});

// Mount modular API v1 routes
app.use('/api/v1', apiRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json(
    errorResponse(ErrorCode.NOT_FOUND, `Route not found: ${req.method} ${req.originalUrl}`)
  );
});

// Centralized Error Handler
app.use(errorHandler);

module.exports = app;
