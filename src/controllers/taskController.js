
const db = require("../config/database");

// CREATE TASK
exports.createTask = (req, res, next) => {
  try {
    const { title, description = "" } = req.body;

    if (
      typeof title !== "string" ||
      !title.trim() ||
      title.length > 200
    ) {
      return res.status(400).json({
        success: false,
        message: "Title is required and must be under 200 characters"
      });
    }

    if (
      typeof description !== "string" ||
      description.length > 1000
    ) {
      return res.status(400).json({
        success: false,
        message: "Description must be under 1000 characters"
      });
    }

    const result = db.prepare(`
      INSERT INTO tasks (title, description)
      VALUES (?, ?)
    `).run(title.trim(), description.trim());

    const task = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

// GET ALL TASKS
exports.getAllTasks = (req, res, next) => {
  try {
    const tasks = db.prepare(
      "SELECT * FROM tasks ORDER BY id DESC"
    ).all();

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });
  } catch (error) {
    next(error);
  }
};

// GET TASK BY ID
exports.getTaskById = (req, res, next) => {
  try {
    const task = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(req.params.id);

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

// UPDATE TASK
exports.updateTask = (req, res, next) => {
  try {
    const { title, description, completed } = req.body;
    const taskId = req.params.id;

    const existingTask = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(taskId);

    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    const allowedFields = ["title", "description", "completed"];
    const receivedFields = Object.keys(req.body);

    if (
      receivedFields.length === 0 ||
      receivedFields.some(field => !allowedFields.includes(field))
    ) {
      return res.status(400).json({
        success: false,
        message: "Provide valid fields to update"
      });
    }

    if (
      title !== undefined &&
      (typeof title !== "string" || !title.trim() || title.length > 200)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid title"
      });
    }

    if (
      description !== undefined &&
      (typeof description !== "string" || description.length > 1000)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid description"
      });
    }

    if (
      completed !== undefined &&
      typeof completed !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Completed must be true or false"
      });
    }

    const updatedTitle = title !== undefined
      ? title.trim()
      : existingTask.title;

    const updatedDescription = description !== undefined
      ? description.trim()
      : existingTask.description;

    const updatedCompleted = completed !== undefined
      ? Number(completed)
      : existingTask.completed;

    db.prepare(`
      UPDATE tasks
      SET title = ?, description = ?, completed = ?
      WHERE id = ?
    `).run(
      updatedTitle,
      updatedDescription,
      updatedCompleted,
      taskId
    );

    const updatedTask = db.prepare(
      "SELECT * FROM tasks WHERE id = ?"
    ).get(taskId);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: updatedTask
    });
  } catch (error) {
    next(error);
  }
};

// DELETE TASK
exports.deleteTask = (req, res, next) => {
  try {
    const result = db.prepare(
      "DELETE FROM tasks WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
      return res.status(404).json({
        success: false,
        message: "Task not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
