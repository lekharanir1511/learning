const mongoose = require("mongoose");

const enrolledSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  instructor: {
    type: String,
    required: true
  },
  progress: {
    type: Number,
    default: 0
  },
  lastLesson: {
    type: String
  },
  lastAccessed: {
    type: String
  }
});

module.exports = mongoose.model("EnrolledCourse", enrolledSchema);