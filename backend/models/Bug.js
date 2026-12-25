const mongoose = require('mongoose');

/**
 * Allowed values for the enumerated bug fields.
 * Exported so the controller can validate request input against the same lists.
 */
const SEVERITIES = ['Low', 'Medium', 'High'];
const PRIORITIES = ['Low', 'Medium', 'High'];
const STATUSES = ['Open', 'In Progress', 'Resolved'];

const bugSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      minlength: [3, 'Title must be at least 3 characters long'],
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
    },
    severity: {
      type: String,
      enum: { values: SEVERITIES, message: `Severity must be one of: ${SEVERITIES.join(', ')}` },
      default: 'Medium',
    },
    priority: {
      type: String,
      enum: { values: PRIORITIES, message: `Priority must be one of: ${PRIORITIES.join(', ')}` },
      default: 'Medium',
    },
    status: {
      type: String,
      enum: { values: STATUSES, message: `Status must be one of: ${STATUSES.join(', ')}` },
      default: 'Open',
    },
    category: {
      type: String,
      trim: true,
      default: 'General',
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

const Bug = mongoose.model('Bug', bugSchema);

module.exports = Bug;
module.exports.SEVERITIES = SEVERITIES;
module.exports.PRIORITIES = PRIORITIES;
module.exports.STATUSES = STATUSES;
