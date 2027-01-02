require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db.config");
const studentRoutes = require("./routes/student.route");
const app = express();
const port = process.env.PORT;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", studentRoutes);

app.listen(port, () => console.log(`Example app listening on port ${port}!`));
