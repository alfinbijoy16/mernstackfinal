// src/components/AlfinBijoyTaskForm.js

import React, { useState, useEffect } from 'react';
import {
  TextField,
  Button,
  Box,
  Typography,
  MenuItem
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import CancelIcon from '@mui/icons-material/Cancel';

function AlfinBijoyTaskForm({ onSubmit, editingTask, onCancelEdit }) {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    status: 'Pending'
  });

  const [errors, setErrors] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title || '',
        description: editingTask.description || '',
        status: editingTask.status || 'Pending'
      });
      setErrors({});
    }
  }, [editingTask]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear field-specific error while typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  // Validate form
  const validateForm = () => {
    const newErrors = {};

    if (!formData.title || !formData.title.trim()) {
      newErrors.title = 'Task title is required';
    } else if (formData.title.trim().length > 200) {
      newErrors.title = 'Title cannot exceed 200 characters';
    }

    if (formData.description && formData.description.length > 1000) {
      newErrors.description = 'Description cannot exceed 1000 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    const payload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      status: formData.status
    };

    if (editingTask) {
      // Update existing task: call onSubmit with id and payload
      onSubmit(editingTask._id, payload);
    } else {
      // Create new task: call onSubmit with payload
      onSubmit(payload);
    }

    // Reset form after submit
    handleReset();
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      title: '',
      description: '',
      status: 'Pending'
    });
    setErrors({});
    if (onCancelEdit) onCancelEdit();
  };

  return (
    <Box component="form" onSubmit={handleSubmit} noValidate>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        {editingTask ? '✏️ Edit Task' : '➕ Create New Task'}
      </Typography>

      {/* Title field */}
      <TextField
        fullWidth
        label="Task Title *"
        name="title"
        value={formData.title}
        onChange={handleChange}
        error={!!errors.title}
        helperText={errors.title ? errors.title : `${formData.title.length}/200 characters`}
        margin="normal"
        placeholder="Enter task title"
        required
        inputProps={{ maxLength: 200 }}
      />

      {/* Description field */}
      <TextField
        fullWidth
        label="Description (Optional)"
        name="description"
        value={formData.description}
        onChange={handleChange}
        error={!!errors.description}
        helperText={errors.description ? errors.description : `${formData.description.length}/1000 characters`}
        margin="normal"
        multiline
        rows={3}
        placeholder="Enter task description (optional)"
        inputProps={{ maxLength: 1000 }}
      />

      {/* Status select */}
      <TextField
        fullWidth
        select
        label="Status"
        name="status"
        value={formData.status}
        onChange={handleChange}
        margin="normal"
      >
        <MenuItem value="Pending">⏳ Pending</MenuItem>
        <MenuItem value="Completed">✅ Completed</MenuItem>
      </TextField>

      <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
        <Button
          type="submit"
          variant="contained"
          color="primary"
          size="large"
          startIcon={editingTask ? <EditIcon /> : <AddIcon />}
          fullWidth
        >
          {editingTask ? 'Update Task' : 'Add Task'}
        </Button>

        {editingTask && (
          <Button
            type="button"
            variant="outlined"
            color="secondary"
            size="large"
            startIcon={<CancelIcon />}
            onClick={handleReset}
            fullWidth
          >
            Cancel
          </Button>
        )}
      </Box>
    </Box>
  );
}

export default AlfinBijoyTaskForm;
