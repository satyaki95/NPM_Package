const Student = require("../models/student.model");

class StudentController {
  // Create a new student
  async createStudent(req, res) {
    try {
      const { name, age, email } = req.body;
      const student = new Student({ name, age, email });

      if (req.file) {
        student.image = req.file.path; // Save the image path to the student document
      }
      await student.save();
      res.status(201).json(student);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get all students
  async getAllStudents(req, res) {
    try {
      const students = await Student.find();
      res.status(200).json(students);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get a student by ID
  async getStudentById(req, res) {
    try {
      const student = await Student.findById(req.params.id);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      res.status(200).json(student);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update a student by ID
  async updateStudent(req, res) {
    try {
      const { name, age, email } = req.body;

      const student = await Student.findByIdAndUpdate(
        req.params.id,
        { name, age, email, image: req.file ? req.file.path : undefined },
        { new: true },
      );
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      res.status(200).json(student);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  // Delete a student by ID
  async deleteStudent(req, res) {
    try {
      const student = await Student.findByIdAndDelete(req.params.id);
      if (!student) {
        return res.status(404).json({ error: "Student not found" });
      }
      res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  // Search students by name
  async searchStudents(req, res) {
    try {
      const { name } = req.query;
      const students = await Student.find({
        name: { $regex: name, $options: "i" },
      });
      res.status(200).json(students);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new StudentController();
