const app = require('./app');
const env = require('./config/env');

let database;
try {
  database = require('@temple/database');
} catch {
  database = require('../../../packages/database');
}
const { connectToDatabase, disconnectDatabase } = database;

async function bootstrap() {
  try {
    // 0. Validate required secrets in production
    env.assertProductionConfig();

    // 1. Establish MongoDB connection
    await connectToDatabase(env.DATABASE_URL);

    // 2. Start HTTP listener
    const server = app.listen(env.PORT, () => {
      console.log(`[Client Server] Running on http://localhost:${env.PORT}`);
      console.log(`[Client Server] Temple: Sree Bathira Kaali Amman Kovil`);
      console.log(`[Client Server] Storage Pipeline: ${env.isCloudinaryConfigured ? 'Cloudinary CDN active' : 'Local disk fallback (/uploads)'}`);
    });

    // 3. Graceful shutdown handlers
    const shutdown = async (signal) => {
      console.log(`\n[Client Server] Received ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        try {
          await disconnectDatabase();
          console.log('[Client Server] Database disconnected. Process exiting.');
          process.exit(0);
        } catch (err) {
          console.error('[Client Server] Error during shutdown:', err);
          process.exit(1);
        }
      });
    };

    process.on('SIGINT', () => shutdown('SIGINT'));
    process.on('SIGTERM', () => shutdown('SIGTERM'));
  } catch (error) {
    console.error('[Client Server] Failed to bootstrap server:', error);
    process.exit(1);
  }
}

bootstrap();
