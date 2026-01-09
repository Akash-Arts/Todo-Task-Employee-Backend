// models/Task.js
const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema(
  {
    employeeName: String,
    title: String,
    description: String,
    status: { type: String, default: "Pending" },
    employeeId: String,
  },
  { timestamps: true }
);

module.exports = mongoose.model("Task", taskSchema);
