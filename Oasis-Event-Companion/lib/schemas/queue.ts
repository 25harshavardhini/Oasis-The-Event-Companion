import { z } from "zod";

export const QueueOptionSchema = z.object({
  id: z.string(),
  name: z.string(),
  category: z.enum(["food", "restroom", "merch", "exit", "entry"]),
  estimatedWaitMin: z.number(),
  distanceMeters: z.number(),
});

export type QueueOption = z.infer<typeof QueueOptionSchema>;
