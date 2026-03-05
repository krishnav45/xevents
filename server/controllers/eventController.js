const Event = require("../models/Event");

// @desc   Get events based on role
// @route  GET /api/events/my-events
// @access Protected
const getMyEvents = async (req, res) => {
  try {
    let events;

    // If Admin → show all events
    if (req.user.role === "Admin") {
      events = await Event.find().sort({ createdAt: -1 });
    } 
    // If Organizer → show only their events
    else if (req.user.role === "Organizer") {
      events = await Event.find({
        organizer: req.user._id
      }).sort({ createdAt: -1 });
    } 
    else {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getMyEvents,
};