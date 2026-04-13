import { z } from "zod";

export const GateStatusSchema = z.object({
  id: z.string(),
  name: z.string(),
  densityScore: z.number(), // People per sq meter
  densityBand: z.enum(["low", "moderate", "high", "critical"]),
  estimatedWaitMin: z.number(),
  updatedAt: z.string().datetime(),
  confidence: z.enum(["historical", "blended", "live"]),
  isOpen: z.boolean(),
});

export type GateStatus = z.infer<typeof GateStatusSchema>;
