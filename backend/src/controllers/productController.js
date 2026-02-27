import { query } from '../config/db.js';

export const listProducts = async (_req, res) => {
  const sql = `SELECT p.id, p.name, p.slug, p.description, p.price, p.currency, p.inventory,
                      c.name AS category_name
               FROM products p
               LEFT JOIN categories c ON c.id = p.category_id
               WHERE p.is_active = TRUE
               ORDER BY p.created_at DESC`;
  const { rows } = await query(sql);
  return res.json({ success: true, data: rows });
};
