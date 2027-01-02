const express = require("express");
const router = express.Router();
const StudentController = require("../controllers/student.controller");
const upload = require("../middleware/multer.middleware");

router.post(
  "/students",
  upload.single("image"),
  StudentController.createStudent,
);
router.get("/students", StudentController.getStudents);

module.exports = router;
