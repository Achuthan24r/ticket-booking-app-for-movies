const Booking = require("../models/Booking");
const Show = require("../models/Show");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { show, seats } = req.body;

    const showData = await Show.findById(show);

    if (!showData) {
      return res.status(404).json({
        success: false,
        message: "Show Not Found",
      });
    }

    // Get already booked seats
    const bookedTickets = await Booking.find({
      show,
      bookingStatus: "Booked",
    });

    const bookedSeats = bookedTickets.flatMap(ticket => ticket.seats);

    const alreadyBooked = seats.filter(seat =>
      bookedSeats.includes(seat)
    );

    if (alreadyBooked.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Seats already booked: ${alreadyBooked.join(", ")}`,
      });
    }

    if (showData.availableSeats < seats.length) {
      return res.status(400).json({
        success: false,
        message: "Not enough seats available",
      });
    }

    const totalAmount = showData.ticketPrice * seats.length;

    const booking = await Booking.create({
      user: req.user._id,
      show,
      seats,
      totalAmount,
    });

    showData.availableSeats -= seats.length;
    await showData.save();

    res.status(201).json({
      success: true,
      message: "Booking Successful",
      data: booking,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get My Bookings
const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: "show",
        populate: [
          { path: "movie", select: "title poster" },
          { path: "theatre", select: "name city" },
          { path: "screen", select: "name" },
        ],
      });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Cancel Booking
const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking Not Found",
      });
    }

    const show = await Show.findById(booking.show);

    if (show) {
      show.availableSeats += booking.seats.length;
      await show.save();
    }

    booking.bookingStatus = "Cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking Cancelled Successfully",
      data: booking,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  cancelBooking,
};