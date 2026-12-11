const express = require('express');
const router = express.Router();

const { requireMemberAuth } = require('../middlewares/auth.middleware');
const notificationController = require('../controllers/notification.controller');

// All notification routes require authenticated member
router.use(requireMemberAuth);

router.get('/', notificationController.getMemberNotifications);

module.exports = router;
