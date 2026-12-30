const mongoose = require("mongoose");
require("dotenv").config();

const dbConfig = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(dbConfig);

    if (connection) {
      console.log("MongoDB connected successfully");
    } else {
      console.error("MongoDB connection failed");
    }
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

module.exports = connectDB;
