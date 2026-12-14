
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const pool = require("./db");
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Task Management API running!"
    });
});

app.get("/api/health", async (req, res) => {
    try {
        await pool.query("SELECT NOW()");

        res.json({
            status: "ok",
            database: "connected"
        });
    } catch (error) {
        console.error("Database connection error:", error.message);

        res.status(500).json({
            status: "error",
            database: "disconnected"
        });
    }
});

app.get("/api/test-task-server", (req, res) => {
    res.json({
        project: "task-management-system",
        version: "1"
    });
});

const PORT = process.env.PORT || 4001;

app.listen(PORT, () => {
    console.log(`Task Management API running on port ${PORT}`);
});

