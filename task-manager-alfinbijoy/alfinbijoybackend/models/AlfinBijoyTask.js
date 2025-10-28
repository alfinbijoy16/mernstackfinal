// models/AlfinBijoyTask.js - Task Model Schema

const mongoose = require('mongoose');

// Define Task Schema
const alfinbijoyTaskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    minlength: [1, 'Title must be at least 1 character long'],
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [1000, 'Description cannot exceed 1000 characters'],
    default: ''
  },
  status: {
    type: String,
    enum: {
      values: ['Pending', 'Completed'],
      message: 'Status must be either Pending or Completed'
    },
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Create and export the model
const AlfinBijoyTask = mongoose.model('AlfinBijoyTask', alfinbijoyTaskSchema);

module.exports = AlfinBijoyTask;