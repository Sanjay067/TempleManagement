const multer = require('multer');
const storageService = require('../services/storage.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { errorResponse, ErrorCode } = contracts;

const MAX_UPLOAD_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_IMAGE_MIMES = ['image/jpeg', 'image/png', 'image/webp'];

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_SIZE_BYTES,
    files: 5
  },
  fileFilter: (req, file, cb) => {
    if (ALLOWED_IMAGE_MIMES.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(
        new Error(`Unsupported file type: ${file.mimetype}. Allowed types: ${ALLOWED_IMAGE_MIMES.join(', ')}`),
        false
      );
    }
  }
});

/**
 * Middleware handling up to 5 event banner images uploaded via multipart field `images`.
 */
function handleEventImagesUpload(req, res, next) {
  const multi = upload.array('images', 5);
  multi(req, res, async (err) => {
    if (err instanceof multer.MulterError) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        return res.status(400).json(
          errorResponse(ErrorCode.VALIDATION_ERROR, 'Each image must be 5MB or smaller.')
        );
      }
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    } else if (err) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, err.message));
    }

    const files = Array.isArray(req.files) ? req.files : [];
    if (files.length === 0) {
      return res.status(400).json(errorResponse(ErrorCode.VALIDATION_ERROR, 'Please select at least one image file.'));
    }

    try {
      const uploads = await Promise.all(
        files.map((file) =>
          storageService.uploadFile({
            buffer: file.buffer,
            originalname: file.originalname,
            mimetype: file.mimetype,
            folder: 'temple/events/banners'
          })
        )
      );

      req.uploadedImages = uploads.map((u) => u.secure_url);
      next();
    } catch (uploadErr) {
      return res.status(500).json(
        errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, `Event image upload failed: ${uploadErr.message}`)
      );
    }
  });
}

module.exports = {
  handleEventImagesUpload
};
