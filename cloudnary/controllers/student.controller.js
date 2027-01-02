const Student = require("../models/student.model");
const uploadToCloudinary = require("../utils/cloudinary.uploadFile");

class StudentController {
  static async createStudent(req, res) {
    try {
      const { name, email, age } = req.body;

      if (!req.file) {
        return res.status(400).json({ error: "Profile image is required" });
      }

      const result = await uploadToCloudinary(req.file.buffer, "students");

      const student = new Student({
        name,
        email,
        age,
        image: {
          url: result.secure_url,
          public_id: result.public_id,
        },
      });

      return res.status(201).json(student);
    } catch (error) {
      return res.status(400).json({ error: error });
    }
  }

  static async getStudents(req, res) {
    try {
      const students = await Student.find();
      return res.status(200).json(students);
    } catch (error) {
      return res.status(500).json({ error: error.message });
    }
  }
}

module.exports = StudentController;
