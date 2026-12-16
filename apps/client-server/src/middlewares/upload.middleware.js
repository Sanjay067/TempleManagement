const multer = require('multer');
const { MAX_UPLOAD_SIZE_BYTES, ALLOWED_IMAGE_MIMES } = require('../constants');
const storageService = require('../services/storage.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

// In-memory storage buffers the file for streaming to Cloudinary or disk
const memoryStorage = multer.memoryStorage();

// File validation filter
const fileFilter = (req, file, cb) => {
  if (ALLOWED_IMAGE_MIMES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(
      new Error(`Unsupported file type: ${file.mimetype}. Allowed types: ${ALLOWED_IMAGE_MIMES.join(', ')}`),
      false
    );
  }
};

const upload = multer({
  storage: memoryStorage,
  limits: {
    fileSize: MAX_UPLOAD_SIZE_BYTES
  },
  fileFilter
});

/**
 * Middleware handling single proof upload with field fallback.
 * Streams buffer to Cloudinary CDN or saves to disk fallback.
 */
function handleProofUpload(req, res, next) {
  const single = upload.single('paymentProof');
  single(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json(
          errorResponse(ErrorCode.VALIDATION_ERROR, `File size exceeds the limit of ${MAX_UPLOAD_SIZE_BYTES / (1024 * 1024)}MB`)
        );
      }
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    } else if (err) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    }

    // If file was uploaded in multipart form, stream to Cloudinary or local disk
    if (req.file && req.file.buffer) {
      try {
        const uploadResult = await storageService.uploadFile({
          buffer: req.file.buffer,
          originalname: req.file.originalname,
          mimetype: req.file.mimetype,
          folder: 'temple/contributions/proofs'
        });
        req.body.paymentProofUrl = uploadResult.secure_url;
      } catch (uploadErr) {
        return res.status(500).json(
          errorResponse(ErrorCode.INTERNAL_ERROR, `Failed to process payment proof upload: ${uploadErr.message}`)
        );
      }
    }
    next();
  });
}

/**
 * Middleware handling avatar / profile photo upload.
 */
function handleAvatarUpload(req, res, next) {
  const single = upload.fields([
    { name: 'avatar', maxCount: 1 },
    { name: 'profilePhoto', maxCount: 1 }
  ]);

  single(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json(
          errorResponse(ErrorCode.VALIDATION_ERROR, `File size exceeds the limit of ${MAX_UPLOAD_SIZE_BYTES / (1024 * 1024)}MB`)
        );
      }
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    } else if (err) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    }

    const file = (req.files && (req.files.avatar?.[0] || req.files.profilePhoto?.[0])) || req.file;
    if (file && file.buffer) {
      try {
        const uploadResult = await storageService.uploadFile({
          buffer: file.buffer,
          originalname: file.originalname,
          mimetype: file.mimetype,
          folder: 'temple/members/avatars'
        });
        req.body.profilePhotoUrl = uploadResult.secure_url;
      } catch (uploadErr) {
        return res.status(500).json(
          errorResponse(ErrorCode.INTERNAL_ERROR, `Failed to process avatar upload: ${uploadErr.message}`)
        );
      }
    }
    next();
  });
}

module.exports = {
  upload,
  handleProofUpload,
  handleAvatarUpload
};
