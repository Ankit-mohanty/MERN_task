import { ApiError } from '../utils/ApiError.js';
import { HTTP_STATUS } from '../constants/index.js';

/**
 * Middleware factory for Zod schema validation
 */
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.errors.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    return next(
      new ApiError(HTTP_STATUS.BAD_REQUEST, 'Validation failed', errors)
    );
  }

  // Replace req.body with parsed/transformed data
  req.body = result.data;
  next();
};

/**
 * Middleware for validating query parameters
 */
export const validateQuery = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.query);

  if (!result.success) {
    const errors = result.error.errors.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    return next(
      new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid query parameters', errors)
    );
  }

  req.query = result.data;
  next();
};

/**
 * Middleware for validating route parameters
 */
export const validateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);

  if (!result.success) {
    const errors = result.error.errors.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    return next(
      new ApiError(HTTP_STATUS.BAD_REQUEST, 'Invalid route parameters', errors)
    );
  }

  req.params = result.data;
  next();
};
