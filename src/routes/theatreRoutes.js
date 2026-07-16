const express = require("express");
const router = express.Router();

const {
  createTheatre,
  getAllTheatres,
  getTheatreById,
  updateTheatre,
  deleteTheatre,
} = require("../controllers/theatreController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Admin Routes
router.post("/", protect, admin, createTheatre);
router.put("/:id", protect, admin, updateTheatre);
router.delete("/:id", protect, admin, deleteTheatre);

// Public Routes
router.get("/", getAllTheatres);
router.get("/:id", getTheatreById);

module.exports = router;