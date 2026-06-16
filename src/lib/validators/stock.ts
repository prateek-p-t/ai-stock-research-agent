import { z } from "zod";

export const StockSchema = z.object({
  symbol: z
    .string()
    .trim()
    .min(1)
    .max(10)
    .regex(/^[A-Z]+$/),
});