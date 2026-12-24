const express = require("express");
const noteModel = require("./models/note.model");

const app = express();
app.use(express.json());

// Create a note in MongoDB
app.post("/notes", async (req, res) => {
  const { title, description } = req.body;

  const note = await noteModel.create({ title, description });

  res.status(201).json({
    message: "Note created",
    note,
  });
});

// Fetch all notes
app.get("/notes", async (req, res) => {
  const notes = await noteModel.find();

  res.status(200).json({
    message: "Notes fetched successfully",
    notes,
  });
});

// Update note description by MongoDB _id
app.patch("/notes/:id", async (req, res) => {
  const { id } = req.params;
  const { description } = req.body;

  const updatedNote = await noteModel.findOneAndUpdate(
    { _id: id },
    { description },
    { new: true }
  );

  if (!updatedNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json({
    message: "Note updated successfully",
    note: updatedNote,
  });
});

// Delete note by MongoDB _id
app.delete("/notes/:id", async (req, res) => {
  const { id } = req.params;

  const deletedNote = await noteModel.findOneAndDelete({ _id: id });

  if (!deletedNote) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.status(200).json({
    message: "Note deleted successfully",
  });
});

module.exports = app;
