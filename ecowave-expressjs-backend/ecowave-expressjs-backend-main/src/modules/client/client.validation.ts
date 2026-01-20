import { z } from 'zod';

export const createClientSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
    description: z.string().min(1, 'Description is required'),
    rating: z.coerce.number().min(0, 'Rating must be at least 0').max(5, 'Rating must be at most 5'),
    authorName: z.string().min(1, 'Author name is required'),
    authorRole: z.string().min(1, 'Author role is required'),
  }),
});

export const updateClientSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Client ID is required'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    description: z.string().min(1, 'Description is required').optional(),
    rating: z.coerce.number().min(0, 'Rating must be at least 0').max(5, 'Rating must be at most 5').optional(),
    authorName: z.string().min(1, 'Author name is required').optional(),
    authorRole: z.string().min(1, 'Author role is required').optional(),
  }),
});

export const getClientSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Client ID is required'),
  }),
});

export const deleteClientSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Client ID is required'),
  }),
});






