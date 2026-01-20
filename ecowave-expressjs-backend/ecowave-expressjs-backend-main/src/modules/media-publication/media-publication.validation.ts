import { z } from "zod";

const urlSchema = z.string().url("Link must be a valid URL");

export const createMediaPublicationSchema = z.object({
  body: z.object({
    org: z.string({ required_error: "Organization/Publication name is required" }).min(1, "Organization/Publication name is required"),
    title: z.string({ required_error: "Article title is required" }).min(1, "Article title is required"),
    date: z.string({ required_error: "Publication date is required" }).min(1, "Publication date is required"),
    link: urlSchema,
    img: z.string().optional(),
  }),
});

export const getAllMediaPublicationsSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    org: z.string().optional(),
    page: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : undefined)),
    limit: z
      .string()
      .optional()
      .transform((val) => (val ? parseInt(val, 10) : undefined)),
  }),
});

export const getMediaPublicationByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, "ID is required"),
  }),
});

export const updateMediaPublicationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "ID is required"),
  }),
  body: z
    .object({
      org: z.string().min(1, "Organization/Publication name is required").optional(),
      title: z.string().min(1, "Article title is required").optional(),
      date: z.string().min(1, "Publication date is required").optional(),
      link: urlSchema.optional(),
      img: z.string().optional(),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided for update",
    }),
});

export const deleteMediaPublicationSchema = z.object({
  params: z.object({
    id: z.string().min(1, "ID is required"),
  }),
});



