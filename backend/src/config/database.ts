import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/survey_platform';

// Cached connection promise across serverless invocations
let cachedPromise: Promise<typeof mongoose> | null = null;

// Connect to MongoDB (with serverless connection caching)
export const connectDatabase = async (): Promise<boolean> => {
  // If already connected, reuse existing connection
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  // If connection is in progress, await it
  if (mongoose.connection.readyState === 2 && cachedPromise) {
    try {
      await cachedPromise;
      return (mongoose.connection.readyState as number) === 1;
    } catch {
      cachedPromise = null;
    }
  }

  const uri = process.env.MONGODB_URI || MONGODB_URI;

  try {
    if (!cachedPromise) {
      cachedPromise = mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
        retryWrites: true,
        w: 'majority'
      });
    }

    await cachedPromise;
    console.log('✅ MongoDB Atlas connection successful');
    return true;
  } catch (error) {
    cachedPromise = null;
    console.error('❌ MongoDB connection failed:', error);
    return false;
  }
};

// Test database connection
export const testConnection = async (): Promise<boolean> => {
  try {
    if (mongoose.connection.readyState === 1) {
      return true;
    }
    return await connectDatabase();
  } catch (error) {
    console.error('❌ Database connection test failed:', error);
    return false;
  }
};

// Graceful shutdown
export const closeDatabase = async (): Promise<void> => {
  try {
    cachedPromise = null;
    await mongoose.connection.close();
    console.log('📊 MongoDB connection closed');
  } catch (error) {
    console.error('❌ Error closing MongoDB connection:', error);
  }
};

// Handle connection events
mongoose.connection.on('connected', () => {
  console.log('📊 Mongoose connected to MongoDB');
});

mongoose.connection.on('error', (error) => {
  console.error('❌ Mongoose connection error:', error);
});

mongoose.connection.on('disconnected', () => {
  cachedPromise = null;
  console.log('📊 Mongoose disconnected from MongoDB');
});