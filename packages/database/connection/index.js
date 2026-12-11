const mongoose = require('mongoose');

// Fail fast instead of waiting 10s for Mongoose command buffering when DB is offline.
mongoose.set('bufferCommands', false);

let isConnected = false;

mongoose.connection.on('connected', () => {
  isConnected = true;
});

mongoose.connection.on('disconnected', () => {
  isConnected = false;
});

mongoose.connection.on('error', () => {
  isConnected = false;
});

function isDatabaseConnected() {
  return isConnected && mongoose.connection.readyState === 1;
}

async function connectToDatabase(uri = process.env.DATABASE_URL || 'mongodb://localhost:27017/temple_management') {
  if (isDatabaseConnected()) {
    return mongoose.connection;
  }

  const isLocalUri = typeof uri === 'string' && (uri.includes('localhost') || uri.includes('127.0.0.1'));

  try {
    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 2000,
      ...(isLocalUri ? { family: 4 } : {})
    });
    isConnected = true;
    console.log(`[Database] Connected successfully to ${conn.connection.host}`);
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
  disconnectDatabase,
  isDatabaseConnected
};

