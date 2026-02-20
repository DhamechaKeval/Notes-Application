const { default: mongoose } = require("mongoose");
const mogoose = require("mongoose");

const noteSchema = mongoose.Schema({
  title: String,
  description: String,
});

const Note = mongoose.model("Note", noteSchema);

module.exports = Note;

