const mongoose = require("mongoose");

const mongo_uri = process.env.MONGO_URI;

const connectDB = async (req, res) => {
  try {
    const connect = await mongoose.connect(mongo_uri);

    if (connect) {
      console.log("MongoDB connected successfully");
    } else {
      console.log("MongoDB connection failed");
    }
  } catch (err) {
    console.log(err);
  }
};

module.exports = connectDB;
