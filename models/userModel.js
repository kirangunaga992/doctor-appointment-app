const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  isDoctor: { type: Boolean, default: false }
}, {
  timestamps: true, // This adds "created_at" time automatically
});

const User = mongoose.model('User', userSchema);
module.exports = User;