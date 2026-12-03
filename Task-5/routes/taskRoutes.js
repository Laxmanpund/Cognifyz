const express = require("express");
const router = express.Router();

// Temporary in-memory storage
let tasks = [];
let nextId = 1;

// GET - Fetch all tasks
router.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        count: tasks.length,
        data: tasks
    });
});

// POST - Create new task
router.post("/", (req, res) => {
    const { title, description } = req.body;

    if (!title || !title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Task title is required"
        });
    }

    const newTask = {
        id: nextId++,
        title: title.trim(),
        description: description ? description.trim() : "",
        completed: false,
        createdAt: new Date()
    };

    tasks.push(newTask);

    res.status(201).json({
        success: true,
        message: "Task created successfully",
        data: newTask
    });
});

// PUT - Update task
router.put("/:id", (req, res) => {
    const id = Number(req.params.id);
    const task = tasks.find(item => item.id === id);

    if (!task) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const { title, description, completed } = req.body;

    if (title !== undefined) {
        if (typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title cannot be empty"
            });
        }

        task.title = title.trim();
    }

    if (description !== undefined) {
        task.description = description;
    }

    if (completed !== undefined) {
        task.completed = completed;
    }

    res.status(200).json({
        success: true,
        message: "Task updated successfully",
        data: task
    });
});

// DELETE - Delete task
router.delete("/:id", (req, res) => {
    const id = Number(req.params.id);
    const taskIndex = tasks.findIndex(item => item.id === id);

    if (taskIndex === -1) {
        return res.status(404).json({
            success: false,
            message: "Task not found"
        });
    }

    const deletedTask = tasks.splice(taskIndex, 1);

    res.status(200).json({
        success: true,
        message: "Task deleted successfully",
        data: deletedTask[0]
    });
});

module.exports = router;
