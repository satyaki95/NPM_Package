const Student = require("../models/student.model");

class StudentController {
  async renderStudents(req, res) {
    try {
      const students = await Student.find();
      res.render("students", { students, searchName: "" });
    } catch (error) {
      res.status(500).send(error.message);
    }
  }

  async searchStudentsForUi(req, res) {
    try {
      const searchName = req.query.name || "";
      const students = await Student.find({
        name: { $regex: searchName, $options: "i" },
      });
      res.render("students", { students, searchName });
    } catch (error) {
      res.status(500).send(error.message);
    }
  }

  async createStudentFromUi(req, res) {
    try {
      const { name, age, email } = req.body;
      await Student.create({ name, age, email });
      res.redirect("/api/ui");
    } catch (error) {
      res.status(400).send(error.message);
    }
  }

  async updateStudentFromUi(req, res) {
    try {
      const { name, age, email } = req.body;
      await Student.findByIdAndUpdate(
        req.params.id,
        { name, age, email },
        { new: true, runValidators: true },
      );
      res.redirect("/api/ui");
    } catch (error) {
      res.status(400).send(error.message);
    }
  }

  async deleteStudentFromUi(req, res) {
    try {
      await Student.findByIdAndDelete(req.params.id);
      res.redirect("/api/ui");
    } catch (error) {
      res.status(500).send(error.message);
    }
  }

  // Create a new student
  async createStudent(req, res) {
    try {
      const { name, age, email } = req.body;
      const student = new Student({ name, age, email });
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
        { name, age, email },
        { new: true, runValidators: true },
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
  async searchStudentsByName(req, res) {
    try {
      const { name } = req.params;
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
