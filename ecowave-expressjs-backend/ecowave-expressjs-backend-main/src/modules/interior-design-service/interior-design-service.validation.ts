import { z } from "zod";

// Project schema (for creation - all fields required)
const projectSchema = z.object({
  id: z.string().min(1, "Project ID is required"),
  title: z.string().min(1, "Project title is required"),
  slug: z.string().min(1, "Project slug is required"),
  description: z.string().min(1, "Project description is required"),
  // For this module we store uploaded image file paths, not necessarily full URLs
  image: z.string().min(1, "Project image path is required"),
});

// Design pattern item schema
const designPatternItemSchema = z.object({
  title: z.string().min(1, "Pattern title is required"),
  description: z.string().min(1, "Pattern description is required"),
  duration: z.string().min(1, "Pattern duration is required"),
});

// Create schema (full service)
export const createInteriorDesignServiceSchema = z.object({
  body: z.object({
    // Slug is required - will be auto-generated from hero.title if not provided in form-data
    slug: z.string().min(1, "Service slug is required"),
    hero: z.object({
      title: z.string().min(1, "Hero title is required"),
      description: z.string().min(1, "Hero description is required"),
      // We will populate this from the uploaded file path
      image: z.string().min(1, "Hero image path is required"),
    }),
    philosophy: z.object({
      sectionLabel: z.string().min(1, "Philosophy sectionLabel is required"),
      title: z.string().min(1, "Philosophy title is required"),
      description: z.string().min(1, "Philosophy description is required"),
    }),
    stats: z.object({
      interiorProjects: z.object({
        count: z.number(),
        label: z.string(),
        suffix: z.string(),
      }),
      designAwards: z.object({
        count: z.number(),
        label: z.string(),
        suffix: z.string(),
      }),
      clientSatisfaction: z.object({
        percentage: z.number(),
        label: z.string(),
        suffix: z.string(),
      }),
    }),
    projects: z.array(projectSchema),
    designPattern: z.object({
      // Two image paths (uploaded files or URLs)
      images: z.array(z.string()).length(2),
      clientCount: z.number(),
      patterns: z.array(designPatternItemSchema),
    }),
    // Frontend will send selected existing services via their slugs
    serviceSlugs: z.array(z.string().min(1)).optional(),
    feature: z
      .union([z.string(), z.boolean()])
      .optional()
      .transform((val) => {
        if (val === undefined) return "false";
        if (typeof val === "string") {
          return val.toLowerCase() === "true" ? "true" : "false";
        }
        return val ? "true" : "false";
      }),
  }),
});

// Helper to validate URL or file path (starts with /)
const urlOrPath = z.string();

// Project schema for updates (all fields optional)
const updateProjectItemSchema = z.object({
  id: z.string().min(1).optional(),
  title: z.string().min(1).optional(),
  slug: z.string().min(1).optional(),
  description: z.string().min(1).optional(),
  image: urlOrPath.optional(),
});

// -----------------------------
// Update Project (partial fields)
// -----------------------------
export const updateProjectSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Project slug is required"),
  }),
  body: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    image: urlOrPath.optional(),
  }),
});

// -----------------------------
// Update Service (partial fields for service-level sections)
// -----------------------------
export const updateServiceSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Service slug is required"),
  }),
  body: z.object({
    hero: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: urlOrPath.optional(),
      })
      .optional(),
    philosophy: z
      .object({
        sectionLabel: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
      })
      .optional(),
    stats: z
      .object({
        interiorProjects: z
          .object({
            count: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
        designAwards: z
          .object({
            count: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
        clientSatisfaction: z
          .object({
            percentage: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
    designPattern: z
      .object({
        images: z.array(urlOrPath).min(0).max(2).optional(),
        clientCount: z.number().optional(),
        patterns: z.array(designPatternItemSchema).optional(),
      })
      .optional(),
    serviceSlugs: z.array(z.string().min(1)).optional(),
    feature: z
      .union([z.string(), z.boolean()])
      .optional()
      .default("false")
      .transform((val) => {
        if (typeof val === "string") {
          return val.toLowerCase() === "true" ? "true" : "false";
        }
        return val ? "true" : "false";
      }),
    projects: z.array(updateProjectItemSchema).optional(),
  }),
});

// Update Service without slug in URL (slug in body)
export const updateServiceWithoutSlugSchema = z.object({
  body: z.object({
    slug: z.string().min(1, "Service slug is required"),
    hero: z
      .object({
        title: z.string().optional(),
        description: z.string().optional(),
        image: urlOrPath.optional(),
      })
      .optional(),
    philosophy: z
      .object({
        sectionLabel: z.string().optional(),
        title: z.string().optional(),
        description: z.string().optional(),
      })
      .optional(),
    stats: z
      .object({
        interiorProjects: z
          .object({
            count: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
        designAwards: z
          .object({
            count: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
        clientSatisfaction: z
          .object({
            percentage: z.number().optional(),
            label: z.string().optional(),
            suffix: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
    designPattern: z
      .object({
        images: z.array(urlOrPath).min(0).max(2).optional(),
        clientCount: z.number().optional(),
        patterns: z.array(designPatternItemSchema).optional(),
      })
      .optional(),
    serviceSlugs: z.array(z.string().min(1)).optional(),
    feature: z
      .union([z.string(), z.boolean()])
      .optional()
      .transform((val) => {
        if (val === undefined) return "false";
        if (typeof val === "string") {
          return val.toLowerCase() === "true" ? "true" : "false";
        }
        return val ? "true" : "false";
      }),
    projects: z.array(updateProjectItemSchema).optional(),
  }),
});

// Get service by slug
export const getInteriorDesignServiceSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Project slug is required"),
  }),
});

// Delete service by slug
export const deleteInteriorDesignServiceSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Project slug is required"),
  }),
});
