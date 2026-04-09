const fs = require("node:fs/promises");
const path = require("node:path");
const { nanoid } = require("nanoid");

const dataDir = path.join(__dirname, "..", "..", "data");
const dataFile = path.join(dataDir, "tasks.json");

async function ensureDataFile() {
  await fs.mkdir(dataDir, { recursive: true });
  try {
    await fs.access(dataFile);
  } catch {
    await fs.writeFile(dataFile, JSON.stringify({ tasks: [] }, null, 2), "utf8");
  }
}

async function readAll() {
  await ensureDataFile();
  const raw = await fs.readFile(dataFile, "utf8");
  const parsed = JSON.parse(raw);
  const tasks = Array.isArray(parsed?.tasks) ? parsed.tasks : [];
  return tasks;
}

async function writeAll(tasks) {
  await ensureDataFile();
  await fs.writeFile(dataFile, JSON.stringify({ tasks }, null, 2), "utf8");
}

async function getTasks() {
  const tasks = await readAll();
  // newest first
  return tasks.sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
}

async function createTask({ title }) {
  const tasks = await readAll();
  const now = new Date().toISOString();
  const task = {
    id: nanoid(),
    title,
    completed: false,
    createdAt: now,
  };
  tasks.push(task);
  await writeAll(tasks);
  return task;
}

async function updateTaskCompleted(id, completed) {
  const tasks = await readAll();
  const idx = tasks.findIndex((t) => t.id === id);
  if (idx === -1) return null;
  tasks[idx] = { ...tasks[idx], completed };
  await writeAll(tasks);
  return tasks[idx];
}

async function deleteTask(id) {
  const tasks = await readAll();
  const next = tasks.filter((t) => t.id !== id);
  if (next.length === tasks.length) return false;
  await writeAll(next);
  return true;
}

module.exports = { getTasks, createTask, updateTaskCompleted, deleteTask };

