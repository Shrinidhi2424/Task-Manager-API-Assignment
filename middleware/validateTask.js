// middleware/validateTask.js
// Used for POST /tasks and PUT /tasks/:id

const validStatuses = ['pending', 'in-progress', 'completed'];

function validateCreate(req, res, next) {
  const { title, description, status } = req.body;
  if (!title || typeof title !== 'string' || title.trim() === '') {
    return res.status(400).json({ success: false, message: 'Title is required and must be a non-empty string' });
  }
  if (!description || typeof description !== 'string' || description.trim() === '') {
    return res.status(400).json({ success: false, message: 'Description is required and must be a non-empty string' });
  }
  if (status && !validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: `Status must be one of: ${validStatuses.join(', ')}` });
  }
  next();
}

function validateUpdate(req, res, next) {
  const { title, description, status } = req.body;
  if (title !== undefined && (typeof title !== 'string' || title.trim() === '')) {
    return res.status(400).json({ success: false, message: 'If provided, title must be a non-empty string' });
  }
  if (description !== undefined && (typeof description !== 'string' || description.trim() === '')) {
    return res.status(400).json({ success: false, message: 'If provided, description must be a non-empty string' });
  }
  if (status !== undefined && !validStatuses.includes(status)) {
    return res.status(400).json({ success: false, message: `Status must be one of: ${validStatuses.join(', ')}` });
  }
  next();
}

module.exports = { validateCreate, validateUpdate, validStatuses };
