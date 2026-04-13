import { useMutation } from "@tanstack/react-query";
import { ConciergeResponse } from "@/lib/schemas/concierge";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

/**
 * Broadcasts a query to the real Moonshot/Kimi AI Concierge backend.
 */
const broadcastConciergeQuery = async (query: string, venueId: string): Promise<ConciergeResponse> => {
  const response = await fetch(`${API_BASE}/v1/concierge/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, venueId }),
  });

  if (!response.ok) {
    throw new Error('Intelligence Concierge is currently offline');
  }

  return response.json();
};

export function useConciergeMutation() {
  return useMutation({
    mutationFn: ({ query, venueId }: { query: string; venueId: string }) => 
      broadcastConciergeQuery(query, venueId),
  });
}
