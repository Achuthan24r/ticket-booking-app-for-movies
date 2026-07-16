const express = require("express");
const router = express.Router();

const {
  createShow,
  getAllShows,
  getShowById,
  updateShow,
  deleteShow,
} = require("../controllers/showController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

router.post("/", protect, admin, createShow);
router.get("/", getAllShows);
router.get("/:id", getShowById);
router.put("/:id", protect, admin, updateShow);
router.delete("/:id", protect, admin, deleteShow);

module.exports = router;