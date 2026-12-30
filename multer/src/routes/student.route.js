const express = require("express");
const router = express.Router();
const StudentController = require("../controllers/student.controller");
const upload = require("../utils/multer.util");

// Create a new student with image upload
router.post(
  "/students",
  upload.single("image"),
  StudentController.createStudent,
);
// Get all students
router.get("/students", StudentController.getAllStudents);

// Get a student by ID
router.get("/students/:id", StudentController.getStudentById);

// Update a student by ID with image upload
router.put(
  "/students/:id",
  upload.single("image"),
  StudentController.updateStudent,
);

// Delete a student by ID
router.delete("/students/:id", StudentController.deleteStudent);

// Search students by name
router.get("/students/search", StudentController.searchStudents);

module.exports = router;
