import { z } from 'zod';
import { TASK_STATUS, TASK_PRIORITY } from '../constants/index.js';

export const createTaskSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(3, 'Title must be at least 3 characters')
    .max(100, 'Title cannot exceed 100 characters')
    .trim(),
  description: z.string().max(500, 'Description cannot exceed 500 characters').optional().default(''),
  status: z.enum(Object.values(TASK_STATUS)).optional().default(TASK_STATUS.PENDING),
  priority: z.enum(Object.values(TASK_PRIORITY)).optional().default(TASK_PRIORITY.MEDIUM),
  dueDate: z.string().datetime().optional().nullable().or(z.literal('')),
  tags: z.array(z.string().max(20)).optional().default([]),
});

export const updateTaskSchema = createTaskSchema.partial();
