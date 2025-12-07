const express = require('express');
const Todo = require('../models/todoModel');

const router = express.Router();

// CREATE todo  (POST /api/todos)
router.post('/', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title || title.trim() === '') {
      return res.status(400).json({ message: 'Title is required' });
    }

    const todo = await Todo.create({ title });
    res.status(201).json(todo);
  } catch (err) {
    console.error('Error creating todo:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// READ all todos  (GET /api/todos)
router.get('/', async (_req, res) => {
  try {
    const todos = await Todo.find().sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    console.error('Error fetching todos:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// READ single todo (GET /api/todos/:id)
router.get('/:id', async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    console.error('Error fetching todo:', err.message);
    res.status(400).json({ message: 'Invalid ID' });
  }
});

// UPDATE todo (PUT /api/todos/:id)
router.put('/:id', async (req, res) => {
  try {
    const { title, completed } = req.body;

    const todo = await Todo.findByIdAndUpdate(
      req.params.id,
      { title, completed },
      { new: true, runValidators: true }
    );

    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json(todo);
  } catch (err) {
    console.error('Error updating todo:', err.message);
    res.status(400).json({ message: 'Invalid data or ID' });
  }
});

// DELETE todo (DELETE /api/todos/:id)
router.delete('/:id', async (req, res) => {
  try {
    const todo = await Todo.findByIdAndDelete(req.params.id);
    if (!todo) return res.status(404).json({ message: 'Todo not found' });
    res.json({ message: 'Todo deleted' });
  } catch (err) {
    console.error('Error deleting todo:', err.message);
    res.status(400).json({ message: 'Invalid ID' });
  }
});

module.exports = router;
