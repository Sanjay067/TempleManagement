const express = require('express');
const router = express.Router();
const { successResponse, errorResponse, ErrorCode, PaymentStatus, EventStatus } = require('@temple/contracts');
const { Member, Contribution, Event } = require('@temple/database');
const { adminAuthMiddleware } = require('../middlewares/auth.middleware');

// GET /api/v1/admin/dashboard/stats
router.get('/stats', adminAuthMiddleware, async (req, res) => {
  try {
    const [totalMembers, paidAgg, pendingCount, upcomingCount, upcomingEvents] = await Promise.all([
      Member.countDocuments({ isActive: true }),
      Contribution.aggregate([
        { $match: { status: PaymentStatus.PAID } },
        { $group: { _id: null, total: { $sum: '$amount' } } }
      ]),
      Contribution.countDocuments({ status: PaymentStatus.PENDING }),
      Event.countDocuments({ status: EventStatus.UPCOMING }),
      Event.find({ status: EventStatus.UPCOMING })
        .sort({ eventDateTime: 1 })
        .limit(3)
    ]);

    const totalCollected = paidAgg.length > 0 ? paidAgg[0].total : 0;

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
