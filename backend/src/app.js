import 'express-async-errors';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import csrf from 'csurf';
import express from 'express';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env.js';
import { errorHandler } from './middleware/errorHandler.js';
import { apiRoutes } from './routes/index.js';

const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin, credentials: true }));
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 250 }));
app.use(csrf({ cookie: { httpOnly: true, sameSite: 'strict', secure: env.cookieSecure } }));

app.get('/health', (_req, res) => res.json({ ok: true }));
app.get('/csrf-token', (req, res) => res.json({ csrfToken: req.csrfToken() }));
app.use('/api/v1', apiRoutes);

app.use(errorHandler);

export default app;
