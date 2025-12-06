const express = require("express");
const cors = require("cors");
const path = require("path");
const dotenv = require("dotenv");
const db = require("./config/db");
const serviceProviderRoutes = require("./routes/serviceProviderRoutes");
const providerProfileRoutes = require("./routes/profileRoutes");
const bookingRouter = require("./routes/bookingRoutes");
const planRoutes = require("./routes/planRoutes"); // ✅ require returns router function
const userRouter = require("./routes/user.routes");
const adminRewardsRoutes = require("./routes/adminRewardsroutes");
const serviceRewardRoutes = require("./routes/serviceRewardRoutes");
const paymentRouter = require("./routes/paymentRoutes");
const disputesRouter = require("./routes/disputesRoutes");
const reviewRoutes = require("./routes/reviews");
 // ✅ now it works


dotenv.config();
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.join(process.cwd(), "uploads")));

// APIs
app.use("/api/user",userRouter);
app.use("/api/profile",providerProfileRoutes);
app.use("/api/booking",bookingRouter);
app.use("/api/payment",paymentRouter);
app.use("/api/disputes",disputesRouter);
app.use("/api/reviews", reviewRoutes);
app.use("/api/availability", require("./routes/availabilityRoutes"));
// Test route
app.get("/", (req, res) => {
  res.send("Backend is running ✅");
});

// Check DB connection at startup
(async () => {
  try {
    await db.query("SELECT 1");
    console.log("✅ Database Connected");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
  }
})();

app.use("/api/service-provider", serviceProviderRoutes);
app.use("/api/service-rewards",serviceRewardRoutes);
app.use("/api/plan", planRoutes);
app.use("/api/admin/offers", adminRewardsRoutes);
// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend is running on http://localhost:${PORT}`);
});

const adminRoutes = require("./routes/adminRoutes");

app.use("/api/admin", adminRoutes);
