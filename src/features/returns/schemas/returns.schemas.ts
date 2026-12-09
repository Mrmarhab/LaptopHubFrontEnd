import { z } from 'zod';
import { VALIDATION_MESSAGES } from '@/shared/validation/validationMessages';

export const returnRequestSchema = z.object({
  productName: z.string().trim().min(1, VALIDATION_MESSAGES.required),
  reason: z.string().trim().min(10, 'Describe the issue in at least 10 characters').max(500),
  sellerFault: z.boolean(),
});
