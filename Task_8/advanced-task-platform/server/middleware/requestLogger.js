import morgan from 'morgan';
import logger from '../config/logger.js';
import ActivityLog from '../models/ActivityLog.js';

// Morgan stream to Winston
const stream = {
  write: (message) => logger.http(message.trim()),
};

export const morganMiddleware = morgan(
  ':remote-addr :method :url :status :res[content-length] - :response-time ms',
  { stream }
);

// Custom activity logger for DB persistence
export const activityLogger = (resource) => {
  return async (req, res, next) => {
    const start = Date.now();

    // Capture response finish
    res.on('finish', async () => {
      try {
        const duration = Date.now() - start;

        // Only log meaningful actions (not GETs of static assets)
        if (req.method !== 'OPTIONS') {
          await ActivityLog.create({
            userId: req.userId || null,
            action: `${req.method} ${req.path}`,
            resource: resource || 'system',
            resourceId: req.params?.id || null,
            details: {
              method: req.method,
              path: req.path,
              query: req.query,
              statusCode: res.statusCode,
            },
            ip: req.ip || req.connection?.remoteAddress,
            userAgent: req.get('user-agent'),
            level: res.statusCode >= 400 ? 'error' : 'info',
            statusCode: res.statusCode,
            duration,
          });
        }
      } catch (err) {
        logger.error('Activity log write failed:', err);
      }
    });

    next();
  };
};
