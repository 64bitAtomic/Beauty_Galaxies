const bookingRouter = require("express").Router();
const { getServiceProviderBookingPage, getAllServiceProvider, postBookingDetails, getClientBookingDetailsById, getServiceProviderBookingsDetailsById, serviceProviderCancelBooking, serviceProviderCompleteBooking  } = require("../controllers/bookingController");

bookingRouter.get("/all", getAllServiceProvider);
bookingRouter.get("/client/:clientId",getClientBookingDetailsById)
bookingRouter.get("/service-provider/:serviceProviderId",getServiceProviderBookingsDetailsById);
bookingRouter.get("/:business_name", getServiceProviderBookingPage);
bookingRouter.post("/booking-details",postBookingDetails )
bookingRouter.post("/service-provider/cancel-booking",serviceProviderCancelBooking)
bookingRouter.post("/service-provider/complete-booking",serviceProviderCompleteBooking)

module.exports = bookingRouter;