import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { prisma } from './config/db.js';
import referralRoutes from './routes/referralRoutes.js';
import profileRoutes from './routes/profileRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable reverse proxy trust (for Nginx, Docker, Cloudflare, Heroku, Render, Railway)
app.set('trust proxy', 1);

// Middleware
const allowedOrigins = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((url) => url.trim())
  : ['*'];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin || allowedOrigins.includes('*') || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true); // Fallback permissive for smooth client operations
    },
    credentials: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Root Service Info
app.get('/', (_req, res) => {
  res.json({
    service: 'Calafdoon Backend API (MVC)',
    version: '1.0.0',
    environment: process.env.NODE_ENV || 'production',
    status: 'running',
    health: '/health',
    timestamp: new Date().toISOString(),
  });
});

// Comprehensive Health & Database Check
app.get('/health', async (_req, res) => {
  try {
    await prisma.$runCommandRaw({ ping: 1 });
    res.json({
      status: 'ok',
      service: 'Calafdoon Backend API (MVC)',
      database: 'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    res.status(503).json({
      status: 'degraded',
      service: 'Calafdoon Backend API (MVC)',
      database: 'disconnected',
      error: error instanceof Error ? error.message : 'Database ping failed',
      timestamp: new Date().toISOString(),
    });
  }
});

// Mount Routes
app.use('/api/referral', referralRoutes);
app.use('/api/profiles', profileRoutes);

// Error handling middleware
app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error('Unhandled error:', err);
  const message = err instanceof Error ? err.message : 'Internal Server Error';
  res.status(500).json({ ok: false, error: message });
});

// Start Server
const server = app.listen(PORT, () => {
  console.log(`🚀 Calafdoon Backend running on port ${PORT} [env: ${process.env.NODE_ENV || 'production'}]`);
});

// Graceful Shutdown for Container & Process Managers (Docker, PM2, Kubernetes)
const handleShutdown = async (signal: string) => {
  console.log(`\n${signal} received. Initiating graceful shutdown...`);
  server.close(async () => {
    console.log('HTTP server closed.');
    try {
      await prisma.$disconnect();
      console.log('Database connections closed.');
    } catch (e) {
      console.error('Error disconnecting database:', e);
    }
    process.exit(0);
  });

  // Force exit after 10s if graceful shutdown hangs
  setTimeout(() => {
    console.error('Forced shutdown after timeout.');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => handleShutdown('SIGTERM'));
process.on('SIGINT', () => handleShutdown('SIGINT'));

