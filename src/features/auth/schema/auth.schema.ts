import { z } from 'zod';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*#?&^()\-=+{};:,<.>]).+$/;

export const loginSchema = z.object({
  email: z
    .string({ message: 'Email address is required' })
    .trim()
    .min(1, { message: 'Email address is required' })
    .regex(EMAIL_REGEX, 'Please enter a valid email address'),
  password: z
    .string({ message: 'Password is required' })
    .trim()
    .min(1, { message: 'Password is required' }),
});

export type LoginInput = z.infer<typeof loginSchema>;