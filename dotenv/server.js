const express = require("express");
require("dotenv").config();
const connectDB = require("./src/config/db.config");
const studentRoutes = require("./src/routes/student.route");
const app = express();
const port = process.env.PORT;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

// Import student routes
app.use("/api", studentRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`);
});
