require("dotenv").config();

const express = require("express");
const cors = require("cors");

const authRoutes = require("./routers/authRoutes");
const taskRoutes = require("./routers/taskRoutes");
const app = express();

if (!process.env.JWT_SECRET) {
    throw new Error("JWT_SECRET is missing from .env");
}

app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Task Management Backend is Running!"
    });
});

// Authentication routes
app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);
// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});