import mongoose from 'mongoose';
import { serverEnv } from './env.ts';

let connectionState: {
  connected: boolean;
  configured: boolean;
  lastError: string | null;
} = {
  connected: false,
  configured: Boolean(serverEnv.mongodbUri),
  lastError: null,
};

export function getDbStatus() {
  const ready = mongoose.connection.readyState === 1;
  return {
    connected: ready,
    configured: Boolean(serverEnv.mongodbUri),
    readyState: mongoose.connection.readyState,
    lastError: ready ? null : connectionState.lastError,
  };
}

export function isDbConnected(): boolean {
  return mongoose.connection.readyState === 1;
}

export async function connectDatabase(): Promise<boolean> {
  mongoose.set('bufferCommands', false);

  if (!serverEnv.mongodbUri) {
    connectionState = {
      connected: false,
      configured: false,
      lastError: 'MONGODB_URI environment variable is not configured.',
    };
    console.warn('[Database] MONGODB_URI is not configured. Running without persistent DB.');
    return false;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(serverEnv.mongodbUri, {
      serverSelectionTimeoutMS: 8000,
      maxPoolSize: 10,
    });
    connectionState = {
      connected: true,
      configured: true,
      lastError: null,
    };
    console.log('[Database] Connected to MongoDB.');
    return true;
  } catch (err) {
    const message = err instanceof Error ? err.message : 'MongoDB connection failed.';
    connectionState = {
      connected: false,
      configured: true,
      lastError: message,
    };
    console.error('[Database] Connection error:', message);
    return false;
  }
}
