import { z } from "zod";

export const meals = ["早餐", "午餐", "晚餐", "宵夜"] as const;
export const priorities = ["距離", "價位", "我的評價"] as const;

export const recommendationInput = z.object({
  locationId: z.string().min(1),
  meal: z.enum(meals),
  budget: z.number().int().positive(),
  priorities: z.array(z.enum(priorities)).length(priorities.length)
    .refine((values) => new Set(values).size === priorities.length),
});
