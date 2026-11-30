import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

dotenv.config();

export const DEFAULT_DATABASE_URL =
  'mongodb+srv://raxayejclk_db_user:WMLdIvjCFSm0DndD@cluster0.fspljg5.mongodb.net/calafdoon?retryWrites=true&w=majority';

// Ensure DATABASE_URL is always set even if missing in host environment
if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = DEFAULT_DATABASE_URL;
}

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    datasources: {
      db: {
        url: process.env.DATABASE_URL || DEFAULT_DATABASE_URL,
      },
    },
    log: process.env.NODE_ENV === 'development' ? ['warn', 'error'] : ['error'],
  });

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;
