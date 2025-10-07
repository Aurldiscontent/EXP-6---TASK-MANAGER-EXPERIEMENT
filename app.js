const express = require('express');
const dotenv = require('dotenv').config();
const connectDB = require('./config/dbConnection');
const tasksRoutes = require('./routes/taskRoutes');

connectDB();

const app = express();
app.use(express.json());

// Main routes
app.use("/api/tasks", tasksRoutes);

// Catch-all route (for wrong URLs)
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found' });
});

app.listen(3000, () => {
  console.log("✅ Server is running at port 3000");
});
