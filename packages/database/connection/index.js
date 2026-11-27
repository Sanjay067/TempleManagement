const dns = require('dns');
// Use Google Public DNS to reliably resolve MongoDB Atlas SRV records across all networks
try {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
} catch (e) {
  // Ignore in environments where setting DNS servers is restricted
}

const mongoose = require('mongoose');

let isConnected = false;

async function connectToDatabase(uri = process.env.DATABASE_URL || 'mongodb://localhost:27017/temple_management') {
  if (isConnected) {
    return mongoose.connection;
  }

  try {
    const conn = await mongoose.connect(uri, {
      autoIndex: true,
      serverSelectionTimeoutMS: 10000
    });
    isConnected = true;
    console.log(`[Database] Connected successfully`);
    return conn.connection;
  } catch (error) {
    console.error('[Database] Connection failed:', error);
    throw error;
  }
}

async function disconnectDatabase() {
  if (isConnected) {
    await mongoose.disconnect();
    isConnected = false;
  }
}

module.exports = {
  connectToDatabase,
  disconnectDatabase
};
