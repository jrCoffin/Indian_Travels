const express = require("express");
const router = express.Router();
const GoaBooking = require("../models/GoaBooking");

router.post("/book", async (req, res) => {
  try {
    const booking = new GoaBooking(req.body);
    await booking.save();
    res.status(200).json({ message: "Goa booking saved successfully!" });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ error: "Failed to save booking." });
  }
});

module.exports = router;
