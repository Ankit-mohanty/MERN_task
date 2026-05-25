import { z } from 'zod';
import { TASK_STATUS, TASK_PRIORITY } from '../constants/index.js';

export const registerSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .trim(),
  email: z.string().email('Invalid email address').toLowerCase().trim(),
  password: z
    .string()
    .min(6, 'Password must be at least 6 characters')
    .max(100, 'Password too long'),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email address').toLowerCase().trim(),
  password: z.string().min(1, 'Password is required'),
});

export const createTaskSchema = z.object({
  title: z
    .string()
    .min(1, 'Title is required')
    .max(200, 'Title cannot exceed 200 characters')
    .trim(),
  description: z.string().max(2000, 'Description too long').trim().optional().default(''),
  status: z.enum(Object.values(TASK_STATUS)).optional().default(TASK_STATUS.PENDING),
  priority: z.enum(Object.values(TASK_PRIORITY)).optional().default(TASK_PRIORITY.MEDIUM),
  tags: z.array(z.string().trim()).optional().default([]),
  dueDate: z.string().datetime({ offset: true }).optional().nullable(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(200).trim().optional(),
  description: z.string().max(2000).trim().optional(),
  status: z.enum(Object.values(TASK_STATUS)).optional(),
  priority: z.enum(Object.values(TASK_PRIORITY)).optional(),
  tags: z.array(z.string().trim()).optional(),
  dueDate: z.string().datetime({ offset: true }).optional().nullable(),
});

export const emailJobSchema = z.object({
  to: z.string().email('Invalid recipient email'),
  subject: z.string().min(1, 'Subject is required').max(200),
  body: z.string().min(1, 'Email body is required').max(5000),
  delay: z.number().min(0).optional().default(0),
});

export const paginationSchema = z.object({
  page: z.coerce.number().min(1).optional().default(1),
  limit: z.coerce.number().min(1).max(100).optional().default(10),
  search: z.string().optional(),
  status: z.enum([...Object.values(TASK_STATUS), 'all']).optional(),
  priority: z.enum([...Object.values(TASK_PRIORITY), 'all']).optional(),
  sortBy: z.enum(['createdAt', 'updatedAt', 'dueDate', 'priority', 'title']).optional().default('createdAt'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('desc'),
});
