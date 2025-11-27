import { z } from 'zod';

// Email validation schema
export const emailSchema = z.string().email('Invalid email address');

// Campus email validation
export const campusEmailSchema = z
  .string()
  .email('Invalid email address')
  .refine((email) => email.endsWith('@vnrvjiet.in') || email.endsWith('@gmail.com'), {
    message: 'Please use your campus email (@vnrvjiet.in) or Gmail',
  });

// Password validation schema
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters')
  .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
  .regex(/[0-9]/, 'Password must contain at least one number');

// Registration schema
export const registerSchema = z.object({
  email: campusEmailSchema,
  password: passwordSchema,
  name: z.string().min(2, 'Name must be at least 2 characters'),
  role: z.enum(['student', 'organizer', 'admin']).optional().default('student'),
  studentId: z.string().optional(),
  department: z.string().optional(),
  year: z.string().optional(),
});

// Login schema
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, 'Password is required'),
});

// Event creation schema
export const eventSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(1, 'Category is required'),
  date: z.string().min(1, 'Date is required'),
  time: z.string().min(1, 'Time is required'),
  venue: z.string().min(1, 'Venue is required'),
  maxCapacity: z.number().min(1, 'Capacity must be at least 1'),
  price: z.string().default('Free'),
});

// Type exports
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type EventInput = z.infer<typeof eventSchema>;

