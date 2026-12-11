const asyncHandler = require('../utils/asyncHandler');
const eventService = require('../services/event.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const getEvents = asyncHandler(async (req, res) => {
  const events = await eventService.getEvents({ type: req.query.type });
  res.json(successResponse(events, 'Events retrieved successfully'));
});

const getEventById = asyncHandler(async (req, res) => {
  const event = await eventService.getEventById(req.params.id);
  res.json(successResponse(event, 'Event details retrieved successfully'));
});

const getGallery = asyncHandler(async (req, res) => {
  const albums = await eventService.getGallery();
  res.json(successResponse(albums, 'Gallery retrieved successfully'));
});

module.exports = {
  getEvents,
  getEventById,
  getGallery
};
