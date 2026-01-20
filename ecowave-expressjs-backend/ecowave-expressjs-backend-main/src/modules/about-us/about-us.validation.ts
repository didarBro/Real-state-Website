import { z } from 'zod';

const aboutUsImageSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  alt: z.string().min(1, 'Alt text is required'),
  order: z.number().int().min(0, 'Order must be a non-negative integer'),
});

const aboutUsImageWithIdSchema = aboutUsImageSchema.extend({
  id: z.string().optional(),
});

const aboutUsFeatureSchema = z.object({
  icon: z.string().min(1, 'Icon is required'),
  title: z.string().min(1, 'Title is required'),
  description: z.string().min(1, 'Description is required'),
  order: z.number().int().min(0, 'Order must be a non-negative integer'),
});

const aboutUsFeatureWithIdSchema = aboutUsFeatureSchema.extend({
  id: z.string().optional(),
});

export const createAboutUsSchema = z.object({
  body: z.object({
    heading: z.string().min(1, 'Heading is required'),
    description: z.string().min(1, 'Description is required'),
    images: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for image metadata (alt, order)
    features: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for features array
  }),
});

export const updateAboutUsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'About us ID is required'),
  }),
  body: z.object({
    heading: z.string().min(1, 'Heading is required').optional(),
    description: z.string().min(1, 'Description is required').optional(),
    images: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for image metadata
    features: z.union([z.string(), z.array(z.any())]).optional(), // JSON string or array for features array
  }),
});

export const deleteAboutUsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'About us ID is required'),
  }),
});

export const getAboutUsImageSchema = z.object({
  params: z.object({
    imageId: z.string().min(1, 'Image ID is required'),
  }),
});

export const createAboutUsImageSchema = z.object({
  body: z.object({
    aboutUsId: z.string().min(1, 'About us ID is required'),
    title: z.string().min(1, 'Title is required'),
    alt: z.string().min(1, 'Alt text is required'),
    order: z.union([z.string(), z.number()]).refine(
      (val) => {
        const num = typeof val === 'string' ? parseInt(val, 10) : val;
        return !isNaN(num) && num >= 0;
      },
      { message: 'Order must be a non-negative integer' }
    ),
  }),
});

export const updateAboutUsImageSchema = z.object({
  params: z.object({
    imageId: z.string().min(1, 'Image ID is required'),
  }),
  body: z.object({
    title: z.string().min(1, 'Title is required').optional(),
    alt: z.string().min(1, 'Alt text is required').optional(),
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

export const deleteAboutUsImageSchema = z.object({
  params: z.object({
    imageId: z.string().min(1, 'Image ID is required'),
  }),
});


