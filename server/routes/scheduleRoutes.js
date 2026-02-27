const express = require("express");
const router = express.Router();
const Schedule = require("../models/Schedule");

// Add Schedule
router.post("/", async (req, res) => {
  try {
    console.log("Incoming Data:", req.body);

    const schedule = new Schedule(req.body);
    const savedSchedule = await schedule.save();

    res.status(201).json(savedSchedule);
  } catch (err) {
    console.log("Error:", err);
    res.status(500).json({ error: err.message });
  }
});

// Get All Schedule
router.get("/", async (req, res) => {
  try {
    const schedules = await Schedule.find();
    res.json(schedules);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;