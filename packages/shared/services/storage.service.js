const fs = require('fs');
const path = require('path');
const { Readable } = require('stream');

let cloudinary = null;
try {
  cloudinary = require('cloudinary').v2;
} catch {
  cloudinary = null;
}

/**
 * Resolve disk subfolder name from Cloudinary-style folder path or asset key.
 */
function resolveSubfolder(folderOrId = '') {
  const val = String(folderOrId).toLowerCase();
  if (val.includes('avatar') || val.includes('profile')) return 'avatars';
  if (val.includes('event') || val.includes('banner')) return 'events';
  return 'proofs';
}

/**
 * Save file buffer to local disk storage (offline/dev/test fallback).
 */
async function saveLocalFallback({ buffer, originalname, folder = 'temple/proofs', uploadDir }) {
  const subfolder = resolveSubfolder(folder);
  const targetDir = path.join(uploadDir, subfolder);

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
 * Create a hybrid Cloudinary + local disk storage service instance.
 */
function createStorageService({ uploadDir, cloudName, apiKey, apiSecret, nodeEnv = process.env.NODE_ENV }) {
  const isCloudinaryConfigured = Boolean(cloudName && apiKey && apiSecret && cloudinary);

  if (isCloudinaryConfigured) {
    cloudinary.config({
      cloud_name: cloudName,
      api_key: apiKey,
      api_secret: apiSecret,
      secure: true
    });
  }

  async function uploadFile({ buffer, originalname, folder = 'temple/proofs', forceLocal = false }) {
    if (!buffer || !Buffer.isBuffer(buffer)) {
      throw new Error('A valid file Buffer is required for upload.');
    }

    const activeNodeEnv = process.env.NODE_ENV || nodeEnv;

    if (!forceLocal && activeNodeEnv !== 'test' && isCloudinaryConfigured) {
      return new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          {
            folder,
            resource_type: 'auto',
            transformation: [{ quality: 'auto', fetch_format: 'auto' }]
          },
          async (error, result) => {
            if (error) {
              console.warn(`[StorageService] Cloudinary upload failed (${error.message}). Falling back to local disk storage.`);
              try {
                const fallback = await saveLocalFallback({ buffer, originalname, folder, uploadDir });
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

    return saveLocalFallback({ buffer, originalname, folder, uploadDir });
  }

  async function deleteFile(publicId) {
    if (!publicId) return;
    const activeNodeEnv = process.env.NODE_ENV || nodeEnv;

    const isLocalFilename =
      publicId.startsWith('proofs-') ||
      publicId.startsWith('avatars-') ||
      publicId.startsWith('events-');

    if (activeNodeEnv !== 'test' && isCloudinaryConfigured && !isLocalFilename) {
      try {
        await cloudinary.uploader.destroy(publicId);
      } catch (err) {
        console.warn(`[StorageService] Failed to delete Cloudinary asset ${publicId}:`, err.message);
      }
      return;
    }

    try {
      const subfolder = resolveSubfolder(publicId);
      const filePath = path.join(uploadDir, subfolder, publicId);
      if (fs.existsSync(filePath)) {
        await fs.promises.unlink(filePath);
      }
    } catch (err) {
      console.warn(`[StorageService] Failed to delete local file ${publicId}:`, err.message);
    }
  }

  return {
    uploadFile,
    deleteFile,
    saveLocalFallback: (opts) => saveLocalFallback({ ...opts, uploadDir })
  };
}

module.exports = {
  createStorageService,
  saveLocalFallback
};
