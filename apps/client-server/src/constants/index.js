/**
 * Constants for Member API Server (Sree Bathira Kaali Amman Kovil)
 */

module.exports = {
  TEMPLE_NAME: 'Sree Bathira Kaali Amman Kovil',
  BENEFICIARY_NAME: 'Sree Bathira Kaali Amman Kovil Trust',
  
  // Security & Token Expirations
  EMAIL_VERIFICATION_EXPIRY_MS: 24 * 60 * 60 * 1000, // 24 hours
  PASSWORD_RESET_EXPIRY_MS: 60 * 60 * 1000,         // 1 hour
  
  // File Upload Constraints
  MAX_UPLOAD_SIZE_BYTES: 5 * 1024 * 1024, // 5 MB
  ALLOWED_IMAGE_MIMES: ['image/jpeg', 'image/png', 'image/webp'],
  
  // Darshan Feed Rules
  CANCELLED_EVENT_VISIBILITY_MS: 24 * 60 * 60 * 1000, // 24 hours
};
