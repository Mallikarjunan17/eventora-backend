const express = require("express");
const axios = require("axios");
const multer = require("multer");
const FormData = require("form-data");

const router = express.Router();

/* ----------------------------------
   Multer (memory storage)
---------------------------------- */
const upload = multer({ storage: multer.memoryStorage() });

/* ----------------------------------
   WordPress Config
---------------------------------- */
const WP_URL = "http://localhost:8000";
const WP_USERNAME = "eventora_admin"; // 🔁 your WP admin username
const WP_APP_PASSWORD = "QB0m gRc7 Om0y JiUM ddwx 7xVn"; // 🔁 application password

const BASIC_AUTH = Buffer
  .from(`${WP_USERNAME}:${WP_APP_PASSWORD}`)
  .toString("base64");

/* ----------------------------------
   MEDIA UPLOAD ROUTE
---------------------------------- */
router.post("/media", upload.single("file"), async (req, res) => {
  try {
    console.log("📩 MEDIA ROUTE HIT");

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const form = new FormData();
    form.append("file", req.file.buffer, {
      filename: req.file.originalname,
      contentType: req.file.mimetype,
    });

    const wpRes = await axios.post(
      `${WP_URL}/wp-json/wp/v2/media`,
      form,
      {
        headers: {
          ...form.getHeaders(),
          Authorization: `Basic ${BASIC_AUTH}`,
        },
      }
    );

    console.log("✅ MEDIA UPLOADED:", wpRes.data.id);
    res.json(wpRes.data);

  } catch (err) {
    console.error("❌ WP MEDIA ERROR:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: "Upload failed" });
  }
});

module.exports = router;

