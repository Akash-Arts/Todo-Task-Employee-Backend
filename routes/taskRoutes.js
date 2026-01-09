const express = require("express");
const { protect, employeeOnly } = require("../middleware/authMiddleware");
const {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const router = express.Router();

router.post("/", protect, employeeOnly, createTask);


router.get("/:id", protect, employeeOnly, getTasks);
router.put("/:id", protect, employeeOnly, updateTask);
router.delete("/:id", protect, employeeOnly, deleteTask);

module.exports = router;
