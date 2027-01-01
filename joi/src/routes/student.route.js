const express = require("express");
const router = express.Router();
const Validation = require("../validation/index.validate");
const studentValidation = require("../validation/student.validate");
const studentController = require("../controllers/student.controller");

router.post(
  "/students",
  Validation.validate(studentValidation.createStudent),
  studentController.createStudent,
);
router.get("/students", studentController.getAllStudents);

module.exports = router;
