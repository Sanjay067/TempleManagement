const dns = require('dns');
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch {
  // Ignore if DNS servers cannot be modified
}

const express = require('express');
const cors = require('cors');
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
const { connectToDatabase } = database;

const authRoutes = require('./routes/auth.routes');
const dashboardRoutes = require('./routes/dashboard.routes');
const eventsRoutes = require('./routes/events.routes');
const contributionsRoutes = require('./routes/contributions.routes');
const membersRoutes = require('./routes/members.routes');
const notificationsRoutes = require('./routes/notifications.routes');
const darshanRoutes = require('./routes/darshan.routes');

const app = express();

app.use(cors({
  origin: env.ADMIN_URL || 'http://localhost:3001',
  credentials: true
}));
app.use(express.json());

// Health Check
app.get(['/health', '/api/health'], (req, res) => {
  res.json(successResponse({
    status: 'healthy',
    service: 'admin-server',
    temple: 'Sree Bathira Kaali Amman Kovil',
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
      await connectToDatabase(env.DATABASE_URL);
      app.listen(env.PORT, () => {
        console.log(`[Admin Server] Running on http://localhost:${env.PORT}`);
        console.log(`[Admin Server] Temple: Sree Bathira Kaali Amman Kovil`);
      });
    } catch (dbErr) {
      console.error('[Admin Server] Failed to connect to database:', dbErr.message);
      process.exit(1);
    }
  };

  startServer();
}

module.exports = app;
