const { ensureDatabaseReady } = require('../utils/dbGuard');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { PaymentStatus, PaymentMode, EventStatus } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Contribution, Event } = database;

class ContributionService {
  /**
   * Submit Member UPI Kanikai Contribution
   * Invariant: Created with PENDING status. Member cannot edit or delete once submitted.
   */
  async submitContribution({ memberId, eventId, amount, paymentProofUrl }) {
    if (!memberId) {
      const err = new Error('Member ID is required.');
      err.status = 401;
      throw err;
    }

    if (!eventId || !/^[a-f\d]{24}$/i.test(String(eventId))) {
      const err = new Error('Please select a valid temple event before submitting your offering.');
      err.status = 400;
      throw err;
    }

    const numericAmount = Number(amount);
    if (isNaN(numericAmount) || numericAmount <= 0) {
      const err = new Error('Contribution amount must be a positive number.');
      err.status = 400;
      throw err;
    }

    if (!paymentProofUrl) {
      const err = new Error('Payment proof screenshot is mandatory.');
      err.status = 400;
      throw err;
    }

    await ensureDatabaseReady();

    // Verify event exists
    const event = await Event.findById(eventId);
    if (!event) {
      const err = new Error('The selected event was not found.');
      err.status = 404;
      throw err;
    }

    const contribution = new Contribution({
      memberId,
      eventId,
      amount: numericAmount,
      paymentMode: PaymentMode.UPI,
      paymentProofUrl,
      status: PaymentStatus.PENDING,
      isOffline: false
    });

    await contribution.save();

    return {
      id: contribution._id.toString(),
      eventId: event._id.toString(),
      eventName: event.title,
      amount: contribution.amount,
      paymentMode: contribution.paymentMode,
      paymentProofUrl: contribution.paymentProofUrl,
      status: contribution.status,
      createdAt: contribution.createdAt
    };
  }

  /**
   * Retrieve Member's Personal Contribution History
   * Includes flag indicating if the related event was cancelled (financial preservation notice)
   */
  async getMyContributionHistory(memberId) {
    const list = await Contribution.find({ memberId })
      .populate('eventId', 'title status cancelledAt')
      .sort({ createdAt: -1 });

    return list.map((item) => {
      const isCancelled = item.eventId?.status === EventStatus.CANCELLED;
      return {
        id: item._id.toString(),
        eventId: item.eventId?._id?.toString() || null,
        eventName: item.eventId?.title || 'Temple General Fund',
        amount: item.amount,
        status: item.status,
        paymentMode: item.paymentMode,
        paymentProofUrl: item.paymentProofUrl,
        isEventCancelled: Boolean(isCancelled),
        createdAt: item.createdAt
      };
    });
  }
}

module.exports = new ContributionService();
