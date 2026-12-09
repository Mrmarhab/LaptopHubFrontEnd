import { z } from 'zod';

export const cartQuantitySchema = z.number().int().positive();
