
const express = require("express");
const fs = require("fs");
const path = require("path");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors())
app.use(express.json());

// Location of our task data
const tasksFile = path.join(__dirname, "data", "tasks.json");

// Read tasks from JSON file
function getTasks() {
    const data = fs.readFileSync(tasksFile, "utf8");
    return JSON.parse(data);
}

// Save updated tasks to JSON file
function saveTasks(tasks) {
    fs.writeFileSync(tasksFile, JSON.stringify(tasks, null, 2));
}

// Welcome route
app.get("/", (req, res) => {
    res.send("Welcome to the TechBridge Task Management API!");
});

// GET all tasks
app.get("/api/tasks", (req, res) => {
    const tasks = getTasks();
    res.json(tasks);
});

// GET one task by ID
app.get("/api/tasks/:id", (req, res) => {
    const tasks = getTasks();
    const task = tasks.find(item => item.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.json(task);
});

// PUT update task status
app.put("/api/tasks/:id", (req, res) => {
    const tasks = getTasks();
    const task = tasks.find(item => item.id === Number(req.params.id));

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { status } = req.body;

    const allowedStatuses = [
        "completed",
        "in progress",
        "not started"
    ];

    if (!allowedStatuses.includes(status)) {
        return res.status(400).json({
            message: "Invalid task status"
        });
    }

    task.status = status;

    saveTasks(tasks);

    res.json({
        message: "Task updated successfully",
        task: task
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`TechBridge API running at http://localhost:${PORT}`);
});
