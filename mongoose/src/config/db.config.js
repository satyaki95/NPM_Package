const mongoose = require("mongoose");
const mongoDB_URI = "mongodb://localhost:27017/test8"; // Replace with your MongoDB URI

const connectDB = async () => {
  try {
    await mongoose.connect(mongoDB_URI);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

module.exports = connectDB;
