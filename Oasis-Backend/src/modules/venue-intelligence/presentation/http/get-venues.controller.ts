import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function venuesRoutes(fastify: FastifyInstance) {
  fastify.get('/venues', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const venues = await prisma.venue.findMany({
        select: {
          id: true,
          name: true,
          phase: true
        }
      });
      return venues;
    } catch (error) {
      fastify.log.error(error);
      return reply.status(500).send({ error: 'Failed to fetch venues' });
    }
  });
}
