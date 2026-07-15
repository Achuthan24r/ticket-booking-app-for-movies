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


// Admin create theatre
router.post("/", protect, admin, createTheatre);

// Public get theatres
router.get("/", getAllTheatres);

// Public get single theatre
router.get("/:id", getTheatreById);

// Admin update theatre
router.put("/:id", protect, admin, updateTheatre);

// Admin delete theatre
router.delete("/:id", protect, admin, deleteTheatre);


module.exports = router;