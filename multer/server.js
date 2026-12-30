require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db.config");
const path = require("path");
const router = require("./src/routes/student.route");

const app = express();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
