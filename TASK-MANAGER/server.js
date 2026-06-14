const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Sample Tasks
let tasks = [
  {
    id: 1,
    title: "Complete Project Report",
    description: "Finish and submit project report",
    status: "Pending"
  },
  {
    id: 2,
    title: "Attend Team Meeting",
    description: "Weekly project discussion meeting",
    status: "Completed"
  },
  {
    id: 3,
    title: "Update Documentation",
    description: "Add API details and screenshots",
    status: "In Progress"
  },
  {
    id: 4,
    title: "Fix Login Bug",
    description: "Resolve authentication issue",
    status: "Pending"
  },
  {
    id: 5,
    title: "Design Dashboard UI",
    description: "Create responsive dashboard layout",
    status: "In Progress"
  }
];

// GET ALL TASKS
app.get("/api/tasks", (req, res) => {
  res.json(tasks);
});

// CREATE TASK
app.post("/api/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    description: req.body.description,
    status: req.body.status || "Pending"
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// UPDATE TASK
app.put("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const task = tasks.find(t => t.id === id);

  if (!task) {
    return res.status(404).json({
      message: "Task not found"
    });
  }

  task.title = req.body.title || task.title;
  task.description = req.body.description || task.description;
  task.status = req.body.status || task.status;

  res.json(task);
});

// DELETE TASK
app.delete("/api/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);

  tasks = tasks.filter(t => t.id !== id);

  res.json({
    message: "Task deleted successfully"
  });
});

// HOME PAGE
app.get("/", (req, res) => {
  res.send("Task Management Application API Running");
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});