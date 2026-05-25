import { z } from 'zod';

export const createItemSchema = z.object({
  title: z
    .string({ required_error: 'Title is required' })
    .min(2, 'Title must be at least 2 characters')
    .max(100, 'Title cannot exceed 100 characters')
    .trim(),
  description: z.string().max(1000).trim().optional().default(''),
  category: z
    .enum(['general', 'work', 'personal', 'research', 'project'])
    .optional()
    .default('general'),
  tags: z
    .array(z.string().trim().toLowerCase())
    .max(10, 'Cannot have more than 10 tags')
    .optional()
    .default([]),
  status: z.enum(['active', 'archived', 'completed']).optional().default('active'),
  priority: z.enum(['low', 'medium', 'high']).optional().default('medium'),
});

export const updateItemSchema = z.object({
  title: z.string().min(2).max(100).trim().optional(),
  description: z.string().max(1000).trim().optional(),
  category: z.enum(['general', 'work', 'personal', 'research', 'project']).optional(),
  tags: z.array(z.string().trim().toLowerCase()).max(10).optional(),
  status: z.enum(['active', 'archived', 'completed']).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
});

export const saveExternalDataSchema = z.object({
  source: z.enum(['github', 'weather', 'news'], {
    required_error: 'Source is required',
  }),
  title: z
    .string({ required_error: 'Title is required' })
    .min(1)
    .max(200)
    .trim(),
  summary: z.string().max(500).trim().optional().default(''),
  url: z.string().url().optional().nullable(),
  thumbnail: z.string().url().optional().nullable(),
  rawData: z.record(z.unknown()).or(z.array(z.unknown())),
  tags: z.array(z.string().trim()).optional().default([]),
  notes: z.string().max(1000).optional().default(''),
});
