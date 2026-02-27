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

// Delete Schedule
router.delete("/:id", async (req, res) => {
  try {
    const deletedSchedule = await Schedule.findByIdAndDelete(req.params.id);
    if (!deletedSchedule) {
      return res.status(404).json({ error: "Schedule not found" });
    }
    res.json({ message: "Schedule deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;