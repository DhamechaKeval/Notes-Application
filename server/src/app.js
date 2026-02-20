const express = require("express");
const cors = require("cors");
const Note = require("./models/note.model");
const path = require("path");

const app = express();
app.use(express.json());
app.use(cors());
app.use(express.static("./public"));

//Note Create API
app.post("/api/note", async (req, res) => {
  const { title, description } = req.body;

  const note = await Note.create({ title, description });

  res.status(201).json({
    message: "Note Created Successfully",
    note,
  });
});

//Note Fetch API
app.get("/api/notes", async (req, res) => {
  const notes = await Note.find();

  res.status(200).json({
    message: "Note Fetched Successfully",
    notes,
  });
});

//Note Delete API
app.delete("/api/note/:id", async (req, res) => {
  const id = req.params.id;

  const note = await Note.findByIdAndDelete(id);

  res.status(200).json({
    message: "Note Deleted Successfully",
  });
});

//Note Description Update API
app.patch("/api/note/:id", async (req, res) => {
  const id = req.params.id;
  const { description } = req.body;

  const note = await Note.findByIdAndUpdate(id, { description }, { new: true });

  res.status(200).json({
    message: "Note Description Updated Successfully",
    note,
  });
});

//Frontend
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});

module.exports = app;
