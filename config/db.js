const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    process.env.USE_DEMO_DATA = "false";
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    console.log("Falling back to demo product data because MongoDB is unavailable.");
    process.env.USE_DEMO_DATA = "true";
  }
};

module.exports = connectDB;
