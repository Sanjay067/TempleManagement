const dns = require('dns');
const mongoose = require('mongoose');

// Fail fast instead of waiting 10s for Mongoose command buffering when DB is offline.
mongoose.set('bufferCommands', false);

let isConnected = false;

mongoose.connection.on('connected', () => {
  isConnected = true;
});

mongoose.connection.on('reconnected', () => {
  isConnected = true;
  console.log('[Database] Reconnected to MongoDB');
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
  if (process.env.NODE_ENV !== 'test') {
    console.warn('[Database] Disconnected from MongoDB');
  }
});

mongoose.connection.on('error', (err) => {
  isConnected = false;
  if (process.env.NODE_ENV !== 'test') {
    console.error('[Database] Connection error:', err?.message || err);
  }
});

function isDatabaseConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}

async function ensureDatabaseConnected(uri = process.env.DATABASE_URL || 'mongodb://localhost:27017/temple_management') {
  if (mongoose.connection.readyState === 1) {
    isConnected = true;
    return mongoose.connection;
  }

  if (mongoose.connection.readyState === 2) {
    try {
      await mongoose.connection.asPromise();
      if (mongoose.connection.readyState === 1) {
        isConnected = true;
        return mongoose.connection;
      }
    } catch {
      // Fall through to explicit reconnect attempt
    }
  }

  return connectToDatabase(uri);
}

async function connectToDatabase(uri = process.env.DATABASE_URL || 'mongodb://localhost:27017/temple_management') {
  if (isDatabaseConnected()) {
    return mongoose.connection;
  }

  const isSrvUri = typeof uri === 'string' && uri.startsWith('mongodb+srv://');
  const isLocalUri = typeof uri === 'string' && (uri.includes('localhost') || uri.includes('127.0.0.1'));

  if (isSrvUri) {
    // Use Google Public DNS for Atlas SRV resolution when needed
    try {
      dns.setServers(['8.8.8.8', '8.8.4.4']);
    } catch {
      // Ignore in environments where setting DNS servers is restricted
    }
  }

  try {
    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 4000,
      connectTimeoutMS: 4000,
      ...(isLocalUri ? { family: 4 } : {})
    });
    isConnected = true;
    console.log(`[Database] Connected successfully`);
    return conn.connection;
  } catch (error) {
    isConnected = false;
    console.error('[Database] Connection failed:', error);
    throw error;
  }
}

async function disconnectDatabase() {
  if (isDatabaseConnected()) {
    await mongoose.disconnect();
  }
  isConnected = false;
}

module.exports = {
  connectToDatabase,
  ensureDatabaseConnected,
  disconnectDatabase,
  isDatabaseConnected
};
