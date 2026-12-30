const express = require("express");
const router = express.Router();
const studentController = require("../controllers/student.controller");

// Define routes for student operations
router.get("/student", studentController.getAllStudents);
router.get("/student/:id", studentController.getStudentById);
router.post("/student", studentController.createStudent);
router.put("/student/:id", studentController.updateStudent);
router.delete("/student/:id", studentController.deleteStudent);
router.get("/student/search", studentController.searchStudentsByAge);

module.exports = router;
