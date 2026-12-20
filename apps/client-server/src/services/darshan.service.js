const { TEMPLE_NAME, CANCELLED_EVENT_VISIBILITY_MS } = require('../constants');
const { ensureDatabaseReady } = require('../utils/dbGuard');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { EventStatus, TargetAudience } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Event, Notification, DarshanSettings } = database;

class DarshanService {
  /**
   * Aggregate Darshan Landing Feed
   */
  async getDarshanFeed(member = null) {
    const isDbReady = await ensureDatabaseReady();
    if (!isDbReady) {
      return {
        templeInfo: {
          name: TEMPLE_NAME,
          statusText: 'Sanctorum',
          isOpen: true,
          darshanHoursText: '05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM'
        },
        cancelledNotice: null,
        upcomingEvent: {
          id: 'evt_shivaratri_2026',
          title: 'Maha Shivaratri Mahotsavam 2026',
          subtitle: 'Sacred Temple Gathering',
          dateText: '17 NOV 2026',
          relativeDays: '1 Day Away',
          timeText: '06:00 PM',
          location: 'Main Sanctum Sanctorum',
          description: 'Annual sacred night ritual with four yamam abhishekam.',
          imageUrl: '/images/event-shivaratri.jpg',
          isContributionRequired: true
        },
        broadcasts: [
          {
            id: 'bcast_1',
            title: 'Annadhanam Fund Seva Registration',
            dateBadge: 'TODAY',
            isToday: true,
            message: 'Devotees wishing to sponsor daily Annadhanam may contribute online via UPI.'
          }
        ],
        karyakrams: [
          { id: 'k1', time: '05:30', title: 'Suprabhatham & Viswaroopa Darshan', details: 'Temple doors open • Mangala Vadhyam', tag: 'Morning', tagVariant: 'neutral' },
          { id: 'k2', time: '07:00', title: 'Kaala Sandhi Abhishekam', details: 'Milk, curd, honey, panchamirtham sacred bath', tag: 'Abhishekam', tagVariant: 'primary' },
          { id: 'k3', time: '12:00', title: 'Uchikalam Pooja & Naivedyam', details: 'Maha Deeparadhana before noon sanctum rest', tag: 'Noon', tagVariant: 'neutral' },
          { id: 'k4', time: '18:30', title: 'Sayaratchai / Evening Aarti', details: '108 Deepa Aarathi & Sahasranama Archana', tag: 'Evening', tagVariant: 'primary', isNext: true },
          { id: 'k5', time: '20:30', title: 'Ardha Jama Pooja & Temple Closing', details: 'Sayana seva • Sacred doors close at 09:00 PM', tag: 'Night', tagVariant: 'neutral' }
        ]
      };
    }

    const now = new Date();
    const twentyFourHoursAgo = new Date(Date.now() - CANCELLED_EVENT_VISIBILITY_MS);

    // Auto-transition expired UPCOMING events to PAST
    await Event.updateMany(
      { status: EventStatus.UPCOMING, expiryTime: { $lt: now } },
      { $set: { status: EventStatus.PAST } }
    );

    // 1. Fetch nearest non-expired upcoming event
    let upcomingEventDoc = await Event.findOne({
      status: EventStatus.UPCOMING,
      expiryTime: { $gte: now },
      eventDateTime: { $gte: now }
    }).sort({ eventDateTime: 1 });

    if (!upcomingEventDoc) {
      upcomingEventDoc = await Event.findOne({
        status: EventStatus.UPCOMING,
        expiryTime: { $gte: now }
      }).sort({ eventDateTime: 1 });
    }

    let upcomingEvent = null;
    if (upcomingEventDoc) {
      const diffMs = new Date(upcomingEventDoc.eventDateTime).getTime() - Date.now();
      const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      const relativeDays = diffDays <= 0 ? 'Today' : diffDays === 1 ? '1 Day Away' : `${diffDays} Days Away`;

      upcomingEvent = {
        id: upcomingEventDoc._id.toString(),
        title: upcomingEventDoc.title,
        subtitle: 'Sacred Temple Gathering',
        dateText: new Date(upcomingEventDoc.eventDateTime).toLocaleDateString('en-GB', {
          day: '2-digit',
          month: 'short',
          year: 'numeric'
        }).toUpperCase(),
        relativeDays,
        timeText: new Date(upcomingEventDoc.eventDateTime).toLocaleTimeString('en-US', {
          hour: '2-digit',
          minute: '2-digit'
        }),
        location: 'Main Sanctum Sanctorum',
        description: upcomingEventDoc.description,
        imageUrl: upcomingEventDoc.images?.[0] || '/images/default-temple-banner.jpg',
        isContributionRequired: Boolean(upcomingEventDoc.isContributionRequired)
      };
    }

    // 2. Fetch cancelled event within 24-hour visibility window
    const cancelledDoc = await Event.findOne({
      status: EventStatus.CANCELLED,
      cancelledAt: { $gte: twentyFourHoursAgo }
    }).sort({ cancelledAt: -1 });

    let cancelledNotice = null;
    if (cancelledDoc) {
      cancelledNotice = {
        eventName: cancelledDoc.title,
        reason: 'administrative schedule adjustment or mandapam maintenance',
        message: 'All contributions are preserved in temple records.'
      };
    }

    // 3. Fetch active broadcasts / notifications
    const broadcastDocs = await Notification.find({
      expiryDate: { $gte: now },
      $or: [
        { targetAudience: TargetAudience.ALL },
        ...(member ? [{ targetAudience: TargetAudience.INDIVIDUAL, targetMemberIds: member._id }] : [])
      ]
    })
      .sort({ createdAt: -1 })
      .limit(5);

    const broadcasts = broadcastDocs.map((doc) => {
      const isToday = new Date(doc.createdAt).toDateString() === now.toDateString();
      return {
        id: doc._id.toString(),
        title: doc.title,
        dateBadge: isToday ? 'TODAY' : new Date(doc.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
        isToday,
        message: doc.message
      };
    });

    // 4. Fetch Temple Settings / Karyakrams
    const settingsDoc = await DarshanSettings.findOne().sort({ updatedAt: -1 });

    const templeInfo = {
      name: TEMPLE_NAME,
      statusText: 'Sanctorum',
      isOpen: true,
      darshanHoursText: settingsDoc
        ? `${settingsDoc.openingHours} | ${settingsDoc.closingHours}`
        : '05:00 AM - 12:30 PM | 04:00 PM - 09:00 PM'
    };

    const karyakrams = settingsDoc?.dailyKaryakrams?.length
      ? settingsDoc.dailyKaryakrams.map((k, index) => ({
          id: `k_${index}`,
          time: k.time,
          title: k.title,
          details: k.details || '',
          tag: index === 0 ? 'Morning' : index === settingsDoc.dailyKaryakrams.length - 1 ? 'Night' : 'Pooja',
          tagVariant: index % 2 === 0 ? 'primary' : 'neutral'
        }))
      : [
          { id: 'k1', time: '05:30', title: 'Suprabhatham & Viswaroopa Darshan', details: 'Temple doors open • Mangala Vadhyam', tag: 'Morning', tagVariant: 'neutral' },
          { id: 'k2', time: '07:00', title: 'Kaala Sandhi Abhishekam', details: 'Milk, curd, honey, panchamirtham sacred bath', tag: 'Abhishekam', tagVariant: 'primary' },
          { id: 'k3', time: '12:00', title: 'Uchikalam Pooja & Naivedyam', details: 'Maha Deeparadhana before noon sanctum rest', tag: 'Noon', tagVariant: 'neutral' },
          { id: 'k4', time: '18:30', title: 'Sayaratchai / Evening Aarti', details: '108 Deepa Aarathi & Sahasranama Archana', tag: 'Evening', tagVariant: 'primary', isNext: true },
          { id: 'k5', time: '20:30', title: 'Ardha Jama Pooja & Temple Closing', details: 'Sayana seva • Sacred doors close at 09:00 PM', tag: 'Night', tagVariant: 'neutral' }
        ];

    return {
      templeInfo,
      cancelledNotice,
      upcomingEvent,
      broadcasts,
      karyakrams
    };
  }
}

module.exports = new DarshanService();
