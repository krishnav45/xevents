const express = require("express");
const router = express.Router();
const User = require("../models/User");
const { protect } = require("../middleware/authMiddleware");

// Middleware to check admin
const isAdmin = (req, res, next) => {
  if (req.user.role !== "Admin") {
    return res.status(403).json({ message: "Not authorized" });
  }
  next();
};

// 1️⃣ Get all organizer requests
router.get("/organizer-requests", protect, isAdmin, async (req, res) => {
  const users = await User.find({ organizerRequest: true });
  res.status(200).json(users);
});

// 2️⃣ Approve organizer request
router.put("/users/:id/approve-organizer", protect, isAdmin, async (req, res) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  user.role = "Organizer";
  user.organizerRequest = false;
  await user.save();

  res.status(200).json({ message: "User approved as Organizer" });
});

module.exports = router;