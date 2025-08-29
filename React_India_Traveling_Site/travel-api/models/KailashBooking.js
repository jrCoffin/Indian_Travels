const mongoose = require("mongoose");

const KailashBookingSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  date: String,
  site: String,
},
{
  timestamps: true,
}
);

module.exports = mongoose.model("KailashBooking", KailashBookingSchema);
