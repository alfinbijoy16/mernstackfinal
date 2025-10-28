// routes/alfinbijoytasks.js - API Routes for Task Operations

const express = require('express');
const router = express.Router();
const AlfinBijoyTask = require('../models/AlfinBijoyTask');

// ========================================
// CREATE - POST /api/tasks
// Create a new task
// ========================================
router.post('/', async (req, res) => {
  try {
    const { title, description, status } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ 
        success: false,
        message: 'Task title is required' 
      });
    }

    // Create new task
    const newTask = new AlfinBijoyTask({
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'Pending'
    });

    // Save to database
    const savedTask = await newTask.save();

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: savedTask
    });

  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error while creating task',
      error: error.message 
    });
  }
});

// ========================================
// READ - GET /api/tasks
// Get all tasks (sorted by newest first)
// ========================================
router.get('/', async (req, res) => {
  try {
    // Fetch all tasks, sorted by creation date (newest first)
    const tasks = await AlfinBijoyTask.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ 
      success: false,
      message: 'Server error while fetching tasks',
      error: error.message 
    });
  }
});

// ========================================
// UPDATE - PUT /api/tasks/:id
// Update a task by ID
// ========================================
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    // Validation: Check if task exists
    const existingTask = await AlfinBijoyTask.findById(id);
    if (!existingTask) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }

    // Validation: Title required if provided
    if (title !== undefined && title.trim() === '') {
      return res.status(400).json({ 
        success: false,
        message: 'Task title cannot be empty' 
      });
    }

    // Validation: Status must be valid
    if (status && !['Pending', 'Completed'].includes(status)) {
      return res.status(400).json({ 
        success: false,
        message: 'Status must be either Pending or Completed' 
      });
    }

    // Prepare update object
    const updateData = {};
    if (title !== undefined) updateData.title = title.trim();
    if (description !== undefined) updateData.description = description.trim();
    if (status !== undefined) updateData.status = status;

    // Update task
    const updatedTask = await AlfinBijoyTask.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });

  } catch (error) {
    console.error('Error updating task:', error);
    
    // Handle invalid MongoDB ID format
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid task ID format' 
      });
    }

    res.status(500).json({ 
      success: false,
      message: 'Server error while updating task',
      error: error.message 
    });
  }
});

// ========================================
// DELETE - DELETE /api/tasks/:id
// Delete a task by ID
// ========================================
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete task
    const deletedTask = await AlfinBijoyTask.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ 
        success: false,
        message: 'Task not found' 
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: deletedTask
    });

  } catch (error) {
    console.error('Error deleting task:', error);
    
    // Handle invalid MongoDB ID format
    if (error.kind === 'ObjectId') {
      return res.status(400).json({ 
        success: false,
        message: 'Invalid task ID format' 
      });
    }

    res.status(500).json({ 
      success: false,
      message: 'Server error while deleting task',
      error: error.message 
    });
  }
});

module.exports = router;