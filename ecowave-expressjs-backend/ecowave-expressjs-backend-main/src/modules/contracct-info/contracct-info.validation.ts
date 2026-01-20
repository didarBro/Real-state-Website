import { z } from 'zod';

// ==================== Contact Info Header Validations ====================

export const createContactInfoSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format').min(1, 'Email is required'),
    phone: z.string().min(1, 'Phone is required'),
    location: z.string().min(1, 'Location is required'),
    instagram_url: z
      .union([z.string().url('Invalid Instagram URL'), z.literal('')])
      .optional(),
    facebook_url: z
      .union([z.string().url('Invalid Facebook URL'), z.literal('')])
      .optional(),
    whatsapp: z.string().optional(),
    youtube_url: z
      .union([z.string().url('Invalid YouTube URL'), z.literal('')])
      .optional(),
  }),
});

export const updateContactInfoSchema = z.object({
  body: z.object({
    email: z.string().email('Invalid email format').optional(),
    phone: z.string().optional(),
    location: z.string().optional(),
    instagram_url: z
      .union([z.string().url('Invalid Instagram URL'), z.literal('')])
      .optional(),
    facebook_url: z
      .union([z.string().url('Invalid Facebook URL'), z.literal('')])
      .optional(),
    whatsapp: z.string().optional(),
    youtube_url: z
      .union([z.string().url('Invalid YouTube URL'), z.literal('')])
      .optional(),
  }),
});

export const getContactInfoSchema = z.object({
  // No params or body needed for singleton get
});

export const deleteContactInfoSchema = z.object({
  // No params or body needed for singleton delete
});

// ==================== Contact Form Submission Validations ====================

export const createContactFormSubmissionSchema = z.object({
  body: z.object({
    firstName: z.string().min(1, 'First name is required').trim(),
    lastName: z.string().min(1, 'Last name is required').trim(),
    email: z.string().email('Invalid email format').min(1, 'Email is required'),
    phoneNumber: z.string().min(1, 'Phone number is required').trim(),
    message: z.string().min(1, 'Message is required').trim(),
  }),
});

export const updateContactFormSubmissionSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Submission ID is required'),
  }),
  body: z.object({
    firstName: z.string().min(1, 'First name is required').trim().optional(),
    lastName: z.string().min(1, 'Last name is required').trim().optional(),
    email: z.string().email('Invalid email format').optional(),
    phoneNumber: z.string().min(1, 'Phone number is required').trim().optional(),
    message: z.string().min(1, 'Message is required').trim().optional(),
  }),
});

export const getContactFormSubmissionSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Submission ID is required'),
  }),
});

export const getAllContactFormSubmissionsSchema = z.object({
  // No params or body needed
});

export const deleteContactFormSubmissionSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Submission ID is required'),
  }),
});
