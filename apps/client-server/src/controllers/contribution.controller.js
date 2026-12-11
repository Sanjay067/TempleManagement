const asyncHandler = require('../utils/asyncHandler');
const contributionService = require('../services/contribution.service');

let contracts;
try {
  contracts = require('@temple/contracts');
} catch {
  contracts = require('../../../../packages/contracts');
}
const { successResponse } = contracts;

const submitContribution = asyncHandler(async (req, res) => {
  const result = await contributionService.submitContribution({
    memberId: req.member._id,
    eventId: req.body.eventId,
    amount: req.body.amount,
    paymentProofUrl: req.body.paymentProofUrl
  });

  res.status(201).json(
    successResponse(result, 'Contribution submitted successfully. Awaiting admin verification.')
  );
});

const getMyContributionHistory = asyncHandler(async (req, res) => {
  const history = await contributionService.getMyContributionHistory(req.member._id);
  res.json(successResponse(history, 'Contribution history retrieved successfully'));
});

module.exports = {
  submitContribution,
  getMyContributionHistory
};
