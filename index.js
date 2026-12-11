const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware: parses incoming JSON request bodies
app.use(express.json());

// In-memory "database"
const tasks = [
  { id: 1, title: 'Study Node.js', completed: false },
  { id: 2, title: 'Build my first API', completed: false },
];
let nextId = 3;

// Validates the :id route param. Responds with 400 and returns null if invalid.
function parseId(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    res.status(400).json({ error: 'The "id" must be a positive integer' });
    return null;
  }
  return id;
}

// Health check
app.get('/', (req, res) => {
  res.json({ message: 'Tasks API is running' });
});

// READ - list all tasks
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

// READ - get a task by id
app.get('/tasks/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  res.json(task);
});

// CREATE - add a new task
app.post('/tasks', (req, res) => {
  const { title } = req.body ?? {};

  if (!title || typeof title !== 'string' || !title.trim()) {
    return res
      .status(400)
      .json({ error: 'The "title" field is required and must be a non-empty string' });
  }

  const newTask = { id: nextId++, title: title.trim(), completed: false };
  tasks.push(newTask);

  res.status(201).json(newTask);
});

// UPDATE - modify an existing task (partial update)
app.put('/tasks/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const task = tasks.find((t) => t.id === id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  const { title, completed } = req.body ?? {};

  if (title !== undefined) {
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: '"title" must be a non-empty string' });
    }
  }

  if (completed !== undefined) {
    if (typeof completed !== 'boolean') {
      return res.status(400).json({ error: '"completed" must be a boolean' });
    }
  }

  // Only apply changes after all fields are validated
  if (title !== undefined) task.title = title.trim();
  if (completed !== undefined) task.completed = completed;

  res.json(task);
});

// DELETE - remove a task
app.delete('/tasks/:id', (req, res) => {
  const id = parseId(req, res);
  if (id === null) return;

  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Task not found' });
  }

  tasks.splice(index, 1);
  res.status(204).send();
});

// 404 handler for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Centralized error handler (also catches invalid JSON bodies)
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Invalid JSON in request body' });
  }
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

// Only start the server when run directly (keeps `app` importable for tests)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
