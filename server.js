const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/userModel');
const Appointment = require('./models/appointmentModel'); // Import the new file

const app = express();
app.use(express.json());
app.use(cors()) 

// --- DATABASE CONNECTION ---
const DB_URI = "mongodb+srv://admin:Kiru06143G123@cluster0.uqpa9zd.mongodb.net/?retryWrites=true&w=majority";

mongoose.connect(DB_URI, { serverSelectionTimeoutMS: 5000 })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ Connection Failed:", err.message));

// --- ROUTE 1: REGISTER ---
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    const userExists = await User.findOne({ email });
    if (userExists) return res.status(400).json({ message: 'User already exists' });
    const user = await User.create({ name, email, password });
    res.status(201).json({ message: "User Registered Successfully!", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- ROUTE 2: LOGIN ---
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (user && user.password === password) {
      // We send the User ID back so the frontend knows WHO is logged in
      res.json({ success: true, message: "Login Successful", userId: user._id, name: user.name });
    } else {
      res.status(401).json({ success: false, message: "Invalid Credentials" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// --- ROUTE 3: BOOK APPOINTMENT (NEW!) ---
app.post('/api/book', async (req, res) => {
  try {
    const { userId, doctorName, date, time } = req.body;

    // Create the appointment in the database
    const newAppointment = await Appointment.create({
      userId,
      doctorName,
      date,
      time
    });

    res.status(201).json({ 
      success: true, 
      message: "Appointment Booked!", 
      data: newAppointment 
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));