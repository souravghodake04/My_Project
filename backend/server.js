import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

const app = express();
const PORT = 5000;

// Security middleware
app.use(helmet());
app.use(
  cors({
    origin: "http://localhost:5173"
  })
);
app.use(express.json({ limit: "10kb" }));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100
  })
);

let tasks = [];
let nextId = 1;

// Home route
app.get("/", (req, res) => {
  res.send("Task Management API is running");
});

// Get all tasks
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// Add a new task
app.post("/api/tasks", (req, res) => {
  const { title } = req.body;

  if (typeof title !== "string" || !title.trim() || title.length > 100) {
    return res.status(400).json({
      message: "Invalid task title"
    });
  }

  const newTask = {
    id: nextId++,
    title: title.trim()
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(400).json({
      message: "Invalid task ID"
    });
  }

  const index = tasks.findIndex((task) => task.id === id);

  if (index === -1) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  tasks.splice(index, 1);
  res.json({
    message: "Task deleted successfully"
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});