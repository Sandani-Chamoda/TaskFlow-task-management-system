const taskModel = require("../models/taskModel");

const VALID_STATUSES = [
  "Pending",
  "In Progress",
  "Completed"
];

// CREATE
const createTask = async (req, res, next) => {
  try {
    const {
      title,
      description,
      status = "Pending",
      dueDate
    } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message:
          "Status must be Pending, In Progress, or Completed"
      });
    }

    const task = await taskModel.createTask(
      title.trim(),
      description || null,
      status,
      dueDate || null
    );

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// READ ALL
const getAllTasks = async (req, res, next) => {
  try {
    const tasks = await taskModel.getAllTasks();

    res.status(200).json({
      success: true,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// READ ONE
const getTaskById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await taskModel.getTaskById(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// UPDATE
const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      status,
      dueDate
    } = req.body;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    if (!title || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Title is required"
      });
    }

    if (!VALID_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message:
          "Status must be Pending, In Progress, or Completed"
      });
    }

    const existingTask = await taskModel.getTaskById(id);

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const task = await taskModel.updateTask(
      id,
      title.trim(),
      description || null,
      status,
      dueDate || null
    );

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// DELETE
const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!Number.isInteger(Number(id))) {
      return res.status(400).json({
        success: false,
        message: "Invalid task ID"
      });
    }

    const task = await taskModel.deleteTask(id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createTask,
  getAllTasks,
  getTaskById,
  updateTask,
  deleteTask
};