const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/authRoutes");
const movieRoutes = require("./routes/movieRoutes");
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use("/api/movies", movieRoutes);
app.use("/api/auth", authRoutes);
// Test Route
app.get("/", (req, res) => {
    res.send("🎬 Cinema Booking API is Running...");
});

module.exports = app;