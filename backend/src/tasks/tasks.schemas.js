const { z } = require("zod");

const createTaskSchema = z.object({
  title: z
    .string()
    .trim()
    .min(1, "Title is required")
    .max(200, "Title must be at most 200 characters"),
});

const updateTaskSchema = z.object({
  completed: z.boolean(),
});

module.exports = { createTaskSchema, updateTaskSchema };

