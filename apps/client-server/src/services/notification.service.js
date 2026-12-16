let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { TargetAudience, PaymentStatus } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Notification, NotificationRead, Contribution } = database;

class NotificationService {
  /**
   * Get Active Notifications applicable to the logged-in Member
   * Automatically marks them as read in NotificationRead model
   */
  async getMemberNotifications(memberId) {
    const now = new Date();

    // Check member's paid status for audience filtering
    const hasPaidContribution = await Contribution.exists({
      memberId,
      status: PaymentStatus.PAID
    });

    // Fetch unexpired notifications
    const allActive = await Notification.find({
      expiryDate: { $gte: now }
    }).sort({ createdAt: -1 });

    // Filter relevant notifications
    const relevant = allActive.filter((n) => {
      if (n.targetAudience === TargetAudience.ALL) return true;
      if (n.targetAudience === TargetAudience.INDIVIDUAL) {
        return n.targetMemberIds?.some((id) => id.toString() === memberId.toString());
      }
      if (n.targetAudience === TargetAudience.PAID) {
        return Boolean(hasPaidContribution);
      }
      if (n.targetAudience === TargetAudience.UNPAID) {
        return !hasPaidContribution;
      }
      return false;
    });

    if (relevant.length === 0) {
      return [];
    }

    const notificationIds = relevant.map((n) => n._id);

    // Fetch existing read records
    const readDocs = await NotificationRead.find({
      memberId,
      notificationId: { $in: notificationIds }
    });
    const readSet = new Set(readDocs.map((r) => r.notificationId.toString()));

    // Auto-mark unread notifications as read
    const unreadIds = notificationIds.filter((id) => !readSet.has(id.toString()));
    if (unreadIds.length > 0) {
      const readInserts = unreadIds.map((nId) => ({
        notificationId: nId,
        memberId,
        readAt: now
      }));
      await NotificationRead.insertMany(readInserts, { ordered: false }).catch(() => {
        // Ignore duplicate key race conditions silently
      });
    }

    return relevant.map((n) => ({
      id: n._id.toString(),
      title: n.title,
      message: n.message,
      targetAudience: n.targetAudience,
      expiryDate: n.expiryDate,
      isRead: true, // Marked read upon viewing
      createdAt: n.createdAt
    }));
  }
}

module.exports = new NotificationService();
