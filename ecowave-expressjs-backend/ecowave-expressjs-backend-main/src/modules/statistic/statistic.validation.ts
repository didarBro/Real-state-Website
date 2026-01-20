import { z } from 'zod';

// Project validation schemas
export const createProjectSchema = z.object({
  body: z.object({
    title: z.string({ required_error: 'Title is required' }).min(1, 'Title is required'),
    projectNumbers: z.string({ required_error: 'Project numbers is required' }).min(1, 'Project numbers is required'),
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Project ID is required'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    projectNumbers: z.string().min(1, 'Project numbers is required').optional(),
  }),
});

export const getProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Project ID is required'),
  }),
});

export const deleteProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Project ID is required'),
  }),
});




