const asyncHandler = require('../utils/asyncHandler');
const notificationService = require('../services/notification.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const getMemberNotifications = asyncHandler(async (req, res) => {
  const notifications = await notificationService.getMemberNotifications(req.member._id);
  res.json(successResponse(notifications, 'Notifications retrieved successfully'));
});

module.exports = {
  getMemberNotifications
};
