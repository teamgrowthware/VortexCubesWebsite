import 'dotenv/config';
import path from 'path';
import cors from 'cors';
import express from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import { connectDB } from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import benchResourceRoutes from './routes/benchResourceRoutes.js';
import messageRoutes from './routes/messageRoutes.js';
import { errorHandler, notFound } from './middleware/errorMiddleware.js';
// import { seedAdmin } from './seed/admin.js';

// import { seedAdmin } from './seed/admin.js';

const app = express();
const port = process.env.PORT || 5000;
app.set('trust proxy', 1);
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const configuredOrigins = [
  ...clientOrigin.split(',').map((origin) => origin.trim()),
];
const allowedOrigins = new Set(configuredOrigins.filter(Boolean));

function isAllowedOrigin(origin) {
  if (!origin) return true;
  if (allowedOrigins.has(origin)) return true;

  try {
    const url = new URL(origin);
    return (
      (url.protocol === 'http:' && (url.hostname === 'localhost' || url.hostname === '127.0.0.1')) ||
      (url.protocol === 'https:' && url.hostname.endsWith('.vercel.app')) ||
      (url.protocol === 'https:' && (url.hostname === 'vortexcubes.com' || url.hostname.endsWith('.vortexcubes.com')))
    );
  } catch {
    return false;
  }
}

app.use(
  cors({
    origin: (origin, callback) => {
      callback(null, isAllowedOrigin(origin));
    },
    credentials: true,
  })
);
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
  })
);
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(path.join(process.cwd(), 'uploads')));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 40,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  message: { message: 'Too many authentication attempts. Please try again later.' },
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authLimiter, authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api', messageRoutes);
app.use('/api/bench-resources', benchResourceRoutes);

app.use(notFound);
app.use(errorHandler);

connectDB()
  .then(async () => {
    // await seedAdmin();
    app.listen(port, () => {
      console.log(`API server running on port ${port}`);
    });
  })
  .catch((error) => {
    console.error('Failed to start API server:', error.message);
    process.exit(1);
  });
