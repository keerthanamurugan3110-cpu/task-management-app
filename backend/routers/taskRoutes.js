
const express = require("express");
const db = require("../config/db");
const authenticateToken = require("../middleware/auth");

const router = express.Router();

// Protect all task routes
router.use(authenticateToken);

const validStatuses = ["Pending", "In Progress", "Completed"];
const validPriorities = ["Low", "Medium", "High"];

// 1. CREATE TASK
router.post("/", async (req, res) => {
    try {
        const {
            title,
            description,
            status = "Pending",
            priority = "Medium",
            due_date
        } = req.body;

        if (!title || typeof title !== "string" || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: "Task title is required."
            });
        }

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status."
            });
        }

        if (!validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task priority."
            });
        }

        const [result] = await db.execute(
            `INSERT INTO tasks
            (user_id, title, description, status, priority, due_date)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [
                req.user.id,
                title.trim(),
                description || null,
                status,
                priority,
                due_date || null
            ]
        );

        res.status(201).json({
            success: true,
            message: "Task created successfully!",
            taskId: result.insertId
        });

    } catch (error) {
        console.error("Create task error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to create task."
        });
    }
});

// 2. READ ALL TASKS
router.get("/", async (req, res) => {
    try {
        const [tasks] = await db.execute(
            `SELECT id, title, description, status,
            priority, due_date, created_at, updated_at
            FROM tasks
            WHERE user_id = ?
            ORDER BY created_at DESC`,
            [req.user.id]
        );

        res.json({
            success: true,
            tasks
        });

    } catch (error) {
        console.error("Fetch tasks error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch tasks."
        });
    }
});

// 3. READ ONE TASK
router.get("/:id", async (req, res) => {
    try {
        const taskId = Number(req.params.id);

        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const [tasks] = await db.execute(
            "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
            [taskId, req.user.id]
        );

        if (tasks.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.json({
            success: true,
            task: tasks[0]
        });

    } catch (error) {
        console.error("Fetch task error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to fetch task."
        });
    }
});

// 4. UPDATE TASK
router.put("/:id", async (req, res) => {
    try {
        const taskId = Number(req.params.id);

        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const [existingTasks] = await db.execute(
            "SELECT * FROM tasks WHERE id = ? AND user_id = ?",
            [taskId, req.user.id]
        );

        if (existingTasks.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        const existing = existingTasks[0];

        const title = req.body.title !== undefined
            ? req.body.title.trim()
            : existing.title;

        const description = req.body.description !== undefined
            ? req.body.description
            : existing.description;

        const status = req.body.status !== undefined
            ? req.body.status
            : existing.status;

        const priority = req.body.priority !== undefined
            ? req.body.priority
            : existing.priority;

        const dueDate = req.body.due_date !== undefined
            ? (req.body.due_date || null)
            : existing.due_date;

        if (!title) {
            return res.status(400).json({
                success: false,
                message: "Task title is required."
            });
        }

        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task status."
            });
        }

        if (!validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task priority."
            });
        }

        await db.execute(
            `UPDATE tasks
            SET title = ?, description = ?, status = ?,
            priority = ?, due_date = ?
            WHERE id = ? AND user_id = ?`,
            [
                title,
                description,
                status,
                priority,
                dueDate,
                taskId,
                req.user.id
            ]
        );

        res.json({
            success: true,
            message: "Task updated successfully!"
        });

    } catch (error) {
        console.error("Update task error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to update task."
        });
    }
});

// 5. DELETE TASK
router.delete("/:id", async (req, res) => {
    try {
        const taskId = Number(req.params.id);

        if (!Number.isInteger(taskId) || taskId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID."
            });
        }

        const [result] = await db.execute(
            "DELETE FROM tasks WHERE id = ? AND user_id = ?",
            [taskId, req.user.id]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                success: false,
                message: "Task not found."
            });
        }

        res.json({
            success: true,
            message: "Task deleted successfully!"
        });

    } catch (error) {
        console.error("Delete task error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to delete task."
        });
    }
});

module.exports = router;
