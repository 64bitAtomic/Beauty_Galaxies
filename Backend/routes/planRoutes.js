const express = require("express");
const router = express.Router();
const planController = require("../controllers/planController");
const authServiceProvider = require("../middlewares/authServiceProvider");

// Middleware to simulate serviceProvider from token/localStorage (for demo)
router.use((req, res, next) => {
  // In production, decode JWT token to get req.user
  const user = req.headers["x-user"] ? JSON.parse(req.headers["x-user"]) : null;
  req.user = user;
  next();
});

router.post("/buy",authServiceProvider, planController.buyPlan);
router.get("/history",authServiceProvider, planController.getPlanHistory);
router.post("/renew", planController.renewPlan);
router.post("/cancel/:id", planController.cancelPlan);
// router.post("/payfort/initiate", planController.initiatePayfort);
// router.post("/payfort/callback", planController.payfortCallback);


module.exports = router;