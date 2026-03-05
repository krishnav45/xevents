const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  avatar: String,
  role: {
    type: String,
    enum: ["Participant", "Organizer", "Admin"],
    default: "Participant"
  },
  organizerRequest: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);