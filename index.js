// index.js
const express = require('express');
const tasksRouter = require('./routes/tasks');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Built-in middleware
app.use(express.json());

// Logger middleware - logs method, URL, timestamp
app.use(logger);

// Routes
app.use('/tasks', tasksRouter);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Task Manager API is running',
    data: null
  });
});

// 404 for unknown endpoints
app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Not Found'
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  const message = err.message || 'Internal Server Error';
  res.status(status).json({
    success: false,
    message
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
