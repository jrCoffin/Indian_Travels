const express = require("express");
const router = express.Router();
const Booking = require("../models/Booking");

// POST route for booking
router.post("/book", async (req, res) => {
    try {
      const booking = new Booking(req.body);
      await booking.save();
      res.status(200).json({ message: "Booking saved successfully!" });
    } catch (err) {
      console.error("Booking error:", err);
      res.status(500).json({ error: "Failed to save booking." });
    }
  });

module.exports = router;
