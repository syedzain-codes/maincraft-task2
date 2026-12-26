const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error("Missing MONGODB_URI in .env file.");
  process.exit(1);
}

mongoose
  .connect(MONGODB_URI)
  .then(() => console.log("MongoDB Atlas Connected"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

const taskSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const Task = mongoose.model("Task", taskSchema);

app.get("/", (req, res) => {
  res.json({ status: "MERN To-Do API is running" });
});

// POST /add -> Add a new task
app.post("/add", async (req, res) => {
  try {
    const text = typeof req.body.text === "string" ? req.body.text.trim() : "";
    if (!text) {
      return res.status(400).json({ error: "Task text is required." });
    }
    const newTask = new Task({ text });
    await newTask.save();
    return res.status(201).json(newTask);
  } catch (err) {
    return res.status(500).json({ error: "Failed to add task." });
  }
});

// GET /tasks -> Display all tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await Task.find().sort({ createdAt: 1 });
    return res.json(tasks);
  } catch (err) {
    return res.status(500).json({ error: "Failed to fetch tasks." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
