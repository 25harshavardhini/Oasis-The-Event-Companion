import { MOCK_DASHBOARD_PAYLOAD } from "@/lib/schemas/mock-data";
import { DashboardLiveView } from "@/components/oasis/dashboard-live-view";

/**
 * Dashboard Page
 * 
 * DESIGN DECISION: We are rendering this as a Synchronous Static Component. 
 * This ensures 0ms Cold Start on Cloud Run. The 'DashboardLiveView' 
 * then hydrates for live data updates immediately.
 */
export default function AttendeeDashboardPage() {
  const initialData = MOCK_DASHBOARD_PAYLOAD;

  return (
    <main className="flex min-h-screen flex-col items-center p-4 md:p-8 pb-24">
      <DashboardLiveView initialData={initialData} />
    </main>
  );
}
