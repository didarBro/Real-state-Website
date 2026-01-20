import { z } from "zod";

const introductionSchema = z.object({
  title: z.string({ required_error: "Introduction title is required" }).min(1, "Introduction title is required"),
  description: z.string({ required_error: "Introduction description is required" }).min(
    1,
    "Introduction description is required"
  ),
});

const descriptionSectionSchema = z.object({
  title: z.string({ required_error: "Description section title is required" }).min(
    1,
    "Description section title is required"
  ),
  description: z.string({ required_error: "Description section description is required" }).min(
    1,
    "Description section description is required"
  ),
});

export const createBlogSchema = z.object({
  body: z.object({
    slug: z
      .string()
      .optional()
      .refine((val) => {
        if (val === undefined || val === null || val === '') return true;
        return /^[a-z0-9-]+$/.test(val);
      }, "Slug must be lowercase letters, numbers, and hyphens only"),
    title: z.string({ required_error: "Title is required" }).min(1, "Title is required"),
    introduction: z.union([introductionSchema, z.string()]).transform((val) => {
      if (typeof val === 'string') {
        try {
          return JSON.parse(val);
        } catch {
          return val;
        }
      }
      return val;
    }),
    descriptionSection: z.union([descriptionSectionSchema, z.string()]).transform((val) => {
      if (typeof val === 'string') {
        try {
          return JSON.parse(val);
        } catch {
          return val;
        }
      }
      return val;
    }),
    publicationDate: z
      .union([z.string(), z.date()])
      .refine((val) => {
        if (val instanceof Date) return true;
        return !isNaN(Date.parse(val));
      }, "publicationDate must be a valid date"),
    category: z.string({ required_error: "Category is required" }).min(1, "Category is required"),
    readingTime: z
      .coerce.number({ required_error: "Reading time is required" })
      .min(1, "Reading time must be at least 1 minute"),
    authorName: z.string({ required_error: "Author name is required" }).min(1, "Author name is required"),
    tableOfContents: z.union([z.array(z.string()), z.string()]).optional().transform((val) => {
      if (typeof val === 'string') {
        try {
          return JSON.parse(val);
        } catch {
          return val;
        }
      }
      return val;
    }),
    hero_image: z.string().optional(),
    isPublished: z.preprocess(
      (val) => {
        if (val === undefined || val === null || val === '') return undefined;
        if (typeof val === 'boolean') return val;
        if (typeof val === 'string') {
          const lowerVal = val.toLowerCase();
          return lowerVal === 'true' || lowerVal === '1';
        }
        return undefined;
      },
      z.boolean().optional()
    ),
  }),
});

export const getAllBlogsSchema = z.object({
  query: z.object({
    category: z.string().optional(),
    isPublished: z
      .string()
      .optional()
      .transform((val) => {
        if (val === undefined) return undefined;
        return val === "true";
      }),
    search: z.string().optional(),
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

export const getBlogBySlugSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
});

export const updateBlogSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
  body: z
    .object({
      title: z.string().min(1, "Title is required").optional(),
      introduction: z.union([introductionSchema.partial(), z.string()]).optional().transform((val) => {
        if (typeof val === 'string') {
          try {
            return JSON.parse(val);
          } catch {
            return val;
          }
        }
        return val;
      }),
      descriptionSection: z.union([descriptionSectionSchema.partial(), z.string()]).optional().transform((val) => {
        if (typeof val === 'string') {
          try {
            return JSON.parse(val);
          } catch {
            return val;
          }
        }
        return val;
      }),
      publicationDate: z
        .union([z.string(), z.date()])
        .refine((val) => {
          if (val === undefined) return true;
          if (val instanceof Date) return true;
          return !isNaN(Date.parse(val));
        }, "publicationDate must be a valid date")
        .optional(),
      category: z.string().min(1, "Category is required").optional(),
      readingTime: z
        .coerce.number()
        .min(1, "Reading time must be at least 1 minute")
        .optional(),
      authorName: z.string().min(1, "Author name is required").optional(),
      tableOfContents: z.union([z.array(z.string()), z.string()]).optional().transform((val) => {
        if (typeof val === 'string') {
          try {
            return JSON.parse(val);
          } catch {
            return val;
          }
        }
        return val;
      }),
      hero_image: z.string().optional(),
      isPublished: z.preprocess(
        (val) => {
          if (typeof val === 'boolean') return val;
          if (typeof val === 'string') {
            return val === 'true' || val === '1' || val === 'True';
          }
          return undefined;
        },
        z.boolean().optional()
      ),
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field must be provided for update",
    }),
});

export const deleteBlogSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
});

