/**
 * Request Validation Middleware
 * TODO: Backend developers - implement validation using express-validator or Joi
 */
const validate = (schema) => (req, res, next) => {
  // Placeholder: Validate req.body against schema
  // const { error } = schema.validate(req.body);
  // if (error) return res.status(400).json({ success: false, message: error.details[0].message });
  next();
};

module.exports = { validate };
