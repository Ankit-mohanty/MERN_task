export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
};

export const TASK_STATUS = {
  PENDING: 'pending',
  IN_PROGRESS: 'in_progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

export const TASK_PRIORITY = {
  LOW: 'low',
  MEDIUM: 'medium',
  HIGH: 'high',
  URGENT: 'urgent',
};

export const JOB_NAMES = {
  SEND_EMAIL: 'send-email',
  GENERATE_REPORT: 'generate-report',
  TRACK_ACTIVITY: 'track-activity',
  CLEANUP: 'cleanup',
  SEND_REMINDER: 'send-reminder',
};

export const QUEUE_NAMES = {
  EMAIL: 'email-queue',
  REPORTS: 'reports-queue',
  NOTIFICATIONS: 'notifications-queue',
  CLEANUP: 'cleanup-queue',
};

export const CACHE_KEYS = {
  DASHBOARD_STATS: 'dashboard:stats',
  TASKS_LIST: 'tasks:list',
  TASK_DETAIL: (id) => `task:${id}`,
  USER_PROFILE: (id) => `user:${id}`,
  ACTIVITY_LOGS: 'activity:logs',
};

export const CACHE_TTL = {
  SHORT: 60,
  MEDIUM: 300,
  LONG: 3600,
  DAY: 86400,
};
