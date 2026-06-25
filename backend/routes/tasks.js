const express = require('express');
const router = express.Router();
const Task = require('../models/Task');
const { protect } = require('../middleware/auth');

// Apply protection middleware to all task routes
router.use(protect);

// Helper to handle common errors
const handleError = (res, error, operation = 'Task operation') => {
  console.error(`❌ ${operation} Error:`, error.message);

  if (error.name === 'CastError') {
    return res.status(400).json({ message: 'Invalid task ID format' });
  }
  if (error.name === 'ValidationError') {
    const messages = Object.values(error.errors).map((e) => e.message);
    return res.status(400).json({ message: messages.join('. ') });
  }
  return res.status(500).json({ message: 'Server error: ' + error.message });
};

// @route   GET /api/tasks
// @desc    Get all tasks for logged in user
// @access  Private
router.get('/', async (req, res) => {
  try {
    const query = { user: req.user.id };

    if (req.query.status && req.query.status !== 'All') {
      query.status = req.query.status;
    }

    const tasks = await Task.find(query).sort({ createdAt: -1 });
    return res.json(tasks);
  } catch (error) {
    return handleError(res, error, 'Fetch tasks');
  }
});

// @route   POST /api/tasks
// @desc    Create a new task
// @access  Private
router.post('/', async (req, res) => {
  try {
    const { title, description, status, dueDate } = req.body;

    if (!title || !title.trim()) {
      return res.status(400).json({ message: 'Task title is required' });
    }

    const task = await Task.create({
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'Pending',
      dueDate: dueDate || null,
      user: req.user.id,
    });

    return res.status(201).json(task);
  } catch (error) {
    return handleError(res, error, 'Create task');
  }
});

// @route   GET /api/tasks/:id
// @desc    Get a single task
// @access  Private
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to view this task' });
    }

    return res.json(task);
  } catch (error) {
    return handleError(res, error, 'Get task');
  }
});

// @route   PUT /api/tasks/:id
// @desc    Update a task
// @access  Private
router.put('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to update this task' });
    }

    const { title, description, status, dueDate } = req.body;

    if (title !== undefined) task.title = title.trim();
    if (description !== undefined) task.description = description.trim();
    if (status !== undefined) task.status = status;
    if (dueDate !== undefined) task.dueDate = dueDate || null;

    const updatedTask = await task.save();
    return res.json(updatedTask);
  } catch (error) {
    return handleError(res, error, 'Update task');
  }
});

// @route   DELETE /api/tasks/:id
// @desc    Delete a task
// @access  Private
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);

    if (!task) {
      return res.status(404).json({ message: 'Task not found' });
    }

    if (task.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to delete this task' });
    }

    await task.deleteOne();
    return res.json({ message: 'Task deleted successfully', id: req.params.id });
  } catch (error) {
    return handleError(res, error, 'Delete task');
  }
});

module.exports = router;
