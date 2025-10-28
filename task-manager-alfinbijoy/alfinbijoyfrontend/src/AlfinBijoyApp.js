// src/AlfinBijoyApp.js - Main Application Component

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Box,
  Paper,
  Alert,
  Snackbar,
  CircularProgress,
  Chip,
  TextField,
  MenuItem
} from '@mui/material';
import AlfinBijoyTaskForm from './components/AlfinBijoyTaskForm';
import AlfinBijoyTaskList from './components/AlfinBijoyTaskList';
import './AlfinBijoyApp.css';

// API Base URL
const API_BASE_URL = 'http://localhost:5000/api/tasks';

function AlfinBijoyApp() {
  // State Management
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [notification, setNotification] = useState({ open: false, message: '', severity: 'success' });
  const [editingTask, setEditingTask] = useState(null);
  const [filterStatus, setFilterStatus] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch all tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(API_BASE_URL);
      setTasks(response.data.data || []);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Failed to fetch tasks. Make sure backend server is running.');
    } finally {
      setLoading(false);
    }
  };

  // Load tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Create new task
  const handleCreateTask = async (taskData) => {
    try {
      const response = await axios.post(API_BASE_URL, taskData);
      setTasks([response.data.data, ...tasks]);
      showNotification('Task created successfully!', 'success');
    } catch (err) {
      console.error('Error creating task:', err);
      showNotification('Failed to create task', 'error');
    }
  };

  // Update existing task
  const handleUpdateTask = async (taskId, updatedData) => {
    try {
      const response = await axios.put(`${API_BASE_URL}/${taskId}`, updatedData);
      setTasks(tasks.map(task => task._id === taskId ? response.data.data : task));
      showNotification('Task updated successfully!', 'success');
      setEditingTask(null);
    } catch (err) {
      console.error('Error updating task:', err);
      showNotification('Failed to update task', 'error');
    }
  };

  // Delete task
  const handleDeleteTask = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await axios.delete(`${API_BASE_URL}/${taskId}`);
        setTasks(tasks.filter(task => task._id !== taskId));
        showNotification('Task deleted successfully!', 'success');
      } catch (err) {
        console.error('Error deleting task:', err);
        showNotification('Failed to delete task', 'error');
      }
    }
  };

  // Toggle task status
  const handleToggleStatus = async (taskId, currentStatus) => {
    const newStatus = currentStatus === 'Pending' ? 'Completed' : 'Pending';
    await handleUpdateTask(taskId, { status: newStatus });
  };

  // Edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Cancel edit
  const handleCancelEdit = () => {
    setEditingTask(null);
  };

  // Show notification
  const showNotification = (message, severity = 'success') => {
    setNotification({ open: true, message, severity });
  };

  // Close notification
  const handleCloseNotification = () => {
    setNotification({ ...notification, open: false });
  };

  // Filter and search tasks
  const getFilteredTasks = () => {
    let filtered = tasks;

    // Filter by status
    if (filterStatus !== 'All') {
      filtered = filtered.filter(task => task.status === filterStatus);
    }

    // Search by title or description
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query) ||
        (task.description && task.description.toLowerCase().includes(query))
      );
    }

    return filtered;
  };

  // Calculate statistics
  const completedCount = tasks.filter(task => task.status === 'Completed').length;
  const pendingCount = tasks.filter(task => task.status === 'Pending').length;
  const filteredTasks = getFilteredTasks();

  return (
    <div className="alfinbijoy-app">
      <Container maxWidth="lg">
        {/* Header */}
        <Box className="alfinbijoy-header" sx={{ textAlign: 'center', py: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom className="alfinbijoy-title">
            📝 Alfin Bijoy Task Manager
          </Typography>
          <Typography variant="subtitle1" color="text.secondary">
            Manage your tasks efficiently with MERN Stack
          </Typography>
        </Box>

        {/* Statistics */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 3, flexWrap: 'wrap' }}>
          <Chip label={`Total: ${tasks.length}`} color="primary" sx={{ fontSize: '1rem', py: 2.5 }} />
          <Chip label={`✅ Completed: ${completedCount}`} color="success" sx={{ fontSize: '1rem', py: 2.5 }} />
          <Chip label={`⏳ Pending: ${pendingCount}`} color="warning" sx={{ fontSize: '1rem', py: 2.5 }} />
        </Box>

        {/* Error Display */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        {/* Task Form */}
        <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
          <AlfinBijoyTaskForm
            onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
            editingTask={editingTask}
            onCancelEdit={handleCancelEdit}
          />
        </Paper>

        {/* Filter and Search */}
        <Paper elevation={3} sx={{ p: 2, mb: 3 }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
            <TextField
              select
              label="Filter by Status"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              sx={{ minWidth: 200 }}
            >
              <MenuItem value="All">All Tasks</MenuItem>
              <MenuItem value="Pending">Pending</MenuItem>
              <MenuItem value="Completed">Completed</MenuItem>
            </TextField>

            <TextField
              label="Search tasks..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or description"
              sx={{ flex: 1, minWidth: 200 }}
            />
          </Box>
        </Paper>

        {/* Task List */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
            <CircularProgress />
          </Box>
        ) : (
          <AlfinBijoyTaskList
            tasks={filteredTasks}
            onEdit={handleEditTask}
            onDelete={handleDeleteTask}
            onToggleStatus={handleToggleStatus}
          />
        )}

        {/* Notification Snackbar */}
        <Snackbar
          open={notification.open}
          autoHideDuration={3000}
          onClose={handleCloseNotification}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert onClose={handleCloseNotification} severity={notification.severity} sx={{ width: '100%' }}>
            {notification.message}
          </Alert>
        </Snackbar>

        {/* Footer */}
        <Box sx={{ textAlign: 'center', py: 3, mt: 4, color: 'text.secondary' }}>
          <Typography variant="body2">
            Created by Alfin Bijoy | MERN Stack Task Manager © 2025
          </Typography>
        </Box>
      </Container>
    </div>
  );
}

export default AlfinBijoyApp;