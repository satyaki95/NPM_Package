require("dotenv").config();
const express = require("express");
const connectDB = require("./src/config/db.config");
const router = require("./src/routes/student.route");
const app = express();
const PORT = process.env.PORT;

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", router);

app.listen(PORT, () => {
  console.log(`Server starts on http://localhost:${PORT}`);
});
