import { PrismaClient } from "../generated/prisma/client";

// Prevent creating multiple PrismaClient instances in development (hot reload)
const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma =
  globalForPrisma.prisma ||
  new PrismaClient({
    // log: ['query'], // uncomment for debugging
  });

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;
