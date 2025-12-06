const { clientBookingPayment } = require('../controllers/paymentController');

const paymentRouter = require('express').Router();

paymentRouter.post('/process/client-booking',clientBookingPayment);

module.exports = paymentRouter;