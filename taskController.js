const Task = require("../model/taskModel"); // ✅ corrected folder path

// 🟩 GET all tasks
const getAllTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json(tasks);
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving tasks",
      error: error.message,
    });
  }
};

// 🟩 GET a single task by ID
const getTaskById = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({
      message: "Error retrieving task",
      error: error.message,
    });
  }
};

// 🟩 CREATE a new task
const createTask = async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // validation
    if (!title || !description) {
      return res
        .status(400)
        .json({ message: "Title and description are mandatory" });
    }

    const task = await Task.create({
      title,
      description,
      status,
    });

    res.status(201).json({
      message: "Task created successfully",
      task,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating task",
      error: error.message,
    });
  }
};

// 🟩 UPDATE an existing task
const editTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      return res.status(404).json({ message: "Task not found for update" });
    }

    res.status(200).json({
      message: "Task updated successfully",
      task,
    });
  } catch (error) {
    res.status(400).json({
      message: "Error updating task",
      error: error.message,
    });
  }
};

// 🟩 DELETE a task
const deleteTask = async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ message: "Task not found for deletion" });
    }

    res.status(200).json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: "Error deleting task",
      error: error.message,
    });
  }
};

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  editTask,
  deleteTask,
};
