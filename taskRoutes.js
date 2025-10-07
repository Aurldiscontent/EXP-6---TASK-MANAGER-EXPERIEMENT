const express = require("express");
const router = express.Router();

// Import all controller functions
const {
  getAllTasks,
  getTaskById,
  createTask,
  editTask,
  deleteTask,
} = require("../controllers/taskController");

// 🟩 ROUTES

// Get all tasks / Create a task
router.route("/")
  .get(getAllTasks)
  .post(createTask);

// Get, Update, Delete by ID
router.route("/:id")
  .get(getTaskById)
  .put(editTask)
  .delete(deleteTask);

module.exports = router;
