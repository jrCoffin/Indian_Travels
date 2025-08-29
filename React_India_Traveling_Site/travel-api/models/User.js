// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  signupAt: { type: Date, default:Date.now }, // Auto-set on creation
  lastLoginAt: { type: Date } // Set on successful Login
});

module.exports = mongoose.model("User", userSchema);
