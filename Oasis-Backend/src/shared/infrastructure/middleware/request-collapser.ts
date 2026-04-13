import { FastifyRequest, FastifyReply } from 'fastify';

/**
 * Request Collapser Middleware
 * 
 * Hackathon Super-Power: If 100 people open the venue app at the exact same second 
 * (e.g. halftime), this prevents 100 identical database queries. It holds the 99 
 * connections and gives them all the result of the 1st query.
 */

const inFlightRequests = new Map<string, Promise<any>>();

export function requestCollapser(keyResolver: (req: any) => string) {
  return async (req: any, reply: any, fetchLogic: () => Promise<any>) => {
    const key = keyResolver(req);

    if (inFlightRequests.has(key)) {
      req.log.info(`[COLLAPSER] Merging duplicate request into in-flight query: ${key}`);
      const result = await inFlightRequests.get(key);
      return reply.send(result);
    }

    req.log.info(`[COLLAPSER] Executing fresh query: ${key}`);
    const fetchPromise = fetchLogic()
      .then((data) => {
        inFlightRequests.delete(key);
        return data;
      })
      .catch((err) => {
        inFlightRequests.delete(key);
        throw err;
      });

    inFlightRequests.set(key, fetchPromise);
    const result = await fetchPromise;
    return reply.send(result);
  };
}
