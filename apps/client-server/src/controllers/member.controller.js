const asyncHandler = require('../utils/asyncHandler');
const memberService = require('../services/member.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const getProfile = asyncHandler(async (req, res) => {
  const profile = await memberService.getProfile(req.member._id);
  res.json(successResponse(profile, 'Profile retrieved successfully'));
});

const updateProfile = asyncHandler(async (req, res) => {
  const updated = await memberService.updateProfile(req.member._id, req.body);
  res.json(successResponse(updated, 'Profile updated successfully'));
});

const deleteAccount = asyncHandler(async (req, res) => {
  const result = await memberService.deleteAccount(req.member._id);
  res.json(successResponse(result, result.message));
});

module.exports = {
  getProfile,
  updateProfile,
  deleteAccount
};
