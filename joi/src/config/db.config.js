const mongoose = require("mongoose");
MONGO_URI = process.env.MONGO_URI;

const connectDB = async (req, res) => {
  try {
    const connection = await mongoose.connect(MONGO_URI);

    if (connection) {
      console.log(`DB Connect Successful`);
    } else {
      console.log(`DB not connected`);
    }
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = connectDB;
