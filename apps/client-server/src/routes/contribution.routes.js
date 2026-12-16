const express = require('express');
const router = express.Router();

let shared;
try {
  shared = require('@temple/shared');
} catch {
  shared = require('../../../../packages/shared');
}
const { validateContributionSubmission } = shared;

const { requireMemberAuth } = require('../middlewares/auth.middleware');
const { handleProofUpload } = require('../middlewares/upload.middleware');
const { validateRequest } = require('../middlewares/validate.middleware');
const contributionController = require('../controllers/contribution.controller');

// All contribution routes require authenticated member
router.use(requireMemberAuth);

router.post(
  '/',
  handleProofUpload,
  validateRequest(validateContributionSubmission),
  contributionController.submitContribution
);

router.get('/my-history', contributionController.getMyContributionHistory);

module.exports = router;
