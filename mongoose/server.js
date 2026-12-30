const express = require("express");
const connectDB = require("./src/config/db.config");
const studentRoutes = require("./src/routes/student.route");
const app = express();
const port = 3000;

// Connect to MongoDB
connectDB();

// Middleware to parse JSON requests
app.use(express.json());

// Import student routes
app.use("/api", studentRoutes);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`);
});
