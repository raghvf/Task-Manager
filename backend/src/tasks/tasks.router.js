const express = require("express");
const { ZodError } = require("zod");

const { createTaskSchema, updateTaskSchema } = require("./tasks.schemas");
const { getTasks, createTask, updateTaskCompleted, deleteTask } = require("./tasks.store");
const { httpError } = require("../utils/http");

const tasksRouter = express.Router();

tasksRouter.get("/", async (_req, res, next) => {
  try {
    const tasks = await getTasks();
    res.json({ ok: true, data: tasks });
  } catch (err) {
    next(err);
  }
});

tasksRouter.post("/", async (req, res, next) => {
  try {
    const parsed = createTaskSchema.parse(req.body);
    const task = await createTask({ title: parsed.title });
    res.status(201).json({ ok: true, data: task });
  } catch (err) {
    if (err instanceof ZodError) {
      return next(
        httpError(400, "VALIDATION_ERROR", "Invalid request body", err.issues)
      );
    }
    next(err);
  }
});

tasksRouter.patch("/:id", async (req, res, next) => {
  try {
    const id = String(req.params.id || "");
    if (!id) throw httpError(400, "VALIDATION_ERROR", "Task id is required");

    const parsed = updateTaskSchema.parse(req.body);
    const updated = await updateTaskCompleted(id, parsed.completed);
    if (!updated) throw httpError(404, "NOT_FOUND", "Task not found");
    res.json({ ok: true, data: updated });
  } catch (err) {
    if (err instanceof ZodError) {
      return next(
        httpError(400, "VALIDATION_ERROR", "Invalid request body", err.issues)
      );
    }
    next(err);
  }
});

tasksRouter.delete("/:id", async (req, res, next) => {
  try {
    const id = String(req.params.id || "");
    if (!id) throw httpError(400, "VALIDATION_ERROR", "Task id is required");

    const deleted = await deleteTask(id);
    if (!deleted) throw httpError(404, "NOT_FOUND", "Task not found");
    res.json({ ok: true });
  } catch (err) {
    next(err);
  }
});

module.exports = { tasksRouter };

