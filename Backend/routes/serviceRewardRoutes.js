// routes/serviceRewardRoutes.js

const express = require("express");
const router = express.Router();
const authServiceProvider = require("../middlewares/authServiceProvider");
const serviceRewardController = require("../controllers/serviceRewardsController");

router.get('/test', (req, res) => {
  res.send('✅ Service Reward Routes Working');
});


router.post("/", authServiceProvider, serviceRewardController.createOffer);
router.get("/my-offers", authServiceProvider, serviceRewardController.getMyOffers);
router.put("/:id", authServiceProvider, serviceRewardController.updateOffer);
router.patch("/toggle/:id", authServiceProvider, serviceRewardController.toggleOffer);
router.delete("/:id", authServiceProvider, serviceRewardController.deleteOffer);

module.exports = router;