import { useQuery } from "@tanstack/react-query";
import { DashboardPayload } from "@/lib/schemas/dashboard";

/**
 * Simulates a network fetch resolving live dashboard data.
 * In a real implementation, this would fetch from an API route.
 */
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

/**
 * Fetches live dashboard data from the multi-venue backend.
 */
const fetchDashboardData = async (venueId: string): Promise<DashboardPayload> => {
  const response = await fetch(`${API_BASE}/v1/attendee/dashboard?venueId=${venueId}`);
  if (!response.ok) {
    throw new Error('Failed to fetch dashboard data');
  }
  return response.json();
};

export function useVenueDashboardQuery(venueId: string) {
  return useQuery({
    queryKey: ["venue", "dashboard", venueId],
    queryFn: () => fetchDashboardData(venueId),
    refetchInterval: 15000,
    enabled: !!venueId,
  });
}
