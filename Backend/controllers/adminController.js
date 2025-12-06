const prisma = require("../prisma/prisma"); // Initialize Prisma Client
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// Admin login - using Prisma to find the admin by email.
exports.adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ msg: "Email and password required" });

    // 1. Find admin using Prisma's findUnique method
    const admin = await prisma.admin.findUnique({
      where: { email },
    });

    if (!admin) return res.status(401).json({ msg: "Invalid credentials" });

    // 2. Compare password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

    // 3. Generate JWT
    const token = jwt.sign(
      { id: admin.id, role: admin.role }, 
      process.env.JWT_SECRET || "secret_key", 
      { expiresIn: "4h" }
    );

    // 4. Respond with token and admin details
    res.json({
      msg: "Admin login successful",
      token,
      admin: { 
        id: admin.id, 
        fullname: admin.fullname, 
        email: admin.email, 
        role: admin.role 
      }
    });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ msg: "Something went wrong" });
  }
};

// Example protected endpoint to fetch stats (Total users, providers, active bookings, earnings).
// NOTE: This assumes corresponding Prisma models (User, ServiceProvider, Booking, Transaction) exist 
// in your schema to calculate the dashboard statistics.
exports.getDashboardStats = async (req, res) => {
  try {
    // 1. Get counts for total users and providers
    // We use .catch(() => 0) to ensure the response defaults to 0 if the model or table is empty/missing.
    const total_users = await prisma.user.count().catch(() => 0);
    const total_providers = await prisma.serviceprovider.count().catch(() => 0);
    
    // 2. Get count of active bookings
    const active_bookings = await prisma.booking.count({
      where: { 
        status: "active" // Assuming 'status' is a field in the Booking model
      }
    }).catch(() => 0);
    
    // 3. Get total earnings (sum of 'amount')
    const total_earnings_result = await prisma.transaction.aggregate({
      _sum: {
        amount: true,
      },
    });

    const total_earnings = total_earnings_result._sum.amount || 0;

    res.json({ total_users, total_providers, active_bookings, total_earnings });
  } catch (err) {
    console.error("Get stats error:", err);
    res.status(500).json({ msg: "Cannot fetch stats. Ensure all necessary Prisma models (User, ServiceProvider, Booking, Transaction) are defined." });
  }
};

exports.getAllClients = async (req,res) => {
  try {
    const clients = await prisma.client.findMany({select: {
      id: true,
      name: true,
      email: true,
      phone: true,
      address2: true,
      createdAt: true
    }});
    return res.status(200).json({ success: true, data: clients });
  } catch (error) {
    console.error("Get all clients error:", error);
    return res.status(500).json({ msg: "Cannot fetch clients" });
  }
} 

