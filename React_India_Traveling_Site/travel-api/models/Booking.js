const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
  destination: String, // Optional: track where the booking is for
  site: String,
}, { timestamps: true });

module.exports = mongoose.model("Booking", bookingSchema);
