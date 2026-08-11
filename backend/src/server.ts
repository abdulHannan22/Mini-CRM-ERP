import app from './app';
import { prisma } from './utils/prisma';

const PORT = process.env.PORT || 6000;

const startServer = async () => {
  try {
    await prisma.$connect();
    console.log('[Database]: Successfully connected to database via Prisma ORM');

    app.listen(PORT, () => {
      console.log(`[Server]: Mini ERP + CRM API listening on port ${PORT}`);
      console.log(`[Server]: Health check available at http://localhost:${PORT}/health`);
    });
  } catch (error) {
    console.error('[Server Error]: Failed to start server:', error);
    process.exit(1);
  }
};

startServer();
