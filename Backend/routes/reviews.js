// routes/reviews.js
const express = require('express');
const router = express.Router();
const reviews = require('../controllers/reviews'); // assume you have auth middleware

router.post('/', reviews.createReview);
router.get('/', reviews.listReviews);
router.post('/:id/helpful', reviews.markHelpful);
router.get('/summary/:id', reviews.ratingSummary);

module.exports = router;
