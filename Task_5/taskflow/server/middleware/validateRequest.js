// server/middleware/validateRequest.js

/**
 * Factory that returns an Express middleware which validates
 * req.body against the provided Joi schema.
 */
const validateRequest = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, {
    abortEarly: false,   // collect ALL errors, not just the first
    stripUnknown: true,  // remove keys not in schema
    convert: true,
  });

  if (error) {
    const errors = error.details.map((d) => ({
      field: d.path.join('.'),
      message: d.message,
    }));
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  req.body = value; // replace with cleaned/coerced values
  next();
};

export default validateRequest;
