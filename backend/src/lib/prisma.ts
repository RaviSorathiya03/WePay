import { PrismaClient } from '../../generated/prisma';

// This setup prevents multiple instances of PrismaClient from being created
// in the development environment due to hot-reloading.

// Declare a global variable to hold the PrismaClient instance.
declare global {
  var prisma: PrismaClient | undefined;
}

// Check if a PrismaClient instance already exists on the global object,
// if not, create a new one. In production, 'globalThis.prisma' will always
// be undefined, so a new instance is always created.
const client = globalThis.prisma || new PrismaClient();

// In development, assign the created client to the global object.
if (process.env.NODE_ENV !== 'production') {
  globalThis.prisma = client;
}

// Export the single, shared instance of PrismaClient.
export default client;
