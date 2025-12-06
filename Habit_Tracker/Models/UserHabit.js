const mongoose = require('mongoose');

const UserHabitSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  habitId: { type: mongoose.Schema.Types.ObjectId, ref: 'Habit', required: true }
});

module.exports = mongoose.model('UserHabit', UserHabitSchema);