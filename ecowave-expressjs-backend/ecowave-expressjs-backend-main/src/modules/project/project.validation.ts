import { z } from 'zod';

const projectItemSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  order: z.union([z.string(), z.number()]).refine(
    (val) => {
      const num = typeof val === 'string' ? parseInt(val, 10) : val;
      return !isNaN(num) && num >= 0;
    },
    { message: 'Order must be a non-negative integer' }
  ),
});

const projectItemWithIdSchema = projectItemSchema.extend({
  id: z.string().optional(),
});

export const createProjectSchema = z.object({
  body: z.object({
    heading: z.string().min(1, 'Heading is required'),
    description: z.string().min(1, 'Description is required'),
    projects: z.string().optional(), // JSON string for project items metadata (title, description, order)
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Project ID is required'),
  }),
  body: z.object({
    heading: z.string().min(1, 'Heading is required').optional(),
    description: z.string().min(1, 'Description is required').optional(),
    projects: z.string().optional(), // JSON string for project items metadata
  }),
});

export const deleteProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Project ID is required'),
  }),
});

export const getProjectItemSchema = z.object({
  params: z.object({
    itemId: z.string().min(1, 'Item ID is required'),
  }),
});

export const createProjectItemSchema = z.object({
  body: z.object({
    projectId: z.string().min(1, 'Project ID is required'),
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    order: z.union([z.string(), z.number()]).refine(
      (val) => {
        const num = typeof val === 'string' ? parseInt(val, 10) : val;
        return !isNaN(num) && num >= 0;
      },
      { message: 'Order must be a non-negative integer' }
    ),
  }),
});

export const updateProjectItemSchema = z.object({
  params: z.object({
    itemId: z.string().min(1, 'Item ID is required'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    description: z.string().min(1, 'Description is required').optional(),
    order: z.union([z.string(), z.number()]).refine(
      (val) => {
        if (val === undefined || val === null || val === '') return true;
        const num = typeof val === 'string' ? parseInt(val, 10) : val;
        return !isNaN(num) && num >= 0;
      },
      { message: 'Order must be a non-negative integer' }
    ).optional(),
  }),
});

export const deleteProjectItemSchema = z.object({
  params: z.object({
    itemId: z.string().min(1, 'Item ID is required'),
  }),
});



