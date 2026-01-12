const User = require("../models/User");

module.exports = async (req, res, next) => {
  try {
    console.log("👤 USER FROM AUTH:", req.user); // 👈 TEMP DEBUG

    const user = await User.findById(req.user.id);

    console.log("🧑 USER FROM DB:", user); // 👈 TEMP DEBUG

    if (!user || user.role !== "admin") {
      return res.status(403).json({ message: "Admin access denied" });
    }

    next();
  } catch (err) {
    console.error("❌ ADMIN CHECK ERROR:", err.message);
    res.status(500).json({ message: "Admin check failed" });
  }
};
