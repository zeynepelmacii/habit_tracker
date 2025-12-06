const mongoose = require("mongoose");

const HabitSchema = new mongoose.Schema({
  title: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Habit", HabitSchema);