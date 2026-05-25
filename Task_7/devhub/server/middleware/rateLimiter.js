import rateLimit from 'express-rate-limit';
import { HTTP_STATUS, MESSAGES } from '../constants/index.js';

const createRateLimiter = (options = {}) => {
  return rateLimit({
    windowMs: options.windowMs || parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000,
    max: options.max || parseInt(process.env.RATE_LIMIT_MAX) || 100,
    standardHeaders: true,
    legacyHeaders: false,
    message: {
      success: false,
      message: options.message || MESSAGES.RATE_LIMIT_EXCEEDED,
      retryAfter: Math.ceil((options.windowMs || 15 * 60 * 1000) / 1000 / 60) + ' minutes',
    },
    statusCode: HTTP_STATUS.TOO_MANY_REQUESTS,
    handler: (req, res, next, options) => {
      console.warn(`🚫 Rate limit exceeded: ${req.ip} → ${req.path}`);
      res.status(options.statusCode).json(options.message);
    },
  });
};

// General API rate limiter
export const generalLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 200,
});

// Strict limiter for auth routes
export const authLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10,
  message: 'Too many authentication attempts. Please try again in 15 minutes.',
});

// External API limiter (more restrictive)
export const externalApiLimiter = createRateLimiter({
  windowMs: 60 * 1000, // 1 minute
  max: 30,
  message: 'Too many external API requests. Please slow down.',
});

export default createRateLimiter;
