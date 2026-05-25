import passport from 'passport';
import { ApiError } from '../utils/ApiError.js';
import { MESSAGES, ROLES } from '../constants/index.js';

/**
 * Protect routes - requires valid JWT
 */
export const protect = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      const message = info?.message || MESSAGES.UNAUTHORIZED;
      return next(ApiError.unauthorized(message));
    }

    if (!user.isActive) {
      return next(ApiError.forbidden('Your account has been deactivated'));
    }

    req.user = user;
    next();
  })(req, res, next);
};

/**
 * Restrict access to specific roles
 */
export const restrictTo = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user?.role)) {
      return next(
        ApiError.forbidden('You do not have permission to perform this action')
      );
    }
    next();
  };
};

/**
 * Admin only middleware
 */
export const adminOnly = restrictTo(ROLES.ADMIN);

/**
 * Optional auth - attaches user if token present, doesn't fail if missing
 */
export const optionalAuth = (req, res, next) => {
  passport.authenticate('jwt', { session: false }, (err, user) => {
    if (!err && user) {
      req.user = user;
    }
    next();
  })(req, res, next);
};
