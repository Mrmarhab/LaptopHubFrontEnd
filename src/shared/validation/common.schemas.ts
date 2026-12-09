import { z } from 'zod';
import { VALIDATION_MESSAGES } from './validationMessages';

export const phoneSchema = z
  .string()
  .trim()
  .regex(/^(?:07\d{8}|\+947\d{8})$/, VALIDATION_MESSAGES.invalidPhone)
  .transform((value) => (value.startsWith('0') ? `+94${value.slice(1)}` : value));

export const emailSchema = z.string().trim().email(VALIDATION_MESSAGES.invalidEmail);

export const passwordSchema = z
  .string()
  .min(12, VALIDATION_MESSAGES.passwordMin)
  .max(128, 'Password cannot exceed 128 characters');

export const otpSchema = z
  .string()
  .trim()
  .regex(/^\d{6}$/, VALIDATION_MESSAGES.invalidOtp);

export const postalCodeSchema = z
  .string()
  .trim()
  .regex(/^\d{5}$/, VALIDATION_MESSAGES.invalidPostalCode);
