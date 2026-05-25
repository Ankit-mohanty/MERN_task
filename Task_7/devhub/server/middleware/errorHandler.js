import mongoose from 'mongoose';
import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/index.js';

/**
 * Convert known errors to ApiError instances
 */
const handleCastError = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new ApiError(HTTP_STATUS.BAD_REQUEST, message);
};

const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];
  const message = `Duplicate value: ${field} '${value}' already exists`;
  return new ApiError(HTTP_STATUS.CONFLICT, message);
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((el) => ({
    field: el.path,
    message: el.message,
  }));
  return new ApiError(HTTP_STATUS.BAD_REQUEST, 'Validation failed', errors);
};

const handleJWTError = () =>
  new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Invalid token. Please log in again.');

const handleJWTExpiredError = () =>
  new ApiError(HTTP_STATUS.UNAUTHORIZED, 'Your token has expired. Please log in again.');

/**
 * Global error handling middleware
 */
const errorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // Log in development
  if (process.env.NODE_ENV === 'development') {
    console.error('💥 ERROR:', err);
  }

  // Handle Mongoose CastError
  if (err instanceof mongoose.Error.CastError) {
    error = handleCastError(err);
  }

  // Handle Mongoose Duplicate Key Error
  if (err.code === 11000) {
    error = handleDuplicateKeyError(err);
  }

  // Handle Mongoose Validation Error
  if (err instanceof mongoose.Error.ValidationError) {
    error = handleValidationError(err);
  }

  // Handle JWT Errors
  if (err.name === 'JsonWebTokenError') {
    error = handleJWTError();
  }

  if (err.name === 'TokenExpiredError') {
    error = handleJWTExpiredError();
  }

  // Send response
  res.status(error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR).json({
    success: false,
    message: error.message || 'Internal Server Error',
    errors: error.errors?.length > 0 ? error.errors : undefined,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

export default errorHandler;
