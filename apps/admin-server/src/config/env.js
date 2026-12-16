const path = require('path');
const fs = require('fs');

const localEnvPath = path.resolve(__dirname, '../../.env');
const rootEnvPath = path.resolve(__dirname, '../../../../.env');

if (fs.existsSync(localEnvPath)) {
  require('dotenv').config({ path: localEnvPath });
} else if (fs.existsSync(rootEnvPath)) {
  require('dotenv').config({ path: rootEnvPath });
} else {
  require('dotenv').config();
}

const DEV_JWT_FALLBACK = 'dev_secret_bathirakaali_admin_jwt_2026';

const env = {
  NODE_ENV: process.env.NODE_ENV || 'development',
  PORT: parseInt(process.env.PORT, 10) || 5002,
  DATABASE_URL: process.env.DATABASE_URL || 'mongodb://localhost:27017/temple_management',
  ADMIN_JWT_SECRET:
    process.env.ADMIN_JWT_SECRET ||
    process.env.JWT_SECRET ||
    DEV_JWT_FALLBACK,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d',
  ADMIN_URL: process.env.ADMIN_URL || 'http://localhost:3001',
  UPLOAD_DIR: process.env.UPLOAD_DIR
    ? path.resolve(process.env.UPLOAD_DIR)
    : path.resolve(__dirname, '../../uploads'),
  CLOUDINARY_CLOUD_NAME: process.env.CLOUDINARY_CLOUD_NAME || '',
  CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || '',
  CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || '',
  isCloudinaryConfigured: Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
    process.env.CLOUDINARY_API_KEY &&
    process.env.CLOUDINARY_API_SECRET
  ),
};

function assertProductionConfig() {
  if (env.NODE_ENV === 'production') {
    if (!process.env.ADMIN_JWT_SECRET || env.ADMIN_JWT_SECRET === DEV_JWT_FALLBACK) {
      throw new Error('Production startup aborted: ADMIN_JWT_SECRET must be set to a strong production secret.');
    }
    if (!process.env.DATABASE_URL || env.DATABASE_URL.includes('localhost')) {
      throw new Error('Production startup aborted: DATABASE_URL must point to a managed MongoDB database.');
    }
  }
}

module.exports = {
  ...env,
  assertProductionConfig
};
