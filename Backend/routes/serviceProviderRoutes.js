// const express = require("express");
// const router = express.Router();
// const {
//   signup,
//   login,
//   googleAuth,
// } = require("../controllers/serviceProviderController");

// // ✅ Service Provider Signup
// router.post("/signup", signup);

// // ✅ Service Provider Login
// router.post("/login", login);

// // ✅ Google Authentication (Signup/Login)
// router.post("/google-auth", googleAuth);

// module.exports = router;

// routes/serviceProviderRoutes.js

const express = require("express");
const router = express.Router();

const {
  signup,
  login,
  googleAuth,
  getAllServiceProviders,
  approveProvider,
  rejectProvider,
  blockProvider,
  unblockProvider,
  getServiceProviderPage,
} = require("../controllers/serviceProviderController");

/**
 * ============================================================
 * SERVICE PROVIDER ROUTES
 * ============================================================
 */

/** 🔹 AUTHENTICATION ROUTES */
router.post("/signup",signup);           // Manual signup
router.post("/login", login);             // Manual login
router.post("/google-auth", googleAuth);  // Google login/signup

/** 🔹 ADMIN ROUTES */
router.get("/all", getAllServiceProviders); // Get all providers (admin dashboard)
router.get("/:business_name", getServiceProviderPage)

/** 🔹 ADMIN ACTIONS: APPROVE / REJECT / BLOCK / UNBLOCK */
router.put("/:id/approve", approveProvider);
router.put("/:id/reject", rejectProvider);
router.put("/:id/block", blockProvider);
router.put("/:id/unblock", unblockProvider);

module.exports = router;




