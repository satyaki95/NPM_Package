const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);

    if (!conn) {
      console.log("MongoDB connection failed");
    } else {
      console.log(`MongoDB connected`);
    }
  } catch (err) {
    console.log(err.message);
  }
};

module.exports = connectDB;
