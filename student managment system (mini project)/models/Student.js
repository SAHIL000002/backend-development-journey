const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      unique: true,
    },
    age: {
      type: Number,
      required: true,
      min: 17,
      max: 35,
    },
    gender: {
      type: String,
      required: true,
      enum: ["male", "female", "other"],
    },
    branch: {
      type: String,
      required: true,
      enum: ["CSE", "IT", "AIML", "DS", "CS"],
    },
    semester: {
      type: Number,
      required: true,
      min: 1,
      max: 8,
    },
    rollNumber: {
      type: Number,
      required: true,
      unique: true,
    },
    phone: {
      type: String,
      required: true,
      unique: true,
      minlength: 10,
      maxlength: 10,
    },
    marks: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    address: {
      city: String,
      state: String,
    },
  },
  {
    timestamps: true,
  },
);

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
