const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

// Create a new student
router.post("/students", studentController.createStudent);

// Render the student management UI
router.get("/ui", studentController.renderStudents);
router.get("/ui/search", studentController.searchStudentsForUi);

// HTML form actions
router.post("/students/ui/create", studentController.createStudentFromUi);
router.post("/students/ui/:id/update", studentController.updateStudentFromUi);
router.post("/students/ui/:id/delete", studentController.deleteStudentFromUi);

// Get all students
router.get("/students", studentController.getAllStudents);

// Get a student by ID
router.get("/students/:id", studentController.getStudentById);

// Update a student by ID
router.put("/students/:id", studentController.updateStudent);

// Delete a student by ID
router.delete("/students/:id", studentController.deleteStudent);

// search students by name
router.get("/students/search/:name", studentController.searchStudentsByName);

module.exports = router;
