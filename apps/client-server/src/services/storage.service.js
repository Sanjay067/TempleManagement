const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');
let cloudinary;
try {
  cloudinary = require('cloudinary').v2;
} catch {
  cloudinary = null;
}
const env = require('../config/env');

// Configure Cloudinary if credentials are present
if (env.isCloudinaryConfigured && cloudinary) {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true
  });
}

/**
 * Save file buffer to local disk storage (fallback / offline)
 */
async function saveLocalFallback({ buffer, originalname, folder = 'temple/proofs' }) {
  const subfolder = folder.includes('avatar') ? 'avatars' : 'proofs';
  const targetDir = path.join(env.UPLOAD_DIR, subfolder);

  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  const ext = path.extname(originalname || '').toLowerCase() || '.jpg';
  const uniqueName = `${subfolder}-${Date.now()}-${Math.round(Math.random() * 1e9)}${ext}`;
  const filePath = path.join(targetDir, uniqueName);

  await fs.promises.writeFile(filePath, buffer);

  return {
    secure_url: `/uploads/${subfolder}/${uniqueName}`,
    public_id: uniqueName,
    format: ext.replace('.', ''),
    bytes: buffer.length,
    provider: 'local'
  };
}

/**
 * Upload a file buffer either directly to Cloudinary CDN or fallback to local disk.
 *
 * @param {object} options
 * @param {Buffer} options.buffer - Raw file buffer in memory
 * @param {string} options.originalname - Original uploaded file name
 * @param {string} options.mimetype - MIME type of the file
 * @param {string} [options.folder='temple/proofs'] - Target Cloudinary folder or disk subfolder
 * @param {boolean} [options.forceLocal=false] - Force local storage (e.g. for testing)
 * @returns {Promise<{ secure_url: string, public_id: string, format: string, bytes: number, provider: 'cloudinary'|'local' }>}
 */
async function uploadFile({ buffer, originalname, mimetype, folder = 'temple/proofs', forceLocal = false }) {
  if (!buffer || !Buffer.isBuffer(buffer)) {
    throw new Error('A valid file Buffer is required for upload.');
  }

  // 1. Cloudinary Ingestion Pipeline (Production & Configured Environments, not forced local and not unit test)
  if (!forceLocal && env.NODE_ENV !== 'test' && env.isCloudinaryConfigured && cloudinary) {
    return new Promise((resolve, reject) => {
      const uploadStream = cloudinary.uploader.upload_stream(
        {
          folder,
          resource_type: 'auto',
          // Auto optimize format and quality
          transformation: [
            { quality: 'auto', fetch_format: 'auto' }
          ]
        },
        async (error, result) => {
          if (error) {
            console.warn(`[StorageService] Cloudinary upload failed (${error.message}). Falling back to local disk storage.`);
            try {
              const fallback = await saveLocalFallback({ buffer, originalname, folder });
              return resolve(fallback);
            } catch (fallbackErr) {
              return reject(new Error(`Storage failed: ${fallbackErr.message}`));
            }
          }
          resolve({
            secure_url: result.secure_url,
            public_id: result.public_id,
            format: result.format || 'jpg',
            bytes: result.bytes || buffer.length,
            provider: 'cloudinary'
          });
        }
      );

      Readable.from(buffer).pipe(uploadStream);
    });
  }

  // 2. Local Disk Fallback (Development, Offline, or Unit Test Environments)
  return saveLocalFallback({ buffer, originalname, folder });
}

/**
 * Delete a file by public ID or filename
 */
async function deleteFile(publicId) {
  if (!publicId) return;

  if (env.NODE_ENV !== 'test' && env.isCloudinaryConfigured && cloudinary && !publicId.startsWith('proofs-') && !publicId.startsWith('avatars-')) {
    try {
      await cloudinary.uploader.destroy(publicId);
    } catch (err) {
      console.warn(`[StorageService] Failed to delete Cloudinary asset ${publicId}:`, err.message);
    }
    return;
  }

  // Local fallback deletion
  try {
    const subfolder = publicId.startsWith('avatar') ? 'avatars' : 'proofs';
    const filePath = path.join(env.UPLOAD_DIR, subfolder, publicId);
    if (fs.existsSync(filePath)) {
      await fs.promises.unlink(filePath);
    }
  } catch (err) {
    console.warn(`[StorageService] Failed to delete local file ${publicId}:`, err.message);
  }
}

module.exports = {
  uploadFile,
  deleteFile,
  saveLocalFallback
};
