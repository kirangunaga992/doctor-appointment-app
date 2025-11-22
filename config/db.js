const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    console.log("... Attempting to connect to MongoDB ..."); // Debug Message 1
    
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000 // Timeout after 5 seconds (Don't wait forever)
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`); // Debug Message 2
  } catch (error) {
    console.log("---------------- ERROR FOUND ----------------");
    console.error(`Error Message: ${error.message}`);
    console.log("---------------------------------------------");
    // process.exit(1); // Don't exit yet, let's see the error
  }
};

module.exports = connectDB;