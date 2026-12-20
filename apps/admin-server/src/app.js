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
const { connectToDatabase, isDatabaseConnected } = database;

const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const eventsRoutes = require('./routes/events.routes');
const contributionsRoutes = require('./routes/contributions.routes');
const membersRoutes = require('./routes/members.routes');
const notificationsRoutes = require('./routes/notifications.routes');
const darshanRoutes = require('./routes/darshan.routes');

const app = express();

// Required on Render / reverse-proxied hosts so express-rate-limit reads client IP safely
app.set('trust proxy', 1);

app.use(helmet({
  crossOriginResourcePolicy: { policy: 'cross-origin' }
}));

const normalizeOrigin = (origin) => String(origin || '').trim().replace(/\/+$/, '');
const configuredOrigins = [
  env.ADMIN_URL || 'http://localhost:3001',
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
    console.warn(`[Admin CORS Blocked] Origin "${cleanOrigin}" not in allowed origins:`, configuredOrigins);
    const corsErr = new Error(`CORS policy blocked origin: ${cleanOrigin}`);
    corsErr.status = 403;
    return callback(corsErr);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json({ limit: '2mb' }));

// Rate Limiting (bypassed in test runs and OPTIONS preflight requests)
const skipLimiter = (req) =>
  req.method === 'OPTIONS' || env.NODE_ENV === 'test' || process.env.NODE_ENV === 'test';

const adminAuthLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 25,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipLimiter,
  message: errorResponse(ErrorCode.VALIDATION_ERROR, 'Too many admin login attempts. Please wait 15 minutes.')
});

const adminApiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 350,
  standardHeaders: true,
  legacyHeaders: false,
  skip: skipLimiter,
  message: errorResponse(ErrorCode.VALIDATION_ERROR, 'Too many requests to admin API.')
});

app.use('/api/v1/admin/auth', adminAuthLimiter);
app.use('/api/v1/admin', adminApiLimiter);

// Serve local fallback uploaded event images
app.use('/uploads', express.static(env.UPLOAD_DIR));

// Health Check
app.get(['/health', '/api/health'], (req, res) => {
  res.json(successResponse({
    status: 'healthy',
    service: 'admin-server',
    temple: 'Sree Bathira Kaali Amman Kovil',
    database: isDatabaseConnected() ? 'connected' : 'disconnected',
    port: env.PORT,
    timestamp: new Date().toISOString()
  }));
});

// Admin API Routes (Port 5002)
app.use('/api/v1/admin/auth', authRoutes);
app.use('/api/v1/admin/dashboard', dashboardRoutes);
app.use('/api/v1/admin/events', eventsRoutes);
app.use('/api/v1/admin/contributions', contributionsRoutes);
app.use('/api/v1/admin/members', membersRoutes);
app.use('/api/v1/admin/notifications', notificationsRoutes);
app.use('/api/v1/admin/darshan-settings', darshanRoutes);

// 404 Handler
app.use((req, res) => {
  res.status(404).json(errorResponse(ErrorCode.NOT_FOUND, `Route not found on admin server: ${req.originalUrl}`));
});

// Central Error Handler
app.use((err, req, res, next) => {
  console.error('[Admin Server Error]', err);
  res.status(err.status || 500).json(errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, err.message || 'Internal server error'));
});

if (require.main === module) {
  const startServer = async () => {
    try {
      env.assertProductionConfig();
      await connectToDatabase(env.DATABASE_URL);
      app.listen(env.PORT, () => {
        console.log(`[Admin Server] Running on http://localhost:${env.PORT}`);
        console.log(`[Admin Server] Temple: Sree Bathira Kaali Amman Kovil`);
        console.log(`[Admin Server] Allowed CORS Origins: ${configuredOrigins.join(', ')}`);
        console.log(`[Admin Server] Storage Pipeline: ${env.isCloudinaryConfigured ? 'Cloudinary CDN active' : 'Local disk fallback (/uploads)'}`);
      });
    } catch (dbErr) {
      console.error('[Admin Server] Failed to start:', dbErr.message);
      process.exit(1);
    }
  };

  startServer();
}

module.exports = app;
