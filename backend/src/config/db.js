import pkg from 'pg';
import { env } from './env.js';

const { Pool } = pkg;

/**
 * PostgreSQL pool abstraction for query execution.
 */
export const db = new Pool({ connectionString: env.databaseUrl });

export const query = (text, params = []) => db.query(text, params);
