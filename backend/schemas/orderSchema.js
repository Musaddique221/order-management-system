import { z } from "zod";

export const createOrderSchema = z.object({
  store_id: z.string().min(1, "store_id is required"),
  items: z
    .array(
      z.object({
        item_id: z.string().min(1),
        qty: z.number().positive(),
      })
    )
    .min(1, "at least one item is required"),
  total_amount: z.number().positive(),
});

export const updateStatusSchema = z.object({
  status: z.enum(["PLACED", "PREPARING", "COMPLETED"]),
});