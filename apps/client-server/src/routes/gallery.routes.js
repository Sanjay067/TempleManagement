const express = require('express');
const router = express.Router();

const { cacheMiddleware } = require('../middlewares/cache.middleware');
const eventController = require('../controllers/event.controller');

// Gallery albums endpoint, cached for 120s
router.get('/', cacheMiddleware(120), eventController.getGallery);

module.exports = router;
