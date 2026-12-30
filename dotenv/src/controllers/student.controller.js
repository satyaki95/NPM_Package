const Student = require("../models/student.model");

class studentController {
  // Get all students
  async getAllStudents(req, res) {
    try {
      const students = await Student.find();
      res.status(200).json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Get a student by ID
  async getStudentById(req, res) {
    try {
      const student = await Student.findById(req.params.id);
      if (!student) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.status(200).json(student);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Create a new student
  async createStudent(req, res) {
    try {
      const newStudent = new Student(req.body);
      const savedStudent = await newStudent.save();
      res.status(201).json(savedStudent);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Update a student by ID
  async updateStudent(req, res) {
    try {
      const updatedStudent = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true },
      );
      if (!updatedStudent) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.status(200).json(updatedStudent);
    } catch (error) {
      res.status(400).json({ message: error.message });
    }
  }

  // Delete a student by ID
  async deleteStudent(req, res) {
    try {
      const deletedStudent = await Student.findByIdAndDelete(req.params.id);
      if (!deletedStudent) {
        return res.status(404).json({ message: "Student not found" });
      }
      res.status(200).json({ message: "Student deleted successfully" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }

  // Search students by age
  async searchStudentsByAge(req, res) {
    try {
      const age = req.query.age;
      const students = await Student.find({ age: age });
      res.status(200).json(students);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
}

module.exports = new studentController();
