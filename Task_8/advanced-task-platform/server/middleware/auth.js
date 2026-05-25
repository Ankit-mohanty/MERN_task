import { verifyToken } from '../utils/jwt.js';
import User from '../models/User.js';
import { sendUnauthorized, sendForbidden } from '../utils/apiResponse.js';
import asyncHandler from '../utils/asyncHandler.js';
import logger from '../config/logger.js';

export const authenticate = asyncHandler(async (req, res, next) => {
  let token;

  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return sendUnauthorized(res, 'No authentication token provided');
  }

  try {
    const decoded = verifyToken(token);
    const user = await User.findById(decoded.id).select('-password');

    if (!user || !user.isActive) {
      return sendUnauthorized(res, 'User not found or deactivated');
    }

    req.user = user;
    req.userId = user._id.toString();
    logger.debug(`Authenticated user: ${user.email}`);
    next();
  } catch (err) {
    logger.warn(`JWT verification failed: ${err.message}`);
    return sendUnauthorized(res, 'Invalid or expired token');
  }
});

export const authorizeRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return sendUnauthorized(res);
    if (!roles.includes(req.user.role)) {
      return sendForbidden(res, 'You do not have permission to perform this action');
    }
    next();
  };
};
