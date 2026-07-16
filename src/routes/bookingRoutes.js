const express = require("express");
const router = express.Router();

const {
  createBooking,
  getMyBookings,
  cancelBooking,
} = require("../controllers/bookingController");

const protect = require("../middleware/authMiddleware");

// Create Booking
router.post("/", protect, createBooking);

// Get Logged-in User Bookings
router.get("/my-bookings", protect, getMyBookings);

// Cancel Booking
router.put("/cancel/:id", protect, cancelBooking);

module.exports = router;