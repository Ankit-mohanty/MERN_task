import { HTTP_STATUS, MESSAGES } from '../constants/index.js';

/**
 * Middleware factory for Zod schema validation
 */
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);

  if (!result.success) {
    const errors = result.error.errors.map((err) => ({
      field: err.path.join('.'),
      message: err.message,
    }));

    return res.status(HTTP_STATUS.UNPROCESSABLE_ENTITY).json({
      success: false,
      message: MESSAGES.VALIDATION.INVALID_INPUT,
      errors,
    });
  }

  req.body = result.data;
  next();
};

export default validate;
