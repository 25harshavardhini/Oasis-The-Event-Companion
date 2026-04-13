import { z } from "zod";

export const VenueAlertSchema = z.object({
  id: z.string(),
  title: z.string(),
  message: z.string(),
  severity: z.enum(["info", "actionable", "critical"]),
  createdAt: z.string().datetime(),
  isDismissible: z.boolean(),
});

export type VenueAlert = z.infer<typeof VenueAlertSchema>;
