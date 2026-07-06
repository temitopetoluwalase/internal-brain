// src/lib/db.ts
import { Pool } from 'pg';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '../generated/prisma/client';

declare global {
  var prisma: PrismaClient | undefined;
}

// 1. Create a native PG connection pool using your connection string
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

// 2. Instantiate the Prisma driver adapter
const adapter = new PrismaPg(pool);

// 3. Pass the adapter to the Prisma 7 client constructor
export const db =
  globalThis.prisma ||
  new PrismaClient({
    adapter,
  });

if (process.env.NODE_ENV !== 'production') globalThis.prisma = db;
