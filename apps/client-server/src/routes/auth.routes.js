const express = require('express');
const router = express.Router();

let shared;
try {
  shared = require('@temple/shared');
} catch {
  shared = require('../../../../packages/shared');
}
const { validateRegistration, validateGoogleOnboarding } = shared;

const { validateRequest } = require('../middlewares/validate.middleware');
const authController = require('../controllers/auth.controller');

router.post('/register', validateRequest(validateRegistration), authController.register);
router.post('/verify-email', authController.verifyEmail);
router.post('/login', authController.login);
router.post('/google', authController.googleLogin);
router.post('/google/complete', validateRequest(validateGoogleOnboarding), authController.completeGoogleOnboarding);
router.post('/forgot-password', authController.forgotPassword);
router.post('/reset-password', authController.resetPassword);

module.exports = router;
