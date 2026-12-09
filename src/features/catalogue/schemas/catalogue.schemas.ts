import { z } from 'zod';

export const catalogueFilterSchema = z.object({
  q: z.string().trim().optional(),
  sortBy: z.enum(['newest', 'price-asc', 'price-desc', 'name-asc']).default('newest'),
  minPrice: z.number().nonnegative().optional(),
  maxPrice: z.number().nonnegative().optional(),
  page: z.number().int().positive().default(1),
});
