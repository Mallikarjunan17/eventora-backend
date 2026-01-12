const express = require("express");
const axios = require("axios");
const multer = require("multer");

const auth = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const router = express.Router();
const upload = multer();

/* WORDPRESS CONFIG */
const WP_API = `${process.env.WP_BASE_URL}/wp-json/wp/v2`;

const wpAuthHeader = {
  Authorization:
    "Basic " +
    Buffer.from(
      `${process.env.WP_ADMIN_USERNAME}:${process.env.WP_ADMIN_APP_PASSWORD}`
    ).toString("base64"),
};

/* =========================
   UPDATE EVENT  ✅ THIS FIXES 404
========================= */
router.put("/events/:id", auth, admin, async (req, res) => {
  try {
    console.log("🟢 PUT EVENT HIT:", req.params.id);

    const response = await axios.put(
      `${WP_API}/events/${req.params.id}`,
      req.body,
      { headers: wpAuthHeader }
    );

    res.json(response.data);
  } catch (err) {
    console.error("❌ UPDATE ERROR:", err.response?.data || err.message);
    res.status(500).json({ error: "Event update failed" });
  }
});

/* =========================
   UPLOAD MEDIA
========================= */
router.post(
  "/media",
  auth,
  admin,
  upload.single("file"),
  async (req, res) => {
    try {
      const response = await axios.post(
        `${WP_API}/media`,
        req.file.buffer,
        {
          headers: {
            ...wpAuthHeader,
            "Content-Type": req.file.mimetype,
            "Content-Disposition": `attachment; filename="${req.file.originalname}"`,
          },
        }
      );

      res.json({
        mediaId: response.data.id,
        mediaUrl: response.data.source_url,
      });
    } catch (err) {
      console.error("❌ MEDIA ERROR:", err.response?.data || err.message);
      res.status(500).json({ error: "Media upload failed" });
    }
  }
);

module.exports = router;
