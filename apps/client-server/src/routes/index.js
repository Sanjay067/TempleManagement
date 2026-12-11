const express = require('express');
const router = express.Router();

const authRoutes = require('./auth.routes');
const memberRoutes = require('./member.routes');
const darshanRoutes = require('./darshan.routes');
const eventRoutes = require('./event.routes');
const galleryRoutes = require('./gallery.routes');
const contributionRoutes = require('./contribution.routes');
const notificationRoutes = require('./notification.routes');

router.use('/auth', authRoutes);
router.use('/members', memberRoutes);
router.use('/darshan', darshanRoutes);
router.use('/events', eventRoutes);
router.use('/gallery', galleryRoutes);
router.use('/contributions', contributionRoutes);
router.use('/notifications', notificationRoutes);

module.exports = router;
