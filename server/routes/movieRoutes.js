const express = require("express");

const router = express.Router();

const {
    createMovie,
    getMovies,
} = require("../controllers/movieController");

const {
    protect,
    authorize,
} = require("../middleware/authMiddleware");

// Customer/Admin
router.get("/", getMovies);

// Admin only
router.post("/", protect, authorize("admin"), createMovie);

module.exports = router;