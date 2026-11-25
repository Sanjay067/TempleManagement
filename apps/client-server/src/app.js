const path = require('path');
const express = require('express');
const cors = require('cors');
const env = require('./config/env');
const apiRoutes = require('./routes');
const errorHandler = require('./middlewares/error.middleware');
const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);
let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../packages/contracts');
}
const { successResponse, errorResponse, ErrorCode } = contracts;

const app = express();

// Standard Middlewares
app.use(cors({
  origin: env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static uploaded files (payment proof screenshots, avatars)
app.use('/uploads', express.static(env.UPLOAD_DIR));

// Health Check
app.get('/health', (req, res) => {
  res.json(successResponse({
    status: 'healthy',
    service: 'client-server',
    temple: 'Sree Bathira Kaali Amman Kovil',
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
