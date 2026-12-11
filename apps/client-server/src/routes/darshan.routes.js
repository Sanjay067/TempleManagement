const express = require('express');
const router = express.Router();

const { optionalMemberAuth } = require('../middlewares/auth.middleware');
const { cacheMiddleware } = require('../middlewares/cache.middleware');
const darshanController = require('../controllers/darshan.controller');

// Darshan feed: accessible publicly or with member personalization, cached for 60s
router.get('/feed', optionalMemberAuth, cacheMiddleware(60), darshanController.getDarshanFeed);

module.exports = router;
