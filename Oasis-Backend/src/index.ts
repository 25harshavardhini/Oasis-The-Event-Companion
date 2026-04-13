import Fastify, { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import cors from '@fastify/cors';
import { dashboardRoutes } from './modules/venue-intelligence/presentation/http/get-attendee-dashboard.controller';
import { venuesRoutes } from './modules/venue-intelligence/presentation/http/get-venues.controller';
import { conciergeRoutes } from './modules/concierge/presentation/http/post-concierge-query.controller';
import { queueRoutes } from './modules/queue-monitoring/presentation/http/get-nearby-queues.controller';

const server: FastifyInstance = Fastify({
  logger: true, // Standard logging (better for Cloud Run and avoids pino-pretty errors)
});

async function main() {
  // 1. Register Plugins
  await server.register(cors, {
    origin: '*', // Allow our Next.js frontend to call this locally and in cloud
  });

  // 2. Register Routes
  server.get('/health', async () => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  });

  server.register(dashboardRoutes, { prefix: '/v1/attendee' });
  server.register(venuesRoutes, { prefix: '/v1' });
  server.register(conciergeRoutes, { prefix: '/v1' });
  server.register(queueRoutes, { prefix: '/v1' });

  // Global Error Handler for clean Hackathon API responses
  server.setErrorHandler((error, request, reply) => {
    server.log.error(error);
    reply.status(error.statusCode || 500).send({
      error: {
        code: error.code || 'INTERNAL_ERROR',
        message: error.message || 'An unexpected error occurred.',
      },
    });
  });

  // 3. Start Server
  try {
    const port = Number(process.env.PORT) || 8080;
    const host = process.env.HOST || '0.0.0.0';
    await server.listen({ port, host });
    
    server.log.info(`🚀 Oasis Event Companion Backend is running on http://${host}:${port}`);
    server.log.info(`Endpoints:`);
    server.log.info(`- GET http://${host}:${port}/health`);
    server.log.info(`- GET http://${host}:${port}/v1/attendee/dashboard`);
  } catch (err) {
    server.log.error(err);
    process.exit(1);
  }
}

main();
