import { z } from 'zod';
import { phoneSchema, postalCodeSchema } from '@/shared/validation/common.schemas';
import { VALIDATION_MESSAGES } from '@/shared/validation/validationMessages';

export const deliveryAddressSchema = z.object({
  label: z.string().trim().min(1, VALIDATION_MESSAGES.required).max(40),
  recipientName: z.string().trim().min(1, VALIDATION_MESSAGES.required).max(100),
  phone: phoneSchema,
  street: z.string().trim().min(3, VALIDATION_MESSAGES.required).max(200),
  city: z.string().trim().min(1, VALIDATION_MESSAGES.required).max(80),
  district: z.string().trim().min(1, VALIDATION_MESSAGES.required),
  postalCode: postalCodeSchema,
});
