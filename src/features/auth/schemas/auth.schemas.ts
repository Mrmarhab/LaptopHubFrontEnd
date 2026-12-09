import { z } from 'zod';
import { emailSchema, otpSchema, passwordSchema, phoneSchema } from '@/shared/validation/common.schemas';
import { VALIDATION_MESSAGES } from '@/shared/validation/validationMessages';

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, VALIDATION_MESSAGES.required),
});

export const registerSchema = z
  .object({
    name: z.string().trim().min(1, VALIDATION_MESSAGES.required).max(100),
    email: emailSchema,
    phone: phoneSchema,
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_MESSAGES.passwordsMismatch,
  });

export const forgotPasswordSchema = z.object({
  email: emailSchema,
});

export const resetPasswordSchema = z
  .object({
    password: passwordSchema,
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ['confirmPassword'],
    message: VALIDATION_MESSAGES.passwordsMismatch,
  });

export const verifyOtpSchema = z.object({
  otp: otpSchema,
});
