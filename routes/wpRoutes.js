const express = require("express");
const axios = require("axios");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

const WP_BASE = "http://localhost:8000/wp-json/wp/v2";
const WP_USERNAME = "eventora_admin";
const WP_APP_PASSWORD = "rgam7Q31EyUIvVDhEwCyxUjm";

const wpAuth = {
  username: WP_USERNAME,
  password: WP_APP_PASSWORD
};

/* ===========================
   GET ALL EVENTS
=========================== */
router.get("/events", async (req, res) => {
  try {
    const response = await axios.get(`${WP_BASE}/events?_embed`);
    res.json(response.data);
  } catch (err) {
    res.status(500).json(err.response?.data || err.message);
  }
});

/* ===========================
   CREATE EVENT ✅ (THIS WAS MISSING)
=========================== */
router.post("/events", auth, async (req, res) => {
  try {
    console.log("🟢 CREATE EVENT HIT");

    const response = await axios.post(
      `${WP_BASE}/events`,
      {
        title: req.body.title,
        content: req.body.content,
        status: "publish",
        acf: req.body.acf
      },
      { auth: wpAuth }
    );

    res.json(response.data);
  } catch (err) {
    console.error("❌ CREATE EVENT FAILED", err.response?.data);
    res.status(500).json(err.response?.data || err.message);
  }
});

/* ===========================
   UPDATE EVENT
=========================== */
router.put("/events/:id", auth, async (req, res) => {
  try {
    console.log("🟢 PUT EVENT HIT:", req.params.id);

    const response = await axios.put(
      `${WP_BASE}/events/${req.params.id}`,
      req.body,
      { auth: wpAuth }
    );

    res.json(response.data);
  } catch (err) {
    console.error("❌ UPDATE EVENT FAILED", err.response?.data);
    res.status(500).json(err.response?.data || err.message);
  }
});

/* ===========================
   DELETE EVENT ✅ FIX
=========================== */
router.delete("/events/:id", auth, async (req, res) => {
  try {
    console.log("🗑 DELETE EVENT:", req.params.id);

    await axios.delete(
      `${WP_BASE}/events/${req.params.id}?force=true`,
      { auth: wpAuth }
    );

    res.json({ success: true });
  } catch (err) {
    console.error("❌ DELETE FAILED", err.response?.data);
    res.status(500).json(err.response?.data || err.message);
  }
});




module.exports = router;
