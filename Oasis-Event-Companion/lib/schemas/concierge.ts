import { z } from "zod";

export const ConciergeResponseSchema = z.object({
  id: z.string(),
  answer: z.string(),
  isVerifiedResouce: z.boolean(),
  sourceBadges: z.array(z.string()).optional(),
  suggestedPrompts: z.array(z.string()).optional(),
});

export type ConciergeResponse = z.infer<typeof ConciergeResponseSchema>;
