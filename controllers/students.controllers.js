import mongoose from "mongoose";
import Student from "../models/student.model.js";
import { escapeRegex } from "../utils/helper.js";

export const createStudent = async (req, res, next) => {
  try {
    const name = req.body.name;
    const age = req.body.age;
    const email = req.body.email;
    const department = req.body.department;

    if (!name || !age || !email || !department) {
      return res.status(400).json({
        success: false,
        message: "All fields are required!",
      });
    }

    if (typeof name !== "string") {
      return res.status(400).json({
        success: false,
        message: "Name should be text",
      });
    }

    if (typeof age !== "number") {
      return res.status(400).json({
        success: false,
        message: "Age should be a number!",
      });
    }

    if (typeof department !== "string") {
      return res.status(400).json({
        success: false,
        message: "Department should be a string!",
      });
    }

    const newStudent = new Student({
      name,
      email,
      age,
      department,
    });

    await newStudent.save();

    res.status(201).json({
      message: "New Student Created",
      student: newStudent,
    });
  } catch (error) {
    next(error);
  }
};

export const getStudent = async (req, res, next) => {
  try {
    const id = req.params.id;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid ID!",
      });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({
        message: "Student Not found!",
      });
    }
    res.status(200).json({ student });
  } catch (error) {
    next(error);
  }
};

export const getStudents = async (req, res, next) => {
  try {
    const { name, email, department } = req.query;
    const allowedSortFields = ["age", "createdAt"];

    const sort = allowedSortFields.includes(req.query.sort?.replace("-", ""))
      ? req.query.sort
      : "createdAt";
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;

    const filters = {
      ...(email && { email }),
      ...(department && { department }),
    };
    if (name) {
      filters.name = {
        $regex: escapeRegex(name),
        $options: "i",
      };
    }

    const skip = (page - 1) * limit;
    const students = await Student.find(filters)
      .sort(sort)
      .skip(skip)
      .limit(limit);

    if (!students) {
      return res
        .status(200)
        .json({ success: false, message: "No Students", students: [] });
    }

    res
      .status(200)
      .json({ message: "Students retrieved successfully!", students });
  } catch (error) {
    next(error);
  }
};

export const updateStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, age, email, department } = req.body;

     if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        message: "Invalid ID!",
      });
    }

    if (!name && !age && !email && !department) {
      return res.status(400).json({
        success: false,
        message: "Please enter something",
      });
    }

    const student = await Student.findById(id);

    console.log("Student:", student);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "Student not found!",
      });
    }

    const updatedData = {};

    if (age && typeof age !== "number") {
      return res.status(400).json({
        success: false,
        message: "age should be a number!",
      });
    }

    if (department && typeof department !== "string") {
      return res.status(400).json({
        success: false,
        message: "Department should be a string!",
      });
    }

    if (name !== undefined && name !== student.name) updatedData.name = name;
    if (age !== undefined && age !== student.age) updatedData.age = age;
    if (email !== undefined && email !== student.email)
      updatedData.email = email;
    if (department !== undefined && department !== student.department)
      updatedData.department = department;

    if (Object.keys(updatedData).length === 0) {
      return res
        .status(200)
        .json({
          success: true,
          message: "No changes were necessary",
          data: student,
        });
    }

    const updatedStudent = await Student.findByIdAndUpdate(id, updatedData, {
      new: true,
      runValidators: true,
    });

    if (!student) {
      return res
        .status(404)
        .json({ success: false, message: "Student not found!" });
    }

    res.status(200).json({
      message: "Student Updated successfully",
      updatedStudent,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteStudent = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid Student ID",
      });
    }
    const student = await Student.findByIdAndDelete(id);
    if (!student) {
      return res.status(404).json({
        message: "No Student Found!",
      });
    }
    res.status(200).json({
      message: "Student Deleted Successfully!",
    });
  } catch (error) {
    next(error);
  }
};
