const { ensureDatabaseReady } = require('../utils/dbGuard');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { EventStatus } = contracts;

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../../packages/database');
}
const { Event } = database;

class EventService {
  serializeEvent(evt, now = new Date()) {
    const isExpired = evt.expiryTime && new Date(evt.expiryTime) < now;
    const effectiveStatus =
      evt.status === EventStatus.UPCOMING && isExpired ? EventStatus.PAST : evt.status;

    return {
      id: evt._id.toString(),
      title: evt.title,
      description: evt.description,
      eventDateTime: evt.eventDateTime,
      expiryTime: evt.expiryTime,
      images: evt.images?.length ? evt.images : ['/images/default-temple-banner.jpg'],
      isContributionRequired: Boolean(evt.isContributionRequired),
      status: effectiveStatus,
      isPast: effectiveStatus === EventStatus.PAST,
      cancelledAt: evt.cancelledAt
    };
  }

  /**
   * List Events (upcoming or past)
   * @param {object} filter
   * @param {'upcoming' | 'past' | 'all'} filter.type
   */
  async getEvents({ type = 'upcoming' } = {}) {
    const isDbReady = await ensureDatabaseReady();
    if (!isDbReady) {
      return [
        {
          id: 'evt_shivaratri_2026',
          title: 'Maha Shivaratri Mahotsavam 2026',
          description: 'Annual sacred night ritual with four yamam abhishekam.',
          eventDateTime: new Date('2026-11-17T18:00:00Z'),
          expiryTime: new Date('2026-11-18T06:00:00Z'),
          images: ['/images/event-shivaratri.jpg'],
          isContributionRequired: true,
          status: EventStatus.UPCOMING,
          cancelledAt: null
        }
      ];
    }

    const now = new Date();

    // Auto-transition expired UPCOMING events to PAST
    await Event.updateMany(
      { status: EventStatus.UPCOMING, expiryTime: { $lt: now } },
      { $set: { status: EventStatus.PAST } }
    );

    let query = {};
    let sort = { eventDateTime: 1 };

    if (type === 'past') {
      query = {
        $or: [
          { status: EventStatus.PAST },
          { expiryTime: { $lt: now } }
        ]
      };
      sort = { eventDateTime: -1 };
    } else if (type === 'upcoming') {
      query = {
        status: EventStatus.UPCOMING,
        expiryTime: { $gte: now }
      };
      sort = { eventDateTime: 1 };
    }

    const events = await Event.find(query).sort(sort);
    return events.map((evt) => this.serializeEvent(evt, now));
  }

  /**
   * Get single event by ID
   */
  async getEventById(eventId) {
    const isDbReady = await ensureDatabaseReady();
    if (!isDbReady) {
      return {
        id: eventId,
        title: 'Maha Shivaratri Mahotsavam 2026',
        description: 'Annual sacred night ritual with four yamam abhishekam.',
        eventDateTime: new Date('2026-11-17T18:00:00Z'),
        expiryTime: new Date('2026-11-18T06:00:00Z'),
        images: ['/images/event-shivaratri.jpg'],
        isContributionRequired: true,
        status: EventStatus.UPCOMING,
        cancelledAt: null
      };
    }

    const evt = await Event.findById(eventId);
    if (!evt) {
      const err = new Error('Event not found.');
      err.status = 404;
      throw err;
    }

    return this.serializeEvent(evt);
  }

  /**
   * Get Gallery Albums
   */
  async getGallery() {
    const isDbReady = await ensureDatabaseReady();
    if (!isDbReady) {
      return [
        {
          id: 'gal_rathotsavam',
          title: 'Maha Rathotsavam (Chariot Procession)',
          date: new Date('2026-03-15'),
          images: ['/images/default-temple-banner.jpg']
        },
        {
          id: 'gal_navaratri',
          title: 'Navaratri Alankaram & Deeparadhana',
          date: new Date('2026-10-10'),
          images: ['/images/default-temple-banner.jpg']
        }
      ];
    }

    const eventsWithImages = await Event.find({
      'images.0': { $exists: true }
    }).sort({ eventDateTime: -1 });

    if (eventsWithImages.length > 0) {
      return eventsWithImages.map((evt) => ({
        id: evt._id.toString(),
        title: evt.title,
        date: evt.eventDateTime,
        images: evt.images
      }));
    }

    // Default temple gallery albums
    return [
      {
        id: 'gal_rathotsavam',
        title: 'Maha Rathotsavam (Chariot Procession)',
        date: new Date('2026-03-15'),
        images: ['/images/default-temple-banner.jpg']
      },
      {
        id: 'gal_navaratri',
        title: 'Navaratri Alankaram & Deeparadhana',
        date: new Date('2026-10-10'),
        images: ['/images/default-temple-banner.jpg']
      }
    ];
  }
}

module.exports = new EventService();
