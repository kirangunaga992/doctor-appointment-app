const mongoose = require('mongoose');

const appointmentSchema = mongoose.Schema({
  userId: { type: String, required: true },   // Who is booking?
  doctorName: { type: String, required: true }, // Which doctor?
  date: { type: String, required: true },     // e.g., "2025-11-24"
  time: { type: String, required: true },     // e.g., "10:00 AM"
  status: { type: String, default: "booked" } // booked/cancelled
}, {
  timestamps: true,
});

const Appointment = mongoose.model('Appointment', appointmentSchema);
module.exports = Appointment;