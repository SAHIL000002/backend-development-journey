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
    const {
      search,
      branch,
      semester,
      minMarks,
      maxMarks,
      sort,
      page,
      limit,
    } = req.query;

    // -------------------------
    // 1. Build Query
    // -------------------------

    let query = {};

    // Search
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

    // Branch filter
    if (branch) {
      query.branch = branch;
    }

    // Semester filter
    if (semester) {
      query.semester = Number(semester);
    }

    // Marks filter
    if (minMarks || maxMarks) {
      query.marks = {};

      if (minMarks) {
        query.marks.$gte = Number(minMarks);
      }

      if (maxMarks) {
        query.marks.$lte = Number(maxMarks);
      }
    }

    // -------------------------
    // 2. Sorting
    // -------------------------

    let sortOption = {};

    if (sort) {
      if (sort.startsWith("-")) {
        sortOption[sort.substring(1)] = -1;
      } else {
        sortOption[sort] = 1;
      }
    }

    // -------------------------
    // 3. Pagination
    // -------------------------

    const currentPage = Number(page) || 1;
    const itemsPerPage = Number(limit) || 10;

    const skip = (currentPage - 1) * itemsPerPage;

    // -------------------------
    // 4. Database Query
    // -------------------------

    const students = await Student.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(itemsPerPage);

    // -------------------------
    // 5. Count
    // -------------------------

    const totalStudents = await Student.countDocuments(query);

    const totalPages = Math.ceil(
      totalStudents / itemsPerPage
    );

    // -------------------------
    // 6. Response
    // -------------------------

    res.status(200).json({
      success: true,
      totalStudents,
      currentPage,
      itemsPerPage,
      totalPages,
      data: students,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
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
