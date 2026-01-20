import { z } from 'zod';

export const createPartnerSchema = z.object({
  body: z.object({
    title: z.string().min(1, 'Title is required'),
  }),
});

export const updatePartnerSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Partner ID is required'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
  }),
});

export const getPartnerSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Partner ID is required'),
  }),
});

export const deletePartnerSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Partner ID is required'),
  }),
});

