const asyncHandler = require('../utils/asyncHandler');
const darshanService = require('../services/darshan.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const getDarshanFeed = asyncHandler(async (req, res) => {
  const feed = await darshanService.getDarshanFeed(req.member);
  res.json(successResponse(feed, 'Darshan feed retrieved successfully'));
});

module.exports = {
  getDarshanFeed
};
