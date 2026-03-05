const express = require("express");
const router = express.Router();
const Registration = require("../models/Registration");
const { protect } = require("../middleware/authMiddleware");


// ================= GET MY REGISTERED EVENTS =================
router.get("/my-events", protect, async (req, res) => {
  try {
    const registrations = await Registration.find({
      user: req.user._id,
    }).populate("event");

    // Extract only event details
    const events = registrations.map((reg) => reg.event);

    res.json(events);
  } catch (error) {
    console.error("Fetch My Events Error:", error);
    res.status(500).json({
      message: "Error fetching registered events",
    });
  }
});


// ================= REGISTER EVENT =================
router.post("/:eventId", protect, async (req, res) => {
  try {
    const eventId = req.params.eventId;

    const existingRegistration = await Registration.findOne({
      user: req.user._id,
      event: eventId,
    });

    if (existingRegistration) {
      return res.status(400).json({
        message: "You are already registered for this event",
      });
    }

    await Registration.create({
      user: req.user._id,
      event: eventId,
    });

    res.status(201).json({
      message: "Registered successfully",
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({
      message: "Server error during registration",
    });
  }
});


// ================= CANCEL REGISTRATION =================
router.delete("/:eventId", protect, async (req, res) => {
  try {
    const eventId = req.params.eventId;

    const deleted = await Registration.findOneAndDelete({
      user: req.user._id,
      event: eventId,
    });

    if (!deleted) {
      return res.status(404).json({
        message: "Registration not found",
      });
    }

    res.json({
      message: "Registration cancelled",
    });
  } catch (error) {
    console.error("Cancel Error:", error);
    res.status(500).json({
      message: "Server error while cancelling",
    });
  }
});

module.exports = router;