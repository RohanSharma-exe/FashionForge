import { z } from 'zod';

const passwordRules = z.string().min(8).regex(/[A-Z]/, 'Password must include uppercase').regex(/[a-z]/, 'Password must include lowercase').regex(/[0-9]/, 'Password must include number');

export const registerSchema = z.object({
  email: z.string().email(),
  password: passwordRules,
  fullName: z.string().min(2)
});

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
});
