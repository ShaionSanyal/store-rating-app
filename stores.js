const express = require('express');
const router = express.Router();
const storeController = require('../controllers/storeController');
const { authenticate, authorize } = require('../middleware/auth');
const { validateRating } = require('../middleware/validate');

router.get('/', authenticate, storeController.getStores);
router.post('/:storeId/rating', authenticate, authorize('user'), validateRating, storeController.submitRating);

module.exports = router;
