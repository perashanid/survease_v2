import dotenv from 'dotenv';
dotenv.config();

// Validate required environment variables
function validateEnvironment() {
  const required = ['MONGODB_URI', 'JWT_SECRET'];
  const missing = required.filter(key => !process.env[key]);
  
  if (missing.length > 0) {
    console.error('❌ Missing required environment variables:', missing.join(', '));
    console.error('Please configure these in your .env or Vercel dashboard');
    if (!process.env.VERCEL && process.env.NODE_ENV !== 'test') {
      process.exit(1);
    }
  } else {
    console.log('✅ Environment variables validated');
  }
}

validateEnvironment();

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import path from 'path';
import { connectDatabase } from './config/database';
import authRoutes from './routes/auth';

const app = express();
const PORT = process.env.PORT || 8000;

// Trust proxy (required for Vercel and reverse proxies)
app.set('trust proxy', 1);

// Compression middleware - compress all responses
app.use(compression({
  filter: (req, res) => {
    if (req.headers['x-no-compression']) {
      return false;
    }
    return compression.filter(req, res);
  },
  level: 6 // Balance between speed and compression ratio
}));

// Security middleware with relaxed CSP for production
app.use(helmet({
  contentSecurityPolicy: false, // Disable CSP since we're serving frontend from same origin
  crossOriginEmbedderPolicy: false
}));

// CORS configuration (supports relative requests and external origins with credentials)
const corsOptions = {
  origin: true,
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
};
app.use(cors(corsOptions));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path} - Origin: ${req.get('Origin')}`);
  next();
});

// Rate limiting - more lenient for development
const isDevelopment = process.env.NODE_ENV !== 'production';
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000'), // 1 minute
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || (isDevelopment ? '5000' : '1000')), // Higher limit in dev
  standardHeaders: true,
  legacyHeaders: false,
  skip: (req) => {
    // Skip rate limiting for health checks and in development for localhost
    if (req.path === '/health') return true;
    if (isDevelopment && (req.ip === '127.0.0.1' || req.ip === '::1' || req.ip === '::ffff:127.0.0.1')) {
      return true;
    }
    return false;
  },
  handler: (req, res) => {
    console.log(`Rate limit exceeded for IP: ${req.ip}, Path: ${req.path}`);
    res.status(429).json({
      success: false,
      error: {
        code: 'RATE_LIMIT_EXCEEDED',
        message: 'Too many requests, please try again later'
      }
    });
  }
});
app.use(limiter);

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'Survey Platform API is running',
    timestamp: new Date().toISOString()
  });
});

// Root API info endpoint
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: 'SurvEase API is running',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Database readiness middleware for serverless requests
app.use(async (req, res, next) => {
  // Skip DB connection for static files and health checks
  if (req.path === '/health' || req.path === '/api/health' || req.path === '/api') {
    return next();
  }

  try {
    const isConnected = await connectDatabase();
    if (!isConnected && process.env.NODE_ENV === 'production') {
      return res.status(503).json({
        success: false,
        error: {
          code: 'DATABASE_UNAVAILABLE',
          message: 'Database connection failed. Please ensure MONGODB_URI is correctly configured.'
        }
      });
    }
    next();
  } catch (err) {
    console.error('Database connection middleware error:', err);
    return res.status(500).json({
      success: false,
      error: {
        code: 'DATABASE_ERROR',
        message: 'Internal server error while connecting to database'
      }
    });
  }
});

// Import all routes
import healthRoutes from './routes/health';
import surveyRoutes from './routes/surveys';
import invitationRoutes from './routes/invitations';
import statsRoutes from './routes/stats';
import contactRoutes from './routes/contact';
import publicRoutes from './routes/public';
import analyticsRoutes from './routes/analytics';
import segmentsRoutes from './routes/segments';
import attentionRoutes from './routes/attention';
import qualityRoutes from './routes/quality';
import aiRoutes from './routes/ai';
import predictionsRoutes from './routes/predictions';
import notificationRoutes from './routes/notifications';
import profileRoutes from './routes/profile';
import adminRoutes from './routes/admin';
import reciprocalRoutes from './routes/reciprocal';

// API routes with /api prefix
app.use('/api/health', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/surveys', surveyRoutes);
app.use('/api/surveys', invitationRoutes);
app.use('/api/surveys', qualityRoutes);
app.use('/api/surveys', aiRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/contact', contactRoutes);
app.use('/api/public', publicRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/segments', segmentsRoutes);
app.use('/api/attention', attentionRoutes);
app.use('/api/predictions', predictionsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/profile', profileRoutes);
app.use('/api', reciprocalRoutes);

// Serve static files from frontend build (for standalone production servers, not Vercel)
if (process.env.NODE_ENV === 'production' && !process.env.VERCEL) {
  const frontendPath = path.join(__dirname, '../../frontend/dist');
  app.use(express.static(frontendPath));
  
  // Handle React routing - send all non-API requests to index.html
  app.get('*', (req, res) => {
    res.sendFile(path.join(frontendPath, 'index.html'));
  });
} else {
  // 404 handler for development or serverless API
  app.use('*', (req, res) => {
    res.status(404).json({
      success: false,
      error: {
        code: 'NOT_FOUND',
        message: 'Endpoint not found'
      }
    });
  });
}

// Global error handler
app.use((error: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Unhandled error:', error);
  
  res.status(500).json({
    success: false,
    error: {
      code: 'INTERNAL_ERROR',
      message: 'Internal server error'
    }
  });
});

// Initialize database connection for serverless
let dbConnected = false;

async function initializeDatabase() {
  if (!dbConnected) {
    try {
      const connected = await connectDatabase();
      if (connected) {
        dbConnected = true;
        console.log('📊 Database connected successfully');
      }
    } catch (error) {
      console.error('❌ Failed to connect to database:', error);
    }
  }
}

// Initialize database connection
initializeDatabase();

// Verify email configuration on startup
console.log('='.repeat(80));
console.log('📧 EMAIL CONFIGURATION CHECK ON STARTUP');
console.log('SMTP_HOST:', process.env.SMTP_HOST || '❌ NOT SET');
console.log('SMTP_PORT:', process.env.SMTP_PORT || '❌ NOT SET');
console.log('SMTP_SECURE:', process.env.SMTP_SECURE || '❌ NOT SET');
console.log('SMTP_USER:', process.env.SMTP_USER ? '✅ SET' : '❌ NOT SET');
console.log('SMTP_PASSWORD:', process.env.SMTP_PASSWORD ? '✅ SET' : '❌ NOT SET');
console.log('EMAIL_FROM:', process.env.EMAIL_FROM || '❌ NOT SET');
console.log('FRONTEND_URL:', process.env.FRONTEND_URL || '❌ NOT SET');
console.log('='.repeat(80));

// Start server (for local development)
async function startServer() {
  try {
    // Connect to database
    await initializeDatabase();

    // Start HTTP server
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Database connected successfully`);
      console.log(`🔒 Authentication system ready`);
      console.log(`🌐 CORS enabled for: ${corsOptions.origin}`);
    });

  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('📊 Received SIGTERM, shutting down gracefully');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('📊 Received SIGINT, shutting down gracefully');
  process.exit(0);
});

// Start the server only if running directly (not in serverless)
if (require.main === module) {
  startServer();
}

export { app };
export default app;