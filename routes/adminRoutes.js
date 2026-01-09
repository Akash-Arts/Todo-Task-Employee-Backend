const express = require("express");
const { protect, adminOnly } = require("../middleware/authMiddleware");
const {
  createEmployee,
  getEmployees,
} = require("../controllers/adminController");
const { getAllEmployeeTasks } = require("../controllers/taskController");

const router = express.Router();

router.post("/create-employee", protect, adminOnly, createEmployee);

router.get("/employees", protect, adminOnly, getEmployees);
router.get("/allEmployeeTasks", protect, adminOnly, getAllEmployeeTasks);

module.exports = router;
