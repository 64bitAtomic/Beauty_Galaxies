// prisma/prisma.js
const { PrismaClient } = require('@prisma/client');

// Create ONE prisma instance only
let prisma;

if (!global.__prisma) {
  global.__prisma = new PrismaClient({
    datasources: {
      db: {
        url: process.env.DATABASE_URL
      }
    }
  });
}

prisma = global.__prisma;

module.exports = prisma;
