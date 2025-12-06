const express = require("express");
const router = express.Router();
const { adminLogin, getDashboardStats, getAllClients } = require("../controllers/adminController");
const adminAuth = require("../middlewares/adminAuth");

router.post("/login", adminLogin);

// protected example route to fetch admin dashboard stats
router.get("/stats", adminAuth, getDashboardStats);
router.get("/clients", adminAuth, getAllClients);
module.exports = router;
