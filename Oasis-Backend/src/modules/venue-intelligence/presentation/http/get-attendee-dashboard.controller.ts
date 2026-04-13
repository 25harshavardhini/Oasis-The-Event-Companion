import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import { PrismaClient } from '@prisma/client';
import { requestCollapser } from '../../../../shared/infrastructure/middleware/request-collapser';

const prisma = new PrismaClient();

// Collapse per-venue, not globally — so switching venue still causes a fresh fetch
const collapseDashboard = requestCollapser(
  (req) => `venue:${req.query.venueId || 'phoenix-palassio-lucknow'}:dashboard`
);

export async function dashboardRoutes(fastify: FastifyInstance) {

  fastify.get('/dashboard', async (
    request: FastifyRequest<{ Querystring: { venueId?: string } }>,
    reply: FastifyReply
  ) => {

    return collapseDashboard(request, reply, async () => {

      // Default to Phoenix Palassio if no venueId provided
      const venueId = request.query.venueId || 'phoenix-palassio-lucknow';

      const venueData = await prisma.venue.findUnique({
        where: { id: venueId },
        include: {
          zones: { orderBy: { densityScore: 'desc' } }, // Hottest zone first
          gates: { orderBy: { estimatedWaitMin: 'asc' } }, // Fastest gate first
          queues: { orderBy: { estimatedWaitMin: 'asc' } }, // Shortest queue first
          alerts: { where: { isActive: true }, orderBy: { severity: 'desc' } }
        }
      });

      if (!venueData) {
        return reply.status(404).send({
          error: {
            code: 'VENUE_NOT_FOUND',
            message: `No venue found with id: ${venueId}. Valid venues: phoenix-palassio-lucknow, phoenix-mall-greater-noida, narendra-modi-stadium-ahmedabad, wankhede-stadium-mumbai`
          }
        });
      }

      // Primary zone is the highest density zone (most urgent)
      const primaryZone = venueData.zones[0];
      // Recommended gate is the fastest one that is open
      const recommendedGate = venueData.gates.find(g => g.status === 'open') || venueData.gates[0];

      return {
        venueId: venueData.id,
        venueName: venueData.name,
        eventPhase: venueData.phase,
        currentZone: primaryZone?.name || 'Main Concourse',
        densityScore: primaryZone?.densityScore || 0,
        densityBand: primaryZone?.densityBand || 'low',
        updatedAt: primaryZone?.updatedAt?.toISOString() || new Date().toISOString(),
        recommendedGate: recommendedGate ? {
          id: recommendedGate.id,
          name: recommendedGate.name,
          estimatedWaitMin: recommendedGate.estimatedWaitMin,
          distanceMeters: recommendedGate.distanceMeters,
        } : null,
        gates: venueData.gates.map(g => ({
          id: g.id,
          name: g.name,
          status: g.status,
          estimatedWaitMin: g.estimatedWaitMin,
          distanceMeters: g.distanceMeters
        })),
        zones: venueData.zones.map(z => ({
          id: z.id,
          name: z.name,
          densityScore: z.densityScore,
          densityBand: z.densityBand,
          peopleCount: z.peopleCount,
        })),
        queues: venueData.queues.map(q => ({
          id: q.id,
          name: q.name,
          category: q.category,
          estimatedWaitMin: q.estimatedWaitMin,
          distanceMeters: q.distanceMeters
        })),
        alerts: venueData.alerts.map(a => ({
          id: a.id,
          severity: a.severity,
          title: a.title,
          message: a.message
        }))
      };
    });
  });

  // Also expose a venues list so frontend can build a switcher
  fastify.get('/venues', async () => {
    return prisma.venue.findMany({
      select: { id: true, name: true, phase: true }
    });
  });
}
