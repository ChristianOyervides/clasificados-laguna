import express from 'express';
import cors from 'cors';
import { loggerMiddleware } from './middleware/loggerMiddleware.js';
import { errorMiddleware } from './middleware/errorMiddleware.js';
import authRoutes from './routes/authRoutes.js';
import anunciosRoutes from './routes/anunciosRoutes.js';

const app = express();

const corsOrigin = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: corsOrigin }));
app.use(express.json());
app.use(loggerMiddleware);

app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'clasificados-laguna-api'});
});

app.use('/api/auth', authRoutes);
app.use('/api/anuncios', anunciosRoutes);

app.use((_req, res) => {
    res.status(404).json({ message: 'Ruta no encontrada'});
});

app.use(errorMiddleware);

export default app;