const express = require("express");
const cors = require("cors");

const pool = require("./config/database");
const taskRoutes = require("./routes/taskRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/tasks", taskRoutes);

// API health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "Task Management API is running"
  });
});

// Database health check
app.get("/api/health/database", async (req, res) => {
  try {
    await pool.query("SELECT 1");

    res.json({
      success: true,
      message: "Database connection is working"
    });
  } catch (error) {
    console.error("Database connection error:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed"
    });
  }
});
app.use(errorHandler);
module.exports = app;