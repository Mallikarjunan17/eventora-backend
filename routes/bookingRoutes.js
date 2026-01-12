const express = require("express");
const Booking = require("../models/Booking");
const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();

/* USER – MY BOOKINGS */
router.get("/my", auth, async (req, res) => {
  const bookings = await Booking.find({ userId: req.user.id })
    .sort({ createdAt: -1 });

  res.json(bookings);
});

/* ADMIN – ALL BOOKINGS */
router.get("/admin/all", auth, admin, async (req, res) => {
  const bookings = await Booking.find()
    .populate("userId", "email")
    .sort({ createdAt: -1 });

  res.json(bookings);
});

/* CREATE BOOKING */
router.post("/", auth, async (req, res) => {
  try {
    const booking = new Booking({
      userId: req.user.id,
      eventId: req.body.eventId,
      eventTitle: req.body.eventTitle,
      eventDate: req.body.eventDate,
      price: req.body.price
    });

    await booking.save();
    res.status(201).json({ message: "Booking confirmed" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
