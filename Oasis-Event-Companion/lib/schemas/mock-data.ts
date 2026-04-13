import { DashboardPayload } from "./dashboard";

export const MOCK_DASHBOARD_PAYLOAD: DashboardPayload = {
  venueName: "Oasis Arena",
  eventPhase: "Pre-event Ingress",
  currentZone: "Plaza North",
  densityScore: 2.1,
  densityBand: "moderate",
  updatedAt: new Date().toISOString(),
  gates: [
    {
      id: "g1",
      name: "Gate A (North)",
      densityScore: 3.5,
      densityBand: "high",
      estimatedWaitMin: 15,
      updatedAt: new Date().toISOString(),
      confidence: "blended",
      isOpen: true,
    },
    {
      id: "g2",
      name: "Gate B (East)",
      densityScore: 1.2,
      densityBand: "low",
      estimatedWaitMin: 5,
      updatedAt: new Date().toISOString(),
      confidence: "live",
      isOpen: true,
    },
    {
      id: "g3",
      name: "Gate C (VIP)",
      densityScore: 0.5,
      densityBand: "low",
      estimatedWaitMin: 2,
      updatedAt: new Date().toISOString(),
      confidence: "historical",
      isOpen: true,
    }
  ],
  queues: [
    {
      id: "q1",
      name: "Burger Spot",
      category: "food",
      waitMinutes: 8,
      distanceMeters: 45,
      confidence: "live",
      accessibilityTags: ["wheelchair"],
      isOpen: true,
    },
    {
      id: "q2",
      name: "Restroom Block 4",
      category: "restroom",
      waitMinutes: 2,
      distanceMeters: 10,
      confidence: "historical",
      accessibilityTags: ["wheelchair", "family"],
      isOpen: true,
    }
  ],
  alerts: [
    {
      id: "a1",
      title: "Heavy traffic at Gate A",
      message: "Please consider using Gate B for faster entry.",
      severity: "info",
      createdAt: new Date().toISOString(),
      isDismissible: true,
    }
  ],
};
