import express, { Express, Request, Response } from 'express';
import cors from 'cors';
import { PORT, NODE_ENV, ALLOWED_ORIGINS } from './config.js';
import templatesRouter from './routes/templates.js';
import authRouter from './routes/auth.js';
import userRouter from './routes/user.js';
import { errorHandler } from './middleware/auth.js';

const app: Express = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// CORS configuration
app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || ALLOWED_ORIGINS.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  })
);

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    environment: NODE_ENV,
  });
});

// Routes
app.use('/api/templates', templatesRouter);
app.use('/api/auth', authRouter);
app.use('/api/user', userRouter);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
    path: req.path,
  });
});

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`
╔══════════════════════════════════════╗
║  Backend API Server Running          ║
╚══════════════════════════════════════╝

Environment: ${NODE_ENV}
Port: ${PORT}
CORS Origins: ${ALLOWED_ORIGINS.join(', ')}

Endpoints:
  GET  /health
  GET  /api/templates
  GET  /api/templates/:id
  POST /api/auth/login
  POST /api/auth/register
  GET  /api/user/saved (auth required)
  POST /api/user/save (auth required)
  POST /api/user/unsave (auth required)

Ready to accept requests ✓
  `);
});
