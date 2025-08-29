const express = require("express");
const router = express.Router();
const KailashBooking = require("../models/kailashBooking"); // ✅ Ensure this matches your actual model path

// POST /api/kailash/book
router.post("/book", async (req, res) => {
  try {
    const { name, email, phone, date, site } = req.body;

    // Basic validation
    if (!name || !email || !phone || !date || !site) {
      return res.status(400).json({ error: "All fields are required." });
    }

    const newBooking = new KailashBooking({
      name,
      email,
      phone,
      date,
      site,
    });

    await newBooking.save();

    res.status(201).json({ message: "Kailash booking saved successfully!" });
  } catch (err) {
    console.error("❌ Kailash Booking error:", err);
    res.status(500).json({ error: "Failed to save Kailash booking." });
  }
});

module.exports = router;
