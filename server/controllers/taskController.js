import asyncHandler from 'express-async-handler';
import Task from '../models/Task.js';
import { validationResult } from 'express-validator';

// @desc    Get all tasks for logged in user
// @route   GET /api/tasks
// @access  Private
const getTasks = asyncHandler(async (req, res) => {
  const {
    category,
    priority,
    completed,
    search,
    sortBy = 'createdAt',
  } = req.query;

  // Build query
  const query = { user: req.user._id };

  // Filter by category
  if (category && category !== 'All') {
    query.category = category;
  }

  // Filter by priority
  if (priority && priority !== 'All') {
    query.priority = priority;
  }

  // Filter by completed status
  if (completed !== undefined) {
    query.completed = completed === 'true';
  }

  // Search in title and description
  if (search) {
    query.$or = [
      { title: { $regex: search, $options: 'i' } },
      { description: { $regex: search, $options: 'i' } },
    ];
  }

  // Build sort object
  let sort = {};
  switch (sortBy) {
    case 'dueDate':
      sort = { dueDate: 1 };
      break;
    case 'priority':
      // Custom sort: High > Medium > Low
      sort = {
        $expr: {
          $switch: {
            branches: [
              { case: { $eq: ['$priority', 'High'] }, then: 1 },
              { case: { $eq: ['$priority', 'Medium'] }, then: 2 },
              { case: { $eq: ['$priority', 'Low'] }, then: 3 },
            ],
            default: 2,
          },
        },
      };
      break;
    case 'title':
      sort = { title: 1 };
      break;
    case 'createdAt':
    default:
      sort = { createdAt: -1 };
      break;
  }

  const tasks = await Task.find(query).sort(sort);

  // If sorting by priority, do it in memory for better control
  if (sortBy === 'priority') {
    const priorityOrder = { High: 1, Medium: 2, Low: 3 };
    tasks.sort((a, b) => {
      return priorityOrder[a.priority] - priorityOrder[b.priority];
    });
  }

  res.json(tasks);
});

// @desc    Get task statistics
// @route   GET /api/tasks/stats
// @access  Private
const getTaskStats = asyncHandler(async (req, res) => {
  const userId = req.user._id;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Get all tasks for user
  const allTasks = await Task.find({ user: userId });

  // Calculate statistics
  const total = allTasks.length;
  const completed = allTasks.filter((task) => task.completed).length;
  const active = total - completed;
  const overdue = allTasks.filter(
    (task) => !task.completed && task.dueDate && new Date(task.dueDate) < today
  ).length;

  // Group by category
  const byCategory = {
    Work: allTasks.filter((task) => task.category === 'Work').length,
    Personal: allTasks.filter((task) => task.category === 'Personal').length,
    Shopping: allTasks.filter((task) => task.category === 'Shopping').length,
    Health: allTasks.filter((task) => task.category === 'Health').length,
    Other: allTasks.filter((task) => task.category === 'Other').length,
  };

  // Group by priority
  const byPriority = {
    High: allTasks.filter((task) => task.priority === 'High').length,
    Medium: allTasks.filter((task) => task.priority === 'Medium').length,
    Low: allTasks.filter((task) => task.priority === 'Low').length,
  };

  res.json({
    total,
    completed,
    active,
    overdue,
    byCategory,
    byPriority,
  });
});

// @desc    Get single task
// @route   GET /api/tasks/:id
// @access  Private
const getTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  // Make sure task belongs to user
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  res.json(task);
});

// @desc    Create new task
// @route   POST /api/tasks
// @access  Private
const createTask = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: errors.array()[0].msg });
  }

  const { title, description, category, priority, dueDate } = req.body;

  const task = await Task.create({
    user: req.user._id,
    title,
    description: description || '',
    category: category || 'Personal',
    priority: priority || 'Medium',
    dueDate: dueDate || null,
  });

  res.status(201).json(task);
});

// @desc    Update task
// @route   PUT /api/tasks/:id
// @access  Private
const updateTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  // Make sure task belongs to user
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  const { title, description, category, priority, dueDate } = req.body;

  task.title = title || task.title;
  task.description = description !== undefined ? description : task.description;
  task.category = category || task.category;
  task.priority = priority || task.priority;
  task.dueDate = dueDate !== undefined ? dueDate : task.dueDate;

  const updatedTask = await task.save();

  res.json(updatedTask);
});

// @desc    Toggle task completion
// @route   PATCH /api/tasks/:id/toggle
// @access  Private
const toggleTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  // Make sure task belongs to user
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  task.completed = !task.completed;
  task.completedAt = task.completed ? new Date() : null;

  const updatedTask = await task.save();

  res.json(updatedTask);
});

// @desc    Delete task
// @route   DELETE /api/tasks/:id
// @access  Private
const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) {
    return res.status(404).json({ message: 'Task not found' });
  }

  // Make sure task belongs to user
  if (task.user.toString() !== req.user._id.toString()) {
    return res.status(401).json({ message: 'Not authorized' });
  }

  await task.deleteOne();

  res.json({ message: 'Task deleted' });
});

export {
  getTasks,
  getTaskStats,
  getTask,
  createTask,
  updateTask,
  toggleTask,
  deleteTask,
};

