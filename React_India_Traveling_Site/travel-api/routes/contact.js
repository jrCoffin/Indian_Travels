const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");

// Schema
const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  message: String,
  site: String,
  createdAt: { type: Date, default: Date.now }
},
{
    timestamps: true});

// Model
const Contact = mongoose.model("Contact", contactSchema);

// POST /api/contact
router.post("/", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    const contact = new Contact({ name, email, message });
    await contact.save();
    res.status(200).json({ message: "✅ Your messasge sent successfully " });
  } catch (error) {
    console.error("❌ Error saving contact message:", error);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
