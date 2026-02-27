const mongoose = require("mongoose");

const scheduleSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  time: { type: String, required: true },
  date: { type: String, required: true }
});

module.exports = mongoose.model("Schedule", scheduleSchema);