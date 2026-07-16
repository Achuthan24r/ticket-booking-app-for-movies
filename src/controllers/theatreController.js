const Theatre = require("../models/Theatre");

// Create Theatre
const createTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.create({
      ...req.body,
      owner: req.user._id,
    });

    res.status(201).json({
      success: true,
      message: "Theatre Created Successfully",
      data: theatre,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Theatres
const getAllTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find().populate("owner", "name email");

    res.status(200).json({
      success: true,
      count: theatres.length,
      data: theatres,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Theatre by ID
const getTheatreById = async (req, res) => {
  try {
    const theatre = await Theatre.findById(req.params.id).populate(
      "owner",
      "name email"
    );

    if (!theatre) {
      return res.status(404).json({
        success: false,
        message: "Theatre Not Found",
      });
    }

    res.status(200).json({
      success: true,
      data: theatre,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Theatre
const updateTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!theatre) {
      return res.status(404).json({
        success: false,
        message: "Theatre Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Theatre Updated Successfully",
      data: theatre,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Theatre
const deleteTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);

    if (!theatre) {
      return res.status(404).json({
        success: false,
        message: "Theatre Not Found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Theatre Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createTheatre,
  getAllTheatres,
  getTheatreById,
  updateTheatre,
  deleteTheatre,
};