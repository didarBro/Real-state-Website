import { z } from "zod";

const beforeImageSchema = z.object({
  url: z.string().url("Invalid URL format"),
});

const afterImageSchema = z.object({
  url: z.string().url("Invalid URL format"),
});

const imagePairSchema = z.object({
  beforeImage: beforeImageSchema.optional(),
  afterImage: afterImageSchema,
});

const keyFeatureSchema = z.object({
  title: z.string().min(1, "Title is required"),
  bulletPoints: z
    .array(z.string().min(1, "Bullet point cannot be empty"))
    .min(1, "At least one bullet point is required"),
});

const videoSchema = z.object({
  videoUrl: z.string().url("Invalid video URL format"),
  thumbnail_url: z.string().url("Invalid thumbnail URL format"),
});

const testimonialSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  videos: z.array(videoSchema).min(1, "At least one video is required"),
});

export const createProjectSchema = z.object({
  body: z.object({
    title: z.string().min(1, "Title is required"),
    type: z.string().min(1, "Type is required"),
    projectType: z.string().optional(),
    description: z.string().min(1, "Description is required"),
    location: z.string().min(1, "Location is required"),
    hero_image: z.string().optional(), // Optional - can come from file upload (not in body) or URL string
    year: z.string().min(1, "Year is required"),
    area: z.string().min(1, "Area is required"),
    client: z.string().min(1, "Client is required"),
    projectOverview: z.string().min(1, "Project overview is required"),
    keyFeatures: z
      .union([
        z.string(), // JSON string
        z.array(keyFeatureSchema), // Array of key feature objects
      ])
      .optional(),
    duration: z.string().optional(),
    feature: z.preprocess((val) => {
      if (typeof val === "boolean") return val;
      if (typeof val === "string") {
        return val === "true" || val === "1" || val === "True";
      }
      return false;
    }, z.boolean().optional().default(false)),
    images: z.union([z.string(), z.array(imagePairSchema)]).optional(), // JSON string or array of image pairs
    // Legacy support - still accept beforeImages and afterImages for file uploads
    beforeImages: z.any().optional(), // File uploads handled in controller
    afterImages: z.any().optional(), // File uploads handled in controller
    testimonial: z.union([z.string(), testimonialSchema]).optional(), // JSON string or object
  }),
});

export const updateProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Project ID is required"),
  }),
  body: z.object({
    title: z.string().min(1, "Title is required").optional(),
    type: z.string().min(1, "Type is required").optional(),
    projectType: z.string().optional(),
    description: z.string().min(1, "Description is required").optional(),
    location: z.string().min(1, "Location is required").optional(),
    hero_image: z.string().optional(), // Optional - can come from file upload (not in body) or URL string
    year: z.string().min(1, "Year is required").optional(),
    area: z.string().min(1, "Area is required").optional(),
    client: z.string().min(1, "Client is required").optional(),
    projectOverview: z
      .string()
      .min(1, "Project overview is required")
      .optional(),
    keyFeatures: z
      .union([
        z.string(), // JSON string
        z.array(keyFeatureSchema), // Array of key feature objects
      ])
      .optional(),
    duration: z.string().optional(),
    feature: z.preprocess((val) => {
      if (typeof val === "boolean") return val;
      if (typeof val === "string") {
        return val === "true" || val === "1" || val === "True";
      }
      return undefined;
    }, z.boolean().optional()),
    images: z.union([z.string(), z.array(imagePairSchema)]).optional(), // JSON string or array of image pairs
    // Legacy support - still accept beforeImages and afterImages for file uploads
    beforeImages: z.any().optional(), // File uploads handled in controller
    afterImages: z.any().optional(), // File uploads handled in controller
    testimonial: z.union([z.string(), testimonialSchema]).optional(),
  }),
});

export const getProjectsSchema = z.object({
  query: z.object({
    type: z
      .string()
      .optional()
      .describe(
        'Filter by project type name (can include spaces, will be slugified automatically). Use "All" or omit to get all projects.'
      ),
    page: z.string().regex(/^\d+$/).transform(Number).optional(),
    limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  }),
});

export const getProjectsByTypeSchema = z.object({
  params: z.object({
    type: z
      .string()
      .optional()
      .describe(
        'Project type name (optional - use "all" or omit to get all projects)'
      ),
  }),
  query: z.object({
    page: z.string().regex(/^\d+$/).transform(Number).optional(),
    limit: z.string().regex(/^\d+$/).transform(Number).optional(),
  }),
});

export const getProjectByNameSchema = z.object({
  params: z.object({
    name: z.string().min(1, "Project name is required"),
  }),
});

export const getProjectByIdSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Project ID is required"),
  }),
});

export const deleteProjectSchema = z.object({
  params: z.object({
    id: z.string().min(1, "Project ID is required"),
  }),
});
