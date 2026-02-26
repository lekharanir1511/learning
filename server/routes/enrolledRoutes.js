const express = require("express");
const router = express.Router();
const Enrolled = require("../models/Enrolled");

// ✅ Get all enrolled courses
router.get("/", async (req, res) => {
  const courses = await Enrolled.find();
  res.json(courses);
});

// ✅ Add course to My Learning
router.post("/", async (req, res) => {
  const newCourse = new Enrolled(req.body);
  await newCourse.save();
  res.json({ message: "Course Added to My Learning" });
});

// ✅ Mark course as completed
router.put("/:id", async (req, res) => {
  await Enrolled.findByIdAndUpdate(req.params.id, {
    completed: true,
    progress: 100
  });
  res.json({ message: "Course Completed" });
});

module.exports = router;