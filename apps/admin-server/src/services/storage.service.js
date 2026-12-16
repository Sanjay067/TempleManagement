const env = require('../config/env');

let shared;
try {
  shared = require('@temple/shared');
} catch {
  shared = require('../../../../packages/shared');
}
const { createStorageService } = shared;

module.exports = createStorageService({
  uploadDir: env.UPLOAD_DIR,
  cloudName: env.CLOUDINARY_CLOUD_NAME,
  apiKey: env.CLOUDINARY_API_KEY,
  apiSecret: env.CLOUDINARY_API_SECRET,
  nodeEnv: env.NODE_ENV
});
