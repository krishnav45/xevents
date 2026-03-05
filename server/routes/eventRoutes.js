const express = require("express");
const router = express.Router();
const Event = require("../models/Event");
const { protect } = require("../middleware/authMiddleware");

const multer = require("multer");
const path = require("path");

// ================= MULTER CONFIG =================
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// ================= CREATE EVENT =================
router.post("/", protect, upload.single("image"), async (req, res) => {
  try {
    const event = await Event.create({
      title: req.body.title,
      description: req.body.description,
      startDate: req.body.startDate,
      startTime: req.body.startTime,
      endDate: req.body.endDate,
      endTime: req.body.endTime,
      location: req.body.location,
      image: req.file ? req.file.filename : "",
      organizer: req.user._id,
    });

    res.status(201).json(event);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error creating event" });
  }
});

// ================= GET ALL EVENTS =================
router.get("/", async (req, res) => {
  try {
    const events = await Event.find().sort({ createdAt: -1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: "Error fetching events" });
  }
});

// ================= GET SINGLE EVENT =================
router.get("/:id", async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Not found" });
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Error fetching event" });
  }
});

// ================= UPDATE EVENT =================
router.put("/:id", protect, upload.single("image"), async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Not found" });

    event.title = req.body.title;
    event.description = req.body.description;
    event.startDate = req.body.startDate;
    event.startTime = req.body.startTime;
    event.endDate = req.body.endDate;
    event.endTime = req.body.endTime;
    event.location = req.body.location;

    if (req.file) {
      event.image = req.file.filename;
    }

    await event.save();

    res.json(event);
  } catch (error) {
    res.status(500).json({ message: "Error updating event" });
  }
});

// ================= DELETE EVENT =================
router.delete("/:id", protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: "Not found" });

    await event.deleteOne();

    res.json({ message: "Event deleted" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting event" });
  }
});

module.exports = router;