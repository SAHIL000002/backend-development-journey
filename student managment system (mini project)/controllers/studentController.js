const Student = require("../models/Student");

const createStudent = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(200).json({
      success: true,
      message: "student created successfully",
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const { search, branch, semester, minMarks, maxMarks } = req.query;
    let query = {};
    if (search) {
      query.$or = [
        {
          name: {
            $regex: search,
            $options: "i",
          },
        },
        {
          email: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    if (branch) {
      query.branch = branch;
    }

    if (semester) {
      query.semester = Number(semester);
    }

    if (minMarks || maxMarks) {
      query.marks = {};
      if (minMarks) {
        query.marks.$gte = Number(minMarks);
      }

      if (maxMarks) {
        query.marks.$lte = Number(maxMarks);
      }
    }

    const students = await Student.find(query);
    const totalStudents = await Student.countDocuments(query);
    res.status(200).json({
      success: true,
      totalStudents,
      data: students,
    });
  } catch (error) {
    res.status(400).json({
      status: false,
      message: error.message,
    });
  }
};

const getStudentById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      res.status(400).json({
        success: false,
        message: "student not found",
      });
    }
    res.status(200).json({
      status: true,
      data: student,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body);
    if (!student) {
      return res.status(400).json({
        success: false,
        message: "student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "student updated successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(400).json({
        success: false,
        message: "student not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "student deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createStudent,
  getAllStudents,
  getStudentById,
  updateStudent,
  deleteStudent,
};
