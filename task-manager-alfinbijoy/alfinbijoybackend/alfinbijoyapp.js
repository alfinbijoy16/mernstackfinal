// alfinbijoyapp.js - Main Backend Server File

// Import required packages
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Initialize Express app
const alfinbijoyapp = express();

// Middleware
alfinbijoyapp.use(cors()); // Enable CORS for frontend communication
alfinbijoyapp.use(express.json()); // Parse JSON request bodies

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/task_manager';
const PORT = process.env.PORT || 5000;

mongoose.connect(MONGODB_URI)
.then(() => {
  console.log('✅ Successfully connected to MongoDB Atlas Database: task_manager');
  console.log('🌐 Connected to Cloud Database');
})
.catch((error) => {
  console.error('❌ MongoDB connection error:', error.message);
  console.error('💡 Please check your MongoDB Atlas credentials and network access');
  process.exit(1);
});

// Import Routes
const alfinbijoytasksRouter = require('./routes/alfinbijoytasks');

// Use Routes
alfinbijoyapp.use('/api/tasks', alfinbijoytasksRouter);

// Test Route
alfinbijoyapp.get('/', (req, res) => {
  res.json({ 
    message: 'Alfin Bijoy Task Manager API Server is Running!',
    endpoints: {
      createTask: 'POST /api/tasks',
      getAllTasks: 'GET /api/tasks',
      updateTask: 'PUT /api/tasks/:id',
      deleteTask: 'DELETE /api/tasks/:id'
    }
  });
});

// Start Server
alfinbijoyapp.listen(PORT, () => {
  console.log(`🚀 Alfin Bijoy Backend Server running on port ${PORT}`);
  console.log(`📡 API available at http://localhost:${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  process.exit(1);
});