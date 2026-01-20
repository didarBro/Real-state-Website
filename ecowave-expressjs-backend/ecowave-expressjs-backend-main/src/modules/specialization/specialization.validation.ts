import { z } from 'zod';

export const createSpecializationSchema = z.object({
  body: z.object({
    name: z.string().min(1, 'Name is required'),
    description: z.string().min(1, 'Description is required'),
    order: z.union([z.string(), z.number()]).refine(
      (val) => {
        const num = typeof val === 'string' ? parseInt(val, 10) : val;
        return !isNaN(num) && num >= 0;
      },
      { message: 'Order must be a non-negative integer' }
    ),
    images: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for image metadata
  }),
});

export const updateSpecializationSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Specialization ID is required'),
  }),
  body: z.object({
    name: z.string().min(1, 'Name is required').optional(),
    description: z.string().min(1, 'Description is required').optional(),
    order: z.union([z.string(), z.number()]).refine(
      (val) => {
        if (val === undefined || val === null || val === '') return true;
        const num = typeof val === 'string' ? parseInt(val, 10) : val;
        return !isNaN(num) && num >= 0;
      },
      { message: 'Order must be a non-negative integer' }
    ).optional(),
    images: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for image metadata
  }),
});

export const getSpecializationSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Specialization ID is required'),
  }),
});

export const deleteSpecializationSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Specialization ID is required'),
  }),
});
