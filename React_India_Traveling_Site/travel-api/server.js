const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const dotnet = require("dotenv")

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log("✅ MongoDB connected"))
.catch(err => console.error("❌ MongoDB connection error:", err));

// Routes
// const kedarnathRoutes = require("./routes/kedarnath");
// app.use("/api/kedarnath", kedarnathRoutes);


// Root Route
app.get("/", (req, res) => {
  res.send("🚀 Travel API is running!");
});

// Booking Route
const bookingRoutes = require("./routes/bookingRoutes");
app.use("/api/kedarnath", bookingRoutes);

const kailashRoute = require("./routes/kailash");
app.use("/api/kailash", kailashRoute); // UseCase of KailashRoute

const goaRoute = require("./routes/goa");
app.use("/api/goa", goaRoute); // UseCase of goaRoute


// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
