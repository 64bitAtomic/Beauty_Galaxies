// routes/adminRewardsroutes.js
const express = require("express");
const router = express.Router();
const controller = require("../controllers/adminRewardsController");

// OPTIONAL: attach your admin auth middleware here, e.g. adminAuth
// const { adminAuth } = require("../middleware/auth");

// Create offer (public or private)
router.post("/", /* adminAuth, */ controller.createOffer);

// List offers (query: status=active|inactive|all, visibility=PUBLIC|PRIVATE|ALL)
router.get("/", /* adminAuth, */ controller.listOffers);

// Extend or update an offer
router.patch("/:id/extend", /* adminAuth, */ controller.extendOffer);

// Send private offer to single user (alias for create)
router.post("/send-private", /* adminAuth, */ controller.sendPrivateOffer);

// Delete an offer manually
router.delete("/:id", /* adminAuth, */ controller.deleteOffer);
router.get("preview/:id", controller.getOfferById);


module.exports = router;