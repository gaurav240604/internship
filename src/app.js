
const express = require("express");
const db = require("./config/database");
const taskRoutes = require("./routes/taskRoutes");

const {
  notFound,
  errorHandler
} = require("./middleware/errorHandler");

const app = express();

// Middleware
app.use(express.json());

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Task Manager API",
    documentation: "See README.md for API endpoints"
  });
});

// Health-check endpoint
app.get("/health", (req, res) => {
  try {
    db.prepare("SELECT 1").get();

    res.status(200).json({
      status: "healthy",
      application: process.env.APP_NAME || "Task Manager API",
      version: process.env.APP_VERSION || "1.0.0",
      database: "connected",
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    res.status(503).json({
      status: "unhealthy",
      database: "disconnected"
    });
  }
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Handle unknown routes
app.use(notFound);

// Global error handler
app.use(errorHandler);

module.exports = app;
