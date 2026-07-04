// A single, shared PrismaClient for the whole app.
// Import this everywhere (const prisma = require('../lib/prisma')) instead of
// calling `new PrismaClient()` in each file — that would open too many DB
// connections.
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
