import { sendBadRequest } from '../utils/apiResponse.js';
import logger from '../config/logger.js';

/**
 * Zod validation middleware factory
 * Validates req.body, req.query, or req.params against a Zod schema
 */
export const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const result = schema.safeParse(req[source]);

    if (!result.success) {
      const errors = result.error.errors.map((err) => ({
        field: err.path.join('.'),
        message: err.message,
      }));

      logger.debug('Validation failed:', errors);
      return sendBadRequest(res, 'Validation failed', errors);
    }

    // Replace with parsed (coerced/transformed) data
    req[source] = result.data;
    next();
  };
};
