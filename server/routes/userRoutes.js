const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

// ✅ GET LOGGED IN USER PROFILE
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Request organizer
router.put("/request-organizer", protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.organizerRequest = true;
  await user.save();

  res.json({ message: "Organizer request submitted successfully" });
});

// Update profile
router.put("/profile", protect, async (req, res) => {
  const user = await User.findById(req.user._id);
  user.name = req.body.name || user.name;
  await user.save();

  res.json({ name: user.name });
});

module.exports = router;