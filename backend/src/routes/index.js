import { Router } from 'express';
import { authRoutes } from './authRoutes.js';
import { productRoutes } from './productRoutes.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

export const apiRoutes = Router();

apiRoutes.use('/auth', authRoutes);
apiRoutes.use('/products', productRoutes);
apiRoutes.get('/account/me', authMiddleware, (req, res) => {
  res.json({ success: true, data: req.user });
});
