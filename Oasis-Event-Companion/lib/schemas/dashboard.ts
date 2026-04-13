import { z } from "zod";
import { GateStatusSchema } from "./gate";
import { QueueOptionSchema } from "./queue";
import { VenueAlertSchema } from "./alerts";

export const DashboardPayloadSchema = z.object({
  venueName: z.string(),
  eventPhase: z.string(),
  currentZone: z.string(),
  densityScore: z.number(),
  densityBand: z.enum(["low", "moderate", "high", "critical"]),
  gates: z.array(GateStatusSchema),
  queues: z.array(QueueOptionSchema),
  alerts: z.array(VenueAlertSchema),
  updatedAt: z.string().datetime(),
});

export type DashboardPayload = z.infer<typeof DashboardPayloadSchema>;
