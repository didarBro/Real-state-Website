import { z } from 'zod';

export const createTeamMemberSchema = z.object({
  body: z.object({
    employeeName: z
      .string({ required_error: 'Employee name is required' })
      .min(1, 'Employee name is required'),
    designation: z
      .string({ required_error: 'Designation is required' })
      .min(1, 'Designation is required'),
    shortDescription: z.string().min(1, 'Short description cannot be empty').optional(),
    facebook: z
      .string()
      .optional()
      .refine((val) => !val || val === '' || z.string().url().safeParse(val).success, {
        message: 'Facebook must be a valid URL',
      }),
    linkedin: z
      .string()
      .optional()
      .refine((val) => !val || val === '' || z.string().url().safeParse(val).success, {
        message: 'LinkedIn must be a valid URL',
      }),
  }),
});

export const updateTeamMemberSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Team member ID is required'),
  }),
  body: z.object({
    employeeName: z.string().min(1, 'Employee name is required').optional(),
    designation: z.string().min(1, 'Designation is required').optional(),
    shortDescription: z.string().min(1, 'Short description is required').optional(),
    facebook: z
      .string()
      .optional()
      .refine((val) => !val || val === '' || z.string().url().safeParse(val).success, {
        message: 'Facebook must be a valid URL',
      }),
    linkedin: z
      .string()
      .optional()
      .refine((val) => !val || val === '' || z.string().url().safeParse(val).success, {
        message: 'LinkedIn must be a valid URL',
      }),
  }),
});

export const getTeamMemberSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Team member ID is required'),
  }),
});

export const deleteTeamMemberSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Team member ID is required'),
  }),
});





