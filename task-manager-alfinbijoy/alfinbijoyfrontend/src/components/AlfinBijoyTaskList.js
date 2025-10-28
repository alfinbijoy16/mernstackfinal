// src/components/AlfinBijoyTaskList.js - Task List Component

import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import AlfinBijoyTaskItem from './AlfinBijoyTaskItem';

function AlfinBijoyTaskList({ tasks, onEdit, onDelete, onToggleStatus }) {
  if (tasks.length === 0) {
    return (
      <Paper 
        elevation={2} 
        sx={{ 
          p: 5, 
          textAlign: 'center',
          backgroundColor: '#f5f5f5'
        }}
      >
        <Typography variant="h6" color="text.secondary">
          📭 No tasks found
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Create your first task to get started!
        </Typography>
      </Paper>
    );
  }

  return (
    <Box>
      <Typography variant="h5" gutterBottom sx={{ mb: 3 }}>
        📋 Task List ({tasks.length} {tasks.length === 1 ? 'task' : 'tasks'})
      </Typography>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {tasks.map((task) => (
          <AlfinBijoyTaskItem
            key={task._id}
            task={task}
            onEdit={onEdit}
            onDelete={onDelete}
            onToggleStatus={onToggleStatus}
          />
        ))}
      </Box>
    </Box>
  );
}

export default AlfinBijoyTaskList;