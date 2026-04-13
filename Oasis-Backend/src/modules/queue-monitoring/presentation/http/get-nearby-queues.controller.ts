import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface NearbyQueuesQuery {
  category?: 'food' | 'restroom' | 'merch';
  venueId?: string;
}

export async function queueRoutes(fastify: FastifyInstance) {
  
  fastify.get('/queues/nearby', async (request: FastifyRequest<{ Querystring: NearbyQueuesQuery }>, reply: FastifyReply) => {
    const { category, venueId = 'phoenix-palassio-lucknow' } = request.query;

    const queues = await prisma.queue.findMany({
      where: {
        ...(category ? { category } : {}),
        venueId,
      },
      orderBy: [
        { estimatedWaitMin: 'asc' },
        { distanceMeters: 'asc' }
      ]
    });

    return queues;
  });
}
