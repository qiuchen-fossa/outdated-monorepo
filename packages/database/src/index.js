const { PrismaClient } = require('@prisma/client');
const { Pool } = require('pg');
const redis = require('redis');

const prisma = new PrismaClient();

const pgPool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const redisClient = redis.createClient({
  url: process.env.REDIS_URL,
});

module.exports = {
  prisma,
  pgPool,
  redisClient,
};
