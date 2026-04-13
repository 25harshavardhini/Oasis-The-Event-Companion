import { useQuery } from "@tanstack/react-query";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

export interface VenueSummary {
  id: string;
  name: string;
  phase: string;
}

const fetchVenues = async (): Promise<VenueSummary[]> => {
  const response = await fetch(`${API_BASE}/v1/venues`);
  if (!response.ok) {
    throw new Error('Failed to fetch venues list');
  }
  return response.json();
};

export function useVenuesQuery() {
  return useQuery({
    queryKey: ["venues", "list"],
    queryFn: fetchVenues,
    staleTime: 1000 * 60 * 5, // List of venues rarely changes
  });
}
