/**
 * Centralized enums/constants used across models, controllers, and validators.
 * Keeping these in one place avoids "magic strings" scattered through the codebase.
 */

const ROLES = Object.freeze({
  ADMIN: 'admin',
  ENGINEER: 'engineer',
});

const TICKET_STATUS = Object.freeze({
  OPEN: 'Open',
  IN_PROGRESS: 'In Progress',
  RESOLVED: 'Resolved',
  CLOSED: 'Closed',
});

const TICKET_PRIORITY = Object.freeze({
  LOW: 'Low',
  MEDIUM: 'Medium',
  HIGH: 'High',
});

const TICKET_CATEGORY = Object.freeze({
  ELECTRICAL: 'Electrical',
  MECHANICAL: 'Mechanical',
  HYDRAULIC: 'Hydraulic',
  SOFTWARE: 'Software',
  SAFETY: 'Safety',
});

const NOTIFICATION_TYPE = Object.freeze({
  TICKET_ASSIGNED: 'TICKET_ASSIGNED',
  TICKET_UPDATED: 'TICKET_UPDATED',
  TICKET_CLOSED: 'TICKET_CLOSED',
});

module.exports = {
  ROLES,
  TICKET_STATUS,
  TICKET_PRIORITY,
  TICKET_CATEGORY,
  NOTIFICATION_TYPE,
};
