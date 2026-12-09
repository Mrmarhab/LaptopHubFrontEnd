import { z } from 'zod';
import { emailSchema, phoneSchema } from '@/shared/validation/common.schemas';
import { VALIDATION_MESSAGES } from '@/shared/validation/validationMessages';

export const profileSchema = z.object({
  name: z.string().trim().min(1, VALIDATION_MESSAGES.required).max(100),
  email: emailSchema,
  phone: phoneSchema,
});
