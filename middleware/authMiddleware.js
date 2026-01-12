const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  console.log("🔐 AUTH HEADER:", authHeader); // 👈 TEMP DEBUG

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("✅ JWT DECODED:", decoded); // 👈 TEMP DEBUG

    // IMPORTANT: must match token payload
    req.user = {
      id: decoded.user,
      role: decoded.role,
      name: decoded.name
    };

    next();
  } catch (error) {
    console.error("❌ JWT ERROR:", error.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};
