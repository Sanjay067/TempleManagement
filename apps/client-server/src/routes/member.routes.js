const express = require('express');
const router = express.Router();

const { requireMemberAuth } = require('../middlewares/auth.middleware');
const { handleAvatarUpload } = require('../middlewares/upload.middleware');
const memberController = require('../controllers/member.controller');

// All member endpoints require authentication & active status
router.use(requireMemberAuth);

router.get('/me', memberController.getProfile);
router.put('/me', handleAvatarUpload, memberController.updateProfile);
router.delete('/me', memberController.deleteAccount);

module.exports = router;
