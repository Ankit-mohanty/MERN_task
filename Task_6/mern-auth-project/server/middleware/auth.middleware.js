import { verifyToken } from '../config/jwt.js';
import User from '../models/User.js';
import AppError from '../utils/AppError.js';
import asyncHandler from '../utils/asyncHandler.js';
import { HTTP_STATUS, MESSAGES } from '../constants/index.js';

/**
 * Protect routes - verify JWT and attach user to request
 */
export const protect = asyncHandler(async (req, res, next) => {
  let token;

  // Support both Bearer token and HTTP-only cookie
  if (req.headers.authorization?.startsWith('Bearer ')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies?.token) {
    token = req.cookies.token;
  }

  if (!token) {
    throw new AppError(MESSAGES.AUTH.UNAUTHORIZED, HTTP_STATUS.UNAUTHORIZED);
  }

  let decoded;
  try {
    decoded = verifyToken(token);
  } catch {
    throw new AppError(MESSAGES.AUTH.TOKEN_INVALID, HTTP_STATUS.UNAUTHORIZED);
  }

  const user = await User.findById(decoded.id).select('-password');
  if (!user || !user.isActive) {
    throw new AppError(MESSAGES.AUTH.USER_NOT_FOUND, HTTP_STATUS.UNAUTHORIZED);
  }

  req.user = user;
  next();
});

/**
 * Restrict routes to specific roles
 */
export const restrictTo = (...roles) =>
  (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return next(new AppError(MESSAGES.AUTH.FORBIDDEN, HTTP_STATUS.FORBIDDEN));
    }
    next();
  };
