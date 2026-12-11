const express = require('express');
const router = express.Router();
const { successResponse, errorResponse, ErrorCode, PaymentStatus, EventStatus } = require('@temple/contracts');
const { Member, Contribution, Event, isDatabaseConnected } = require('@temple/database');
const { adminAuthMiddleware } = require('../middlewares/auth.middleware');
const { fallbackStore } = require('../services/fallbackStore');

// GET /api/v1/admin/dashboard/stats
router.get('/stats', adminAuthMiddleware, async (req, res) => {
  try {
    let totalMembers = 0;
    let totalCollected = 0;
    let pendingCount = 0;
    let upcomingCount = 0;
    let upcomingEvents = [];

    if (isDatabaseConnected()) {
      totalMembers = await Member.countDocuments({ isActive: true });
      const paidAgg = await Contribution.aggregate([
        { $match: { status: PaymentStatus.PAID } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]);
      totalCollected = paidAgg.length > 0 ? paidAgg[0].total : 0;
      pendingCount = await Contribution.countDocuments({ status: PaymentStatus.PENDING });
      upcomingCount = await Event.countDocuments({ status: EventStatus.UPCOMING });
      upcomingEvents = await Event.find({ status: EventStatus.UPCOMING })
        .sort({ eventDateTime: 1 })
        .limit(3);
    } else {
      // Immediate fallback stats when running without live MongoDB
      totalMembers = fallbackStore.members.filter(m => m.isActive).length;
      totalCollected = fallbackStore.contributions
        .filter(c => c.status === PaymentStatus.PAID)
        .reduce((sum, c) => sum + Number(c.amount || 0), 0);
      pendingCount = fallbackStore.contributions.filter(c => c.status === PaymentStatus.PENDING).length;
      const upcoming = fallbackStore.events
        .filter(e => e.status === EventStatus.UPCOMING)
        .sort((a, b) => new Date(a.eventDateTime) - new Date(b.eventDateTime));
      upcomingCount = upcoming.length;
      upcomingEvents = upcoming.slice(0, 3);
    }

    return res.json(successResponse({
      totalRegisteredMembers: totalMembers,
      totalContributionsCollected: totalCollected,
      pendingVerificationsCount: pendingCount,
      upcomingEventsCount: upcomingCount,
      upcomingEvents
    }));
  } catch (error) {
    return res.status(500).json(errorResponse(ErrorCode.INTERNAL_SERVER_ERROR, error.message));
  }
});

module.exports = router;

