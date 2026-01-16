const fastify = require('fastify')({ logger: true });
const jwt = require('@fastify/jwt');
const bcrypt = require('bcrypt');

fastify.register(jwt, {
  secret: process.env.JWT_SECRET || 'supersecret'
});

fastify.get('/health', async (request, reply) => {
  return { status: 'ok' };
});

const start = async () => {
  try {
    await fastify.listen({ port: 3001 });
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};

start();

module.exports = fastify;
