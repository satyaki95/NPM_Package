require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db.config");
const studentRoutes = require("./src/routes/student.route");

const app = express();
const port = process.env.PORT;

// Connect to MongoDB
connectDB();

// Set up EJS as the view engine
app.set("view engine", "ejs");
app.set("views", "views");
app.use(express.static("public"));

// Middleware to parse JSON request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use("/api", studentRoutes);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
