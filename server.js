const express = require('express');
const cors = require('cors'); // Import the cors package
const app = express();
const PORT = 3000; // Keeping it on Port 3000 as seen in your screenshot

// Enable CORS for all incoming requests
app.use(cors());
app.use(express.json());

// Seeding the 5 clean demo tasks
let tasks = [
    { id: 1, title: "Database Schema Migration", category: "Backend", complexity: "Intermediate", progress: 100, status: "Completed" },
    { id: 2, title: "User Registration Endpoint", category: "Backend", complexity: "Basic", progress: 80, status: "In Progress" },
    { id: 3, title: "Design Responsive Navbar", category: "Frontend", complexity: "Basic", progress: 100, status: "Completed" },
    { id: 4, title: "Write Unit Tests for Auth Service", category: "Security", complexity: "Advanced", progress: 25, status: "In Progress" },
    { id: 5, title: "Setup Docker Containerization", category: "DevOps", complexity: "Advanced", progress: 0, status: "Backlog" }
];

// Added '/api' prefix to match your frontend requests exactly
app.get('/api/tasks', (req, res) => {
    res.status(200).json(tasks);
});

app.get('/api/tasks/stats', (req, res) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'Completed').length;
    const inProgress = tasks.filter(t => t.status === 'In Progress').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    res.status(200).json({ total, completed, inProgress, completionRate });
});

app.post('/api/tasks', (req, res) => {
    const { title, category, complexity, progress, status } = req.body;
    if (!title || !category) {
        return res.status(400).json({ message: "Title and Category are required fields." });
    }
    const newTask = {
        id: tasks.length ? Math.max(...tasks.map(t => t.id)) + 1 : 1,
        title,
        category,
        complexity: complexity || "Basic",
        progress: Number(progress) || 0,
        status: status || "Backlog"
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

app.delete('/api/tasks/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) return res.status(404).json({ message: "Task not found." });
    
    tasks.splice(index, 1);
    res.status(200).json({ message: `Task ${id} deleted successfully.` });
});

app.listen(PORT, () => {
    console.log(`🚀 DevWorkspace Engine running safely on http://localhost:${PORT}`);
});