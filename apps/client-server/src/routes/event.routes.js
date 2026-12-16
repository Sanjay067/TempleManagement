const express = require('express');
const router = express.Router();

const { cacheMiddleware } = require('../middlewares/cache.middleware');
const eventController = require('../controllers/event.controller');

// Public read endpoints, cached for 60s
router.get('/', cacheMiddleware(60), eventController.getEvents);
router.get('/:id', cacheMiddleware(60), eventController.getEventById);

module.exports = router;
