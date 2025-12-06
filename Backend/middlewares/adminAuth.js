const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"] || req.headers["Authorization"];
    if (!authHeader) return res.status(401).json({ msg: "No token provided" });
    const token = authHeader.split(" ")[1];
    if (!token) return res.status(401).json({ msg: "Invalid token format" });

    const payload = jwt.verify(token, process.env.JWT_SECRET || "secret_key");
    // Add admin info to request
    req.admin = payload;
    next();
  } catch (err) {
    console.error("Admin auth error:", err.message);
    res.status(401).json({ msg: "Invalid or expired token" });
  }
};
