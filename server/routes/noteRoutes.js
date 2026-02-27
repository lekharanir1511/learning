const express = require("express");
const router = express.Router();
const Note = require("../models/Note");

// Add Note
router.post("/", async (req, res) => {
  try {
    const note = new Note(req.body);
    const savedNote = await note.save();
    res.status(201).json(savedNote);
  } catch (err) {
    res.status(500).json(err);
  }
});

// Get Notes
router.get("/", async (req, res) => {
  try {
    const notes = await Note.find();
    res.json(notes);
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;