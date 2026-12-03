import type { VercelRequest, VercelResponse } from '@vercel/node';
import app from '../backend/src/app';
import { connectDatabase } from '../backend/src/config/database';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Ensure database is connected for this invocation
  try {
    await connectDatabase();
  } catch (error) {
    console.error('Failed to connect to database in serverless handler:', error);
  }

  // Normalize URL for Express routing
  if (req.url) {
    // If Vercel rewrote /api/... or passed without /api prefix
    if (!req.url.startsWith('/api') && !req.url.startsWith('/health')) {
      req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
    }
    // Clean any accidental duplicate prefix like /api/api/...
    if (req.url.startsWith('/api/api/')) {
      req.url = req.url.replace(/^\/api\/api\//, '/api/');
    }
  }

  return app(req, res);
}
