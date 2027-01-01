const Student = require("../models/student.model");

class studentController {
  async createStudent(req, res) {
    try {
      const { name, email, phone, city } = req.body;

      const student = new Student({
        name,
        email,
        phone,
        city,
      });

      await student.save();

      return res.status(201).json({
        success: true,
        data: student,
      });
    } catch (error) {
      return res.status(400).json({ success: false, message: error.message });
    }
  }

  async getAllStudents(req, res) {
    try {
      const Students = await Student.find();
      return res.status(200).json({
        success: true,
        data: Students,
      });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
}

module.exports = new studentController();
