import { verifyAccessToken } from '../utils/jwt.js';

/**
 * JWT auth middleware enforcing Bearer token validation.
 */
export const authMiddleware = (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith('Bearer ')) {
    const error = new Error('Missing or invalid Authorization header');
    error.statusCode = 401;
    throw error;
  }

  const token = authHeader.split(' ')[1];
  req.user = verifyAccessToken(token);
  next();
};
