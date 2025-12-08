// Zod validation schemas
import { z } from 'zod';

// Login schema
export const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Register schema
export const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name too long'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

export type RegisterFormData = z.infer<typeof registerSchema>;

// Activity validation schema
export const activitySchema = z.object({
  type: z.enum(['workout', 'steps', 'wellness', 'custom']),
  date: z.string(),
  duration: z.number().min(1).max(720).optional(),
  distance: z.number().min(0).max(500).optional(),
  calories: z.number().min(0).optional(),
  notes: z.string().max(500).optional(),
  challengeId: z.string().optional(),
});

export type ActivitySchemaData = z.infer<typeof activitySchema>;

// TODO: Add schemas for other forms

// Profile update schema
export const profileUpdateSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  bio: z.string().max(200).optional(),
  location: z.string().max(100).optional(),
});

export type ProfileUpdateData = z.infer<typeof profileUpdateSchema>;

