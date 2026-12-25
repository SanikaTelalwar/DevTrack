const mongoose = require('mongoose');
const Bug = require('../models/Bug');
const { SEVERITIES, PRIORITIES, STATUSES } = require('../models/Bug');

/**
 * Throw a plain Error carrying an HTTP status code so the central error
 * middleware can respond consistently.
 */
const httpError = (message, statusCode) => {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
};

const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * Validate the fields present in a request body.
 * `partial` is true for PUT, where only the supplied fields are checked.
 */
const validateBugPayload = (body, partial = false) => {
  const { title, description, severity, priority, status } = body;

  if (!partial || title !== undefined) {
    if (typeof title !== 'string' || title.trim().length < 3) {
      throw httpError('Title is required and must be at least 3 characters long', 400);
    }
  }

  if (!partial || description !== undefined) {
    if (typeof description !== 'string' || description.trim().length === 0) {
      throw httpError('Description is required', 400);
    }
  }

  if (severity !== undefined && !SEVERITIES.includes(severity)) {
    throw httpError(`Severity must be one of: ${SEVERITIES.join(', ')}`, 400);
  }

  if (priority !== undefined && !PRIORITIES.includes(priority)) {
    throw httpError(`Priority must be one of: ${PRIORITIES.join(', ')}`, 400);
  }

  if (status !== undefined && !STATUSES.includes(status)) {
    throw httpError(`Status must be one of: ${STATUSES.join(', ')}`, 400);
  }
};

// POST /api/bugs
const createBug = async (req, res, next) => {
  try {
    validateBugPayload(req.body, false);

    const { title, description, severity, priority, status, category } = req.body;
    const bug = await Bug.create({ title, description, severity, priority, status, category });

    res.status(201).json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

// GET /api/bugs
const getBugs = async (req, res, next) => {
  try {
    const bugs = await Bug.find().sort({ createdAt: -1 });
    res.status(200).json({ success: true, count: bugs.length, data: bugs });
  } catch (error) {
    next(error);
  }
};

// GET /api/bugs/:id
const getBugById = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      throw httpError('Invalid bug id', 400);
    }

    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      throw httpError('Bug not found', 404);
    }

    res.status(200).json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

// PUT /api/bugs/:id
const updateBug = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      throw httpError('Invalid bug id', 400);
    }

    validateBugPayload(req.body, true);

    const { title, description, severity, priority, status, category } = req.body;
    const updates = {};
    if (title !== undefined) updates.title = title;
    if (description !== undefined) updates.description = description;
    if (severity !== undefined) updates.severity = severity;
    if (priority !== undefined) updates.priority = priority;
    if (status !== undefined) updates.status = status;
    if (category !== undefined) updates.category = category;

    if (Object.keys(updates).length === 0) {
      throw httpError('No valid fields supplied for update', 400);
    }

    const bug = await Bug.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!bug) {
      throw httpError('Bug not found', 404);
    }

    res.status(200).json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

// DELETE /api/bugs/:id
const deleteBug = async (req, res, next) => {
  try {
    if (!isValidId(req.params.id)) {
      throw httpError('Invalid bug id', 400);
    }

    const bug = await Bug.findByIdAndDelete(req.params.id);
    if (!bug) {
      throw httpError('Bug not found', 404);
    }

    res.status(200).json({ success: true, data: bug });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBug,
  getBugs,
  getBugById,
  updateBug,
  deleteBug,
};
