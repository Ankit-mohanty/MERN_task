import logger from '../config/logger.js';
import { HTTP_STATUS } from '../constants/index.js';

class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    Error.captureStackTrace(this, this.constructor);
  }
}

const handleCastError = (err) => {
  const message = `Invalid ${err.path}: ${err.value}`;
  return new AppError(message, HTTP_STATUS.BAD_REQUEST);
};

const handleDuplicateKeyError = (err) => {
  const field = Object.keys(err.keyValue)[0];
  const message = `${field} already exists. Please use a different value.`;
  return new AppError(message, HTTP_STATUS.CONFLICT);
};

const handleValidationError = (err) => {
  const errors = Object.values(err.errors).map((e) => ({
    field: e.path,
    message: e.message,
  }));
  return { message: 'Validation failed', errors, statusCode: HTTP_STATUS.UNPROCESSABLE };
};

const handleJWTError = () =>
  new AppError('Invalid token. Please log in again.', HTTP_STATUS.UNAUTHORIZED);

const handleJWTExpiredError = () =>
  new AppError('Your token has expired. Please log in again.', HTTP_STATUS.UNAUTHORIZED);

const globalErrorHandler = (err, req, res, next) => {
  let error = { ...err };
  error.message = err.message;
  error.statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;

  // Log the error
  logger.error(`${error.statusCode} - ${error.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`, {
    stack: err.stack,
    body: req.body,
  });

  // Mongoose CastError (invalid ObjectId)
  if (err.name === 'CastError') error = handleCastError(err);

  // MongoDB duplicate key
  if (err.code === 11000) error = handleDuplicateKeyError(err);

  // Mongoose ValidationError
  if (err.name === 'ValidationError') {
    const handled = handleValidationError(err);
    return res.status(handled.statusCode).json({
      success: false,
      message: handled.message,
      errors: handled.errors,
    });
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') error = handleJWTError();
  if (err.name === 'TokenExpiredError') error = handleJWTExpiredError();

  // Send response
  const statusCode = error.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const message =
    statusCode === HTTP_STATUS.INTERNAL_SERVER_ERROR && process.env.NODE_ENV === 'production'
      ? 'Something went wrong. Please try again later.'
      : error.message;

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
};

const notFoundHandler = (req, res, next) => {
  const error = new AppError(`Route ${req.originalUrl} not found`, HTTP_STATUS.NOT_FOUND);
  next(error);
};

export { AppError, globalErrorHandler, notFoundHandler };
