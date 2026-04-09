const express = require("express");
const cors = require("cors");

const { tasksRouter } = require("./tasks/tasks.router");
const { notFoundHandler, errorHandler } = require("./utils/http");

const app = express();

app.use(
  cors({
    origin: true,
  })
);
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/tasks", tasksRouter);

app.use(notFoundHandler);
app.use(errorHandler);

const PORT = process.env.PORT ? Number(process.env.PORT) : 5174;

app.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`API listening on http://localhost:${PORT}`);
});

