// routes/tasks.js
const express = require('express');
const router = express.Router();
const { loadTasks, saveTasks } = require('../utils/taskStore');
const { validateCreate, validateUpdate, validStatuses } = require('../middleware/validateTask');

let inMemoryTasks = [];
let nextId = 1;

// Initialize in-memory store from tasks.json on first require
(async () => {
  try {
    const tasks = await loadTasks();
    inMemoryTasks = tasks.map(t => {
      // ensure createdAt is Date string
      if (t.createdAt && typeof t.createdAt === 'string') {
        // keep as ISO string; clients receive string
      }
      return t;
    });
    // determine nextId
    const maxId = inMemoryTasks.reduce((m, t) => Math.max(m, t.id || 0), 0);
    nextId = maxId + 1;
  } catch (err) {
    console.error('Error initializing tasks:', err);
  }
})();

// Helper: persist to file after modifications
async function persist() {
  try {
    await saveTasks(inMemoryTasks);
  } catch (err) {
    console.error('Failed to persist tasks:', err);
  }
}

/**
 * POST /tasks
 * Create new task
 * Body: { title, description, status? }
 */
router.post('/', validateCreate, async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const task = {
      id: nextId++,
      title: title.trim(),
      description: description.trim(),
      status: status ? status : 'pending',
      createdAt: new Date().toISOString()
    };
    inMemoryTasks.push(task);
    await persist();
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: task
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /tasks
 * Optional query params:
 *   status= pending | in-progress | completed
 *   sort= asc | desc   (sort by createdAt)
 */
router.get('/', (req, res, next) => {
  try {
    const { status, sort } = req.query;
    let results = [...inMemoryTasks];

    // filter by status if provided
    if (status) {
      if (!validStatuses.includes(status)) {
        return res.status(400).json({ success: false, message: `Invalid status filter. Use: ${validStatuses.join(', ')}` });
      }
      results = results.filter(t => t.status === status);
    }

    // sort by createdAt
    if (sort) {
      if (!['asc', 'desc'].includes(sort)) {
        return res.status(400).json({ success: false, message: 'Invalid sort. Use "asc" or "desc".' });
      }
      results.sort((a, b) => {
        const da = new Date(a.createdAt).getTime();
        const db = new Date(b.createdAt).getTime();
        return sort === 'asc' ? da - db : db - da;
      });
    }

    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: results
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /tasks/:id
 */
router.get('/:id', (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const task = inMemoryTasks.find(t => t.id === id);
    if (!task) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: task
    });
  } catch (err) {
    next(err);
  }
});

/**
 * PUT /tasks/:id
 * Body: { title?, description?, status? }
 */
router.put('/:id', validateUpdate, async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const idx = inMemoryTasks.findIndex(t => t.id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }

    const { title, description, status } = req.body;
    if (title !== undefined) inMemoryTasks[idx].title = title.trim();
    if (description !== undefined) inMemoryTasks[idx].description = description.trim();
    if (status !== undefined) inMemoryTasks[idx].status = status;

    await persist();

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: inMemoryTasks[idx]
    });
  } catch (err) {
    next(err);
  }
});

/**
 * DELETE /tasks/:id
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ success: false, message: 'Invalid task ID' });
    }
    const idx = inMemoryTasks.findIndex(t => t.id === id);
    if (idx === -1) {
      return res.status(404).json({ success: false, message: 'Task not found' });
    }
    const removed = inMemoryTasks.splice(idx, 1)[0];
    await persist();
    res.status(200).json({
      success: true,
      message: 'Task deleted successfully',
      data: removed
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
