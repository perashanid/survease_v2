import type { VercelRequest, VercelResponse } from '@vercel/node';
import { app } from '../backend/src/app';
import { connectDatabase } from '../backend/src/config/database';

// Vercel serverless function handler
export default async function handler(req: VercelRequest, res: VercelResponse) {
  // Ensure database is connected for this invocation
  try {
    await connectDatabase();
  } catch (error) {
    console.error('Failed to connect to database in serverless handler:', error);
  }

  // Normalize URL for Express routing
  if (req.url) {
    // If Vercel rewrote /api/... ensure it has /api prefix
    if (!req.url.startsWith('/api') && !req.url.startsWith('/health')) {
      req.url = `/api${req.url.startsWith('/') ? '' : '/'}${req.url}`;
    }
  }

  return app(req, res);
}
