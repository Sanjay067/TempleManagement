const asyncHandler = require('../utils/asyncHandler');
const authService = require('../services/auth.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const register = asyncHandler(async (req, res) => {
  const result = await authService.register(req.body);
  res.status(201).json(successResponse(result, result.message));
});

const verifyEmail = asyncHandler(async (req, res) => {
  const token = req.body?.token || req.query?.token;
  const result = await authService.verifyEmail(token);
  res.json(successResponse(result, result.message));
});

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const result = await authService.login(email, password);
  res.json(successResponse(result, 'Login successful'));
});

const googleLogin = asyncHandler(async (req, res) => {
  const { idToken } = req.body || {};
  const result = await authService.googleLogin(idToken);
  const message =
    result.status === 'AUTHENTICATED'
      ? 'Google sign-in successful'
      : 'Complete your devotee profile to finish sign-in';
  res.json(successResponse(result, message));
});

const completeGoogleOnboarding = asyncHandler(async (req, res) => {
  const result = await authService.completeGoogleOnboarding(req.body);
  res.status(201).json(successResponse(result, 'Account created and signed in via Google'));
});

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;
  const result = await authService.forgotPassword(email);
  res.json(successResponse(result, result.message));
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body;
  const result = await authService.resetPassword(token, newPassword);
  res.json(successResponse(result, result.message));
});

module.exports = {
  register,
  verifyEmail,
  login,
  googleLogin,
  completeGoogleOnboarding,
  forgotPassword,
  resetPassword
};
