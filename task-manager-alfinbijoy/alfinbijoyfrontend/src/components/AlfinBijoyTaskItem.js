// src/components/AlfinBijoyTaskItem.js - Individual Task Item Component

import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Box,
  Button,
  Chip,
  IconButton,
  Tooltip
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

function AlfinBijoyTaskItem({ task, onEdit, onDelete, onToggleStatus }) {
  // Format date
  const formatDate = (dateString) => {
    const options = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  const isCompleted = task.status === 'Completed';

  return (
    <Card 
      elevation={3}
      sx={{
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        },
        borderLeft: `5px solid ${isCompleted ? '#4caf50' : '#ff9800'}`,
        opacity: isCompleted ? 0.9 : 1
      }}
    >
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
          {/* Task Title and Status */}
          <Box sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Tooltip title={isCompleted ? "Mark as Pending" : "Mark as Completed"}>
                <IconButton
                  onClick={() => onToggleStatus(task._id, task.status)}
                  color={isCompleted ? "success" : "default"}
                  size="small"
                >
                  {isCompleted ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
                </IconButton>
              </Tooltip>

              <Typography 
                variant="h6" 
                component="h3"
                sx={{
                  textDecoration: isCompleted ? 'line-through' : 'none',
                  color: isCompleted ? 'text.secondary' : 'text.primary',
                  wordBreak: 'break-word'
                }}
              >
                {task.title}
              </Typography>
            </Box>

            <Chip
              label={task.status}
              color={isCompleted ? "success" : "warning"}
              size="small"
              icon={isCompleted ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
              sx={{ fontWeight: 'bold' }}
            />
          </Box>

          {/* Action Buttons */}
          <Box sx={{ display: 'flex', gap: 1 }}>
            <Tooltip title="Edit Task">
              <Button
                variant="outlined"
                color="primary"
                size="small"
                startIcon={<EditIcon />}
                onClick={() => onEdit(task)}
              >
                Edit
              </Button>
            </Tooltip>

            <Tooltip title="Delete Task">
              <Button
                variant="outlined"
                color="error"
                size="small"
                startIcon={<DeleteIcon />}
                onClick={() => onDelete(task._id)}
              >
                Delete
              </Button>
            </Tooltip>
          </Box>
        </Box>

        {/* Task Description */}
        {task.description && (
          <Typography 
            variant="body2" 
            color="text.secondary" 
            sx={{ 
              mt: 2,
              p: 1.5,
              backgroundColor: '#f5f5f5',
              borderRadius: 1,
              fontStyle: task.description ? 'normal' : 'italic',
              wordBreak: 'break-word',
              whiteSpace: 'pre-wrap'
            }}
          >
            {task.description || 'No description provided'}
          </Typography>
        )}

        {/* Created Date */}
        <Typography 
          variant="caption" 
          color="text.secondary" 
          sx={{ display: 'block', mt: 2, fontStyle: 'italic' }}
        >
          📅 Created: {formatDate(task.createdAt)}
        </Typography>
      </CardContent>
    </Card>
  );
}

export default AlfinBijoyTaskItem;