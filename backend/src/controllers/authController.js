import bcrypt from 'bcryptjs';
import { createUser, findUserByEmail } from '../services/userService.js';
import { signAccessToken } from '../utils/jwt.js';

export const register = async (req, res) => {
  const existing = await findUserByEmail(req.body.email);
  if (existing) {
    const error = new Error('Email already registered');
    error.statusCode = 409;
    throw error;
  }

  const user = await createUser(req.body);
  const token = signAccessToken({ sub: user.id, email: user.email });

  return res.status(201).json({
    success: true,
    data: { user, token }
  });
};

export const login = async (req, res) => {
  const user = await findUserByEmail(req.body.email);

  if (!user || !(await bcrypt.compare(req.body.password, user.password_hash))) {
    const error = new Error('Invalid credentials');
    error.statusCode = 401;
    throw error;
  }

  const token = signAccessToken({ sub: user.id, email: user.email });
  return res.status(200).json({
    success: true,
    data: {
      token,
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name
      }
    }
  });
};
