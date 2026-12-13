import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    min: 3,
    max: 100,
    required: [true, "Name is required!"],
    trime: true,
  },
  email: {
    type: String,
    unqiue: true,
    required: [true, "Email is required"],
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please provide a valid email"],
    trim: true,
    unique: true,
  },
  password: {
    type: String,
    min: [8, "Password can not be less than 8 characters"],
    required: true,
    selected: false, // execuldes this field from query results by default
  },
  role: {
    type: String,
    enum: ["applicant", "student", "teacher", "student"],
    default: "applicant",
  },
  accountStatus: {
    type: String,
    enum: ["pending", "active", "disabled"],
    default: "active",
  },
});

const User = mongoose.model("User", userSchema);
export default User;