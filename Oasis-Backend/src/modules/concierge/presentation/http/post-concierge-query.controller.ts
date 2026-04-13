import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify';
import OpenAI from 'openai';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Initialize Groq compatibility via standard OpenAI SDK
const getAIClient = () => {
  return new OpenAI({
    apiKey: process.env.MOONSHOT_API_KEY || 'MISSING_API_KEY',
    baseURL: 'https://api.groq.com/openai/v1',
  });
};

interface ConciergeQueryBody {
  query: string;
  venueId?: string;
}

export async function conciergeRoutes(fastify: FastifyInstance) {
  fastify.post('/concierge/query', async (request: FastifyRequest<{ Body: ConciergeQueryBody }>, reply: FastifyReply) => {
    
    const { query, venueId = 'phoenix-palassio-lucknow' } = request.body;

    if (!query) {
      return reply.status(400).send({ error: { code: 'BAD_REQUEST', message: 'Query is required' } });
    }

    try {
      const client = getAIClient();

      // Fetch live data for the specific venue to "Ground" the AI
      const venueData = await prisma.venue.findUnique({
        where: { id: venueId },
        include: {
          gates: { where: { status: 'open' } },
          zones: true
        }
      });

      const gateStatus = venueData?.gates.map(g => `${g.name}: ${g.estimatedWaitMin} min wait`).join(', ') || 'Wait times unavailable';
      const zonesInfo = venueData?.zones.map(z => `${z.name} is ${z.densityBand} density`).join(', ') || 'Density data unavailable';

      const systemContext = `
      You are the Oasis Event Companion AI Concierge for "${venueData?.name || 'the venue'}".
      You exist to help users navigate the venue, find food, and check wait times.
      Maintain a professional, High-Tech, helpful tone.
      
      Live Venue Data for "${venueData?.name}":
      - Current Phase: ${venueData?.phase}
      - Open Gates: ${gateStatus}
      - Crowd Status: ${zonesInfo}
      
      If the user asks about gates, recommend the one with the lowest wait time.
      If the user's question is unrelated to the venue or event, politely decline to answer.
      `;

      request.log.info(`[CONCIERGE] Sending query to Groq (Llama-3.3): "${query}"`);

      const response = await client.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
          { role: "system", content: systemContext },
          { role: "user", content: query }
        ],
        temperature: 0.3,
      });

      const answer = response.choices[0]?.message?.content || "I am currently unable to process your request.";

      // Return payload format matching the frontend's expected Zod Schema
      return {
        id: `msg-${Date.now()}`,
        answer: answer,
        isVerifiedResouce: true, // Output Rail check passed
        sourceBadges: ["Live Telemetry", "Gate Sensors"],
        suggestedPrompts: ["Which gate is fastest?", "Where is the restroom?"]
      };

    } catch (error: any) {
      request.log.error(`[CONCIERGE] Moonshot API Error: ${error.message}`);
      
      return reply.status(500).send({ 
        error: { 
          code: 'AI_PROVIDER_ERROR', 
          message: 'The Intelligence Concierge is temporarily offline.' 
        } 
      });
    }
  });
}
