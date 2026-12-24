const express = require("express");

const app = express();

// Parse incoming JSON payloads into req.body
app.use(express.json());

// In-memory store for demonstration (resets when server restarts)
const notes = [];

// Create a note
app.post("/notes", (req, res) => {
  const { title, description } = req.body;
  notes.push({ title, description });

  res.status(201).json({
    message: "Note created successfully",
  });
});

// Fetch all notes
app.get("/notes", (req, res) => {
  res.status(200).json({
    message: "Notes fetched successfully",
    notes,
  });
});

// Delete a note by its array index using dynamic route params
app.delete("/notes/:index", (req, res) => {
  const index = Number(req.params.index);

  if (Number.isNaN(index) || index < 0 || index >= notes.length) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes.splice(index, 1);

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

// Partially update a note's description
app.patch("/notes/:index", (req, res) => {
  const index = Number(req.params.index);
  const { description } = req.body;

  if (Number.isNaN(index) || index < 0 || index >= notes.length) {
    return res.status(404).json({ message: "Note not found" });
  }

  notes[index].description = description;

  res.status(200).json({
    message: "Note updated successfully",
    note: notes[index],
  });
});

module.exports = app;
