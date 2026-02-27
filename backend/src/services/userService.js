import bcrypt from 'bcryptjs';
import { query } from '../config/db.js';

export const createUser = async ({ email, password, fullName }) => {
  const hashedPassword = await bcrypt.hash(password, 12);
  const sql = `INSERT INTO users (email, password_hash, full_name)
               VALUES ($1, $2, $3)
               RETURNING id, email, full_name, created_at`;
  const values = [email.toLowerCase(), hashedPassword, fullName];
  const { rows } = await query(sql, values);
  return rows[0];
};

export const findUserByEmail = async (email) => {
  const sql = 'SELECT id, email, password_hash, full_name FROM users WHERE email = $1 LIMIT 1';
  const { rows } = await query(sql, [email.toLowerCase()]);
  return rows[0] || null;
};
