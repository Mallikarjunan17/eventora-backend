const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

/* =========================
   MIDDLEWARE
========================= */
app.use(cors());
app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://eventora.vercel.app" // frontend URL later
  ],
  credentials: true
}));


/* =========================
   ROUTE IMPORTS  ✅ FIXED
========================= */
const authRoutes = require("./routes/authRoutes");   // ✅ REQUIRED
const wpRoutes = require("./routes/wpRoutes");
const wpProxyRoutes = require("./routes/wpProxyRoutes");
const bookingRoutes = require("./routes/bookingRoutes");

/* =========================
   ROUTES
========================= */
app.use("/api/auth", authRoutes);      // ✅ LOGIN / REGISTER
app.use("/api/wp", wpRoutes);          // WP create/update events
app.use("/api/wp", wpProxyRoutes);     // WP proxy (media, fetch)
app.use("/api/bookings", bookingRoutes);

/* =========================
   DATABASE
========================= */
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ Mongo error:", err));

/* =========================
   SERVER
========================= */
const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
