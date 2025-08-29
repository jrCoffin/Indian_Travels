const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");

// Utility: Convert Date to 24-hour formatted string (dd/mm/yyyy HH:MM:SS)
const formatTimestamp = (date) => {
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata" // adjust to your preferred timezone
  });
};

// Signup Route
router.post("/signup", async (req, res) => {
  let { username, password } = req.body;

  try {
    username = username.trim();
    const userExists = await User.findOne({ username });
    if (userExists) {
      return res.status(400).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const signupTime = new Date();

    const newUser = new User({
      username,
      password: hashedPassword,
      signupAt: signupTime
    });

    await newUser.save();

    res.status(201).json({
      message: "Signup successful",
      username: newUser.username,
      signupAt: formatTimestamp(signupTime)
    });
  } catch (err) {
    console.error("Signup error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// Login Route
router.post("/login", async (req, res) => {
  let { username, password } = req.body;

  try {
    username = username.trim();

    const user = await User.findOne({ username });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const loginTime = new Date();
    user.lastLoginAt = loginTime;
    await user.save();

    res.status(200).json({
      message: "Login successful",
      username: user.username,
      lastLoginAt: formatTimestamp(loginTime)
    });
  } catch (err) {
    console.error("Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
