/**
 * Zod request body validator middleware.
 */
export const validateBody = (schema) => (req, _res, next) => {
  const parsed = schema.safeParse(req.body);

  if (!parsed.success) {
    const error = new Error(parsed.error.issues.map((i) => i.message).join(', '));
    error.statusCode = 422;
    error.code = 'VALIDATION_ERROR';
    throw error;
  }

  req.body = parsed.data;
  next();
};
