import { Request, Response } from "express";
import {
  IProject,
  IInteriorDesignService,
} from "./interior-design-service.interface";
import {
  createInteriorDesignServiceSchema,
  updateProjectSchema,
  updateServiceSchema,
  updateServiceWithoutSlugSchema,
} from "./interior-design-service.validation";
import { InteriorDesignServiceService } from "./interior-design-service.service";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

// Helper function to generate a slug from a title
function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "") // Remove special characters
    .replace(/[\s_-]+/g, "-") // Replace spaces and underscores with hyphens
    .replace(/^-+|-+$/g, ""); // Remove leading/trailing hyphens
}

// Helper function to convert bracket notation form-data keys to nested objects
// e.g., { "hero[title]": "value" } -> { hero: { title: "value" } }
function convertBracketNotationToNested(body: any): any {
  const result: any = {};

  for (const key in body) {
    if (key.includes("[") && key.includes("]")) {
      // Parse keys like "hero[title]" or "stats[interiorProjects][count]"
      const parts = key.split("[").map((part) => part.replace("]", ""));
      let current = result;

      for (let i = 0; i < parts.length - 1; i++) {
        const part = parts[i];
        if (!current[part]) {
          current[part] = {};
        }
        current = current[part];
      }

      current[parts[parts.length - 1]] = body[key];
    } else {
      result[key] = body[key];
    }
  }

  return result;
}

// Helper function to parse JSON strings and convert string numbers to numbers
function preprocessFormData(body: any): any {
  // First convert bracket notation to nested objects
  const bracketConverted = convertBracketNotationToNested(body);
  const processed: any = { ...bracketConverted };

  // Helper to safely parse JSON strings
  const parseJsonField = (field: any) => {
    if (typeof field === "string") {
      try {
        return JSON.parse(field);
      } catch {
        return field;
      }
    }
    return field;
  };

  // Helper to convert string to number if it's a valid number
  const toNumber = (value: any): any => {
    if (typeof value === "string" && value.trim() !== "") {
      const num = Number(value);
      return isNaN(num) ? value : num;
    }
    return value;
  };

  // Parse nested objects that might come as JSON strings
  if (processed.hero) {
    processed.hero = parseJsonField(processed.hero);
    if (typeof processed.hero === "object" && processed.hero !== null) {
      processed.hero = { ...processed.hero };
    }
  }

  if (processed.philosophy) {
    processed.philosophy = parseJsonField(processed.philosophy);
  }

  if (processed.stats) {
    processed.stats = parseJsonField(processed.stats);
    if (typeof processed.stats === "object" && processed.stats !== null) {
      processed.stats = {
        ...processed.stats,
        interiorProjects: processed.stats.interiorProjects
          ? {
              ...processed.stats.interiorProjects,
              count: toNumber(processed.stats.interiorProjects.count),
            }
          : processed.stats.interiorProjects,
        designAwards: processed.stats.designAwards
          ? {
              ...processed.stats.designAwards,
              count: toNumber(processed.stats.designAwards.count),
            }
          : processed.stats.designAwards,
        clientSatisfaction: processed.stats.clientSatisfaction
          ? {
              ...processed.stats.clientSatisfaction,
              percentage: toNumber(
                processed.stats.clientSatisfaction.percentage
              ),
            }
          : processed.stats.clientSatisfaction,
      };
    }
  }

  if (processed.projects) {
    processed.projects = parseJsonField(processed.projects);
    if (Array.isArray(processed.projects)) {
      processed.projects = processed.projects.map((project: any) => {
        const parsed =
          typeof project === "string" ? parseJsonField(project) : project;
        return parsed;
      });
    }
  }

  if (processed.designPattern) {
    processed.designPattern = parseJsonField(processed.designPattern);
    if (
      typeof processed.designPattern === "object" &&
      processed.designPattern !== null
    ) {
      processed.designPattern = {
        ...processed.designPattern,
        clientCount: toNumber(processed.designPattern.clientCount),
        images: processed.designPattern.images
          ? parseJsonField(processed.designPattern.images)
          : processed.designPattern.images,
      };
    }
  }

  if (processed.serviceSlugs) {
    processed.serviceSlugs = parseJsonField(processed.serviceSlugs);
  }

  return processed;
}

export const interiorDesignServiceController = {
  // Create a new service
  async create(req: Request, res: Response) {
    try {
      console.log(
        "[InteriorDesignService] Incoming create request - headers:",
        req.headers
      );
      console.log(
        "[InteriorDesignService] Incoming create request - body (raw):",
        req.body
      );

      // Preprocess form-data: parse JSON strings and convert string numbers to numbers
      req.body = preprocessFormData(req.body);
      console.log(
        "[InteriorDesignService] Body after preprocessing:",
        JSON.stringify(req.body, null, 2)
      );

      // Auto-generate slugs for projects if missing
      if (Array.isArray(req.body.projects)) {
        req.body.projects = req.body.projects.map((project: any) => {
          if (!project.slug && project.title) {
            project.slug = generateSlug(project.title);
            console.log(
              `[InteriorDesignService] Auto-generated slug for project "${project.title}": ${project.slug}`
            );
          }
          return project;
        });
      }

      // Auto-generate slug for the main service from hero.title if missing
      if (!req.body.slug && req.body.hero && req.body.hero.title) {
        req.body.slug = generateSlug(req.body.hero.title);
        console.log(
          `[InteriorDesignService] Auto-generated slug for service from hero title "${req.body.hero.title}": ${req.body.slug}`
        );
      }

      // Process serviceSlugs - filter out the current service's slug
      if (Array.isArray(req.body.serviceSlugs)) {
        req.body.serviceSlugs = req.body.serviceSlugs
          .filter((slug: string) => {
            // Do not include the current service itself (other services only)
            return req.body.slug && slug !== req.body.slug;
          })
          .filter(Boolean);

        console.log(
          "[InteriorDesignService] serviceSlugs after processing:",
          req.body.serviceSlugs
        );
      } else if (!req.body.serviceSlugs) {
        // Ensure serviceSlugs is always an array (default to empty array)
        req.body.serviceSlugs = [];
      }

      // Process all uploaded files and inject them into the correct places
      const anyReq = req as any;
      const files: Express.Multer.File[] = [];

      // Collect all files (single file or array of files)
      // When using .any(), files can be in req.file, req.files (array), or req.files (object)
      if (anyReq.file) {
        files.push(anyReq.file as Express.Multer.File);
      } else if (anyReq.files) {
        if (Array.isArray(anyReq.files)) {
          files.push(...anyReq.files);
        } else if (typeof anyReq.files === "object") {
          // If req.files is an object, flatten it
          Object.values(anyReq.files).forEach((fileOrArray: any) => {
            if (Array.isArray(fileOrArray)) {
              files.push(...fileOrArray);
            } else if (fileOrArray) {
              files.push(fileOrArray);
            }
          });
        }
      }

      console.log(
        "[InteriorDesignService] All uploaded files:",
        files.map((f) => ({ fieldname: f.fieldname, filename: f.filename }))
      );
      console.log("[InteriorDesignService] req.file:", anyReq.file);
      console.log("[InteriorDesignService] req.files:", anyReq.files);

      // Process hero image (upload to Cloudinary)
      const heroFile = files.find(
        (f) =>
          f.fieldname === "hero[image]" ||
          f.fieldname === "heroImage" ||
          f.fieldname === "hero_image"
      );
      if (heroFile) {
        console.log(
          "[InteriorDesignService] Uploaded hero image metadata:",
          heroFile
        );

        // Ensure hero is an object
        if (!req.body.hero || typeof req.body.hero !== "object") {
          req.body.hero = {};
        }

        // Upload buffer to Cloudinary and set partial path
        try {
          const uploadResult: any = await uploadToCloudinary(
            heroFile.buffer,
            "ecoweb/interior-design-service"
          );
          const fullUrl = uploadResult.secure_url || uploadResult.url || "";
          (req.body.hero as any).image = extractCloudinaryPath(fullUrl);
          console.log(
            "[InteriorDesignService] hero after injecting cloudinary path:",
            req.body.hero
          );
        } catch (err) {
          console.error(
            "[InteriorDesignService] Failed to upload hero image to Cloudinary:",
            err
          );
        }
      } else {
        console.warn(
          "[InteriorDesignService] No hero image file found. Looking for fieldnames: hero[image], heroImage, hero_image"
        );
      }

      // Process project images (upload to Cloudinary)
      if (Array.isArray(req.body.projects)) {
        req.body.projects = await Promise.all(
          req.body.projects.map(async (project: any, index: number) => {
            // Look for files with field names like: projects[0][image], projects[1][image], etc.
            const projectImageFile = files.find(
              (f) =>
                f.fieldname === `projects[${index}][image]` ||
                f.fieldname === `projects.${index}.image` ||
                f.fieldname === `projects[${index}].image`
            );

            if (projectImageFile) {
              console.log(
                `[InteriorDesignService] Uploaded project[${index}] image metadata:`,
                projectImageFile
              );
              try {
                const uploadResult: any = await uploadToCloudinary(
                  projectImageFile.buffer,
                  "ecoweb/interior-design-service"
                );
                const fullUrl =
                  uploadResult.secure_url || uploadResult.url || "";
                return { ...project, image: extractCloudinaryPath(fullUrl) };
              } catch (err) {
                console.error(
                  `[InteriorDesignService] Failed to upload project[${index}] image to Cloudinary:`,
                  err
                );
              }
            } else {
              console.warn(
                `[InteriorDesignService] No image file found for project[${index}]. Looking for: projects[${index}][image]`
              );
            }

            // If no file uploaded or upload failed, keep existing image or leave undefined (validation will catch it)
            return project;
          })
        );
      }

      // Process designPattern images (expecting 2 images)
      if (
        req.body.designPattern &&
        typeof req.body.designPattern === "object"
      ) {
        const designPatternImages: string[] = [];

        // First, collect all files with designPattern[images][] notation (array upload)
        const arrayNotationFiles = files.filter(
          (f) =>
            f.fieldname === "designPattern[images][]" ||
            f.fieldname === "designPattern.images"
        );

        if (arrayNotationFiles.length > 0) {
          // Use array notation files (take first 2)
          for (const imageFile of arrayNotationFiles.slice(0, 2)) {
            try {
              const uploadResult: any = await uploadToCloudinary(
                imageFile.buffer,
                "ecoweb/interior-design-service"
              );
              const fullUrl = uploadResult.secure_url || uploadResult.url || "";
              designPatternImages.push(extractCloudinaryPath(fullUrl));
              console.log(
                "[InteriorDesignService] Uploaded designPattern image (array notation):",
                imageFile.fieldname
              );
            } catch (err) {
              console.error(
                "[InteriorDesignService] Failed to upload designPattern image to Cloudinary:",
                err
              );
            }
          }
        } else {
          // Look for indexed files: designPattern[images][0], designPattern[images][1]
          for (let i = 0; i < 2; i++) {
            const imageFile = files.find(
              (f) =>
                f.fieldname === `designPattern[images][${i}]` ||
                f.fieldname === `designPattern.images.${i}`
            );

            if (imageFile) {
              try {
                const uploadResult: any = await uploadToCloudinary(
                  imageFile.buffer,
                  "ecoweb/interior-design-service"
                );
                const fullUrl =
                  uploadResult.secure_url || uploadResult.url || "";
                designPatternImages.push(extractCloudinaryPath(fullUrl));
                console.log(
                  `[InteriorDesignService] Uploaded designPattern image[${i}]:`,
                  imageFile.fieldname
                );
              } catch (err) {
                console.error(
                  `[InteriorDesignService] Failed to upload designPattern image[${i}] to Cloudinary:`,
                  err
                );
              }
            }
          }
        }

        // If we found images, inject them
        if (designPatternImages.length > 0) {
          req.body.designPattern.images = designPatternImages;
          console.log(
            "[InteriorDesignService] designPattern.images after injection:",
            req.body.designPattern.images
          );
        } else {
          console.warn(
            "[InteriorDesignService] No designPattern images found. Looking for: designPattern[images][], designPattern.images, or designPattern[images][0/1]"
          );
        }
      }

      console.log(
        "[InteriorDesignService] Body after file injection:",
        JSON.stringify(req.body, null, 2)
      );

      const parsed = createInteriorDesignServiceSchema.safeParse({
        body: req.body,
      });
      if (!parsed.success) {
        console.error(
          "[InteriorDesignService] Validation failed:",
          parsed.error.errors
        );
        return res
          .status(400)
          .json({ success: false, errors: parsed.error.errors });
      }

      // Ensure slug is always present (should be there from auto-generation, but double-check)
      if (!parsed.data.body.slug && parsed.data.body.hero?.title) {
        parsed.data.body.slug = generateSlug(parsed.data.body.hero.title);
        console.log(
          `[InteriorDesignService] Ensured slug is present: ${parsed.data.body.slug}`
        );
      }

      // Ensure serviceSlugs is always an array (schema allows optional)
      if (!parsed.data.body.serviceSlugs) {
        parsed.data.body.serviceSlugs = [];
      }

      const service = await InteriorDesignServiceService.create(
        parsed.data.body as any
      );
      console.log(
        "[InteriorDesignService] Service created successfully with id:",
        (service as any)._id
      );
      return res.status(201).json({ success: true, data: service });
    } catch (error) {
      console.error(
        "[InteriorDesignService] Unexpected error in create:",
        error
      );
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Get all services
  async getAll(req: Request, res: Response) {
    try {
      const services = await InteriorDesignServiceService.getAll();
      return res.status(200).json({ success: true, data: services });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Get all featured services (where feature === true)
  async getFeaturedServices(req: Request, res: Response) {
    try {
      const featuredServices =
        await InteriorDesignServiceService.getFeaturedServices();
      return res.status(200).json({ success: true, data: featuredServices });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Get all hero data from all services
  async getAllHeroData(req: Request, res: Response) {
    try {
      const heroData = await InteriorDesignServiceService.getAllHeroData();
      return res.status(200).json({ success: true, data: heroData });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Get a specific service by slug
  async getServiceBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const service = await InteriorDesignServiceService.getServiceBySlug(slug);
      if (!service)
        return res
          .status(404)
          .json({ success: false, message: "Service not found" });

      return res.status(200).json({ success: true, data: service });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Get a specific project by slug
  async getBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const project = await InteriorDesignServiceService.getBySlug(slug);
      if (!project)
        return res
          .status(404)
          .json({ success: false, message: "Project not found" });

      return res.status(200).json({ success: true, data: project });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Edit a specific project by slug (partial updates)
  async editProjectBySlug(req: Request, res: Response) {
    try {
      // Check for uploaded image file
      const anyReq = req as any;
      const files: Express.Multer.File[] = [];

      if (anyReq.file) {
        files.push(anyReq.file as Express.Multer.File);
      } else if (anyReq.files) {
        if (Array.isArray(anyReq.files)) {
          files.push(...anyReq.files);
        } else if (typeof anyReq.files === "object") {
          Object.values(anyReq.files).forEach((fileOrArray: any) => {
            if (Array.isArray(fileOrArray)) {
              files.push(...fileOrArray);
            } else if (fileOrArray) {
              files.push(fileOrArray);
            }
          });
        }
      }

      // If image file is uploaded, process it
      if (files.length > 0) {
        const imageFile = files.find(
          (f) =>
            f.fieldname === "image" ||
            f.fieldname === "project[image]" ||
            f.fieldname === "projectImage"
        );

        if (imageFile) {
          try {
            const uploadResult: any = await uploadToCloudinary(
              imageFile.buffer,
              "ecoweb/interior-design-service"
            );
            const fullUrl = uploadResult.secure_url || uploadResult.url || "";
            req.body.image = extractCloudinaryPath(fullUrl);
            console.log(
              "[InteriorDesignService] Uploaded project image:",
              req.body.image
            );
          } catch (err) {
            console.error(
              "[InteriorDesignService] Failed to upload project image:",
              err
            );
          }
        }
      }

      const parsed = updateProjectSchema.safeParse({
        params: req.params,
        body: req.body,
      });
      if (!parsed.success) {
        return res
          .status(400)
          .json({ success: false, errors: parsed.error.errors });
      }

      const { slug } = parsed.data.params;
      console.log(slug, "this is my slug", parsed.data.body);
      const updateData: Partial<IProject> = parsed.data.body;

      // Only include image in updateData if it was actually provided (either uploaded or passed in body)
      // If image is undefined, null, or empty string, it won't be in updateData, so existing image will be preserved
      if (
        !updateData.image ||
        updateData.image === null ||
        updateData.image === ""
      ) {
        delete updateData.image; // Ensure we don't send null/empty which could overwrite
      }

      const updatedProject = await InteriorDesignServiceService.editBySlug(
        slug,
        updateData
      );
      if (!updatedProject)
        return res
          .status(404)
          .json({ success: false, message: "Project not found" });

      return res.status(200).json({ success: true, data: updatedProject });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Edit service-level fields (slug in body)
  async editServiceWithoutSlug(req: Request, res: Response) {
    try {
      console.log(
        "[InteriorDesignService] PATCH / editServiceWithoutSlug - raw body:",
        req.body
      );

      // Preprocess form-data: convert bracket notation and parse JSON strings
      req.body = preprocessFormData(req.body);
      console.log(
        "[InteriorDesignService] PATCH / editServiceWithoutSlug - preprocessed body:",
        JSON.stringify(req.body, null, 2)
      );

      // Handle file uploads if any
      const anyReq = req as any;
      if (anyReq.file || anyReq.files) {
        const files: Express.Multer.File[] = [];

        if (anyReq.file) {
          files.push(anyReq.file as Express.Multer.File);
        } else if (anyReq.files) {
          if (Array.isArray(anyReq.files)) {
            files.push(...anyReq.files);
          } else if (typeof anyReq.files === "object") {
            Object.values(anyReq.files).forEach((fileOrArray: any) => {
              if (Array.isArray(fileOrArray)) {
                files.push(...fileOrArray);
              } else if (fileOrArray) {
                files.push(fileOrArray);
              }
            });
          }
        }

        // Process hero image (upload to Cloudinary)
        const heroFile = files.find(
          (f) =>
            f.fieldname === "hero[image]" ||
            f.fieldname === "heroImage" ||
            f.fieldname === "hero_image"
        );
        if (heroFile) {
          if (!req.body.hero || typeof req.body.hero !== "object") {
            req.body.hero = {};
          }
          try {
            const uploadResult: any = await uploadToCloudinary(
              heroFile.buffer,
              "ecoweb/interior-design-service"
            );
            const fullUrl = uploadResult.secure_url || uploadResult.url || "";
            (req.body.hero as any).image = extractCloudinaryPath(fullUrl);
            console.log(
              "[InteriorDesignService] PATCH / - injected hero cloudinary path:",
              (req.body.hero as any).image
            );
          } catch (err) {
            console.error(
              "[InteriorDesignService] PATCH / - failed to upload hero to Cloudinary:",
              err
            );
          }
        }

        // Process project images (upload to Cloudinary)
        if (Array.isArray(req.body.projects)) {
          req.body.projects = await Promise.all(
            req.body.projects.map(async (project: any, index: number) => {
              const projectImageFile = files.find(
                (f) =>
                  f.fieldname === `projects[${index}][image]` ||
                  f.fieldname === `projects.${index}.image` ||
                  f.fieldname === `projects[${index}].image`
              );
              if (projectImageFile) {
                console.log(
                  `[InteriorDesignService] PATCH / - uploaded project[${index}] image metadata:`,
                  projectImageFile
                );
                try {
                  const uploadResult: any = await uploadToCloudinary(
                    projectImageFile.buffer,
                    "ecoweb/interior-design-service"
                  );
                  const fullUrl =
                    uploadResult.secure_url || uploadResult.url || "";
                  return { ...project, image: extractCloudinaryPath(fullUrl) };
                } catch (err) {
                  console.error(
                    `[InteriorDesignService] PATCH / - failed to upload project[${index}] to Cloudinary:`,
                    err
                  );
                }
              }
              return project;
            })
          );
        }

        // Process designPattern images (upload to Cloudinary)
        if (
          req.body.designPattern &&
          typeof req.body.designPattern === "object"
        ) {
          const designPatternImages: string[] = [];
          const arrayNotationFiles = files.filter(
            (f) =>
              f.fieldname === "designPattern[images][]" ||
              f.fieldname === "designPattern.images"
          );
          if (arrayNotationFiles.length > 0) {
            for (const imageFile of arrayNotationFiles.slice(0, 2)) {
              try {
                const uploadResult: any = await uploadToCloudinary(
                  imageFile.buffer,
                  "ecoweb/interior-design-service"
                );
                const fullUrl =
                  uploadResult.secure_url || uploadResult.url || "";
                designPatternImages.push(extractCloudinaryPath(fullUrl));
              } catch (err) {
                console.error(
                  "[InteriorDesignService] PATCH / - failed to upload designPattern image to Cloudinary:",
                  err
                );
              }
            }
          } else {
            for (let i = 0; i < 2; i++) {
              const imageFile = files.find(
                (f) =>
                  f.fieldname === `designPattern[images][${i}]` ||
                  f.fieldname === `designPattern.images.${i}`
              );
              if (imageFile) {
                try {
                  const uploadResult: any = await uploadToCloudinary(
                    imageFile.buffer,
                    "ecoweb/interior-design-service"
                  );
                  const fullUrl =
                    uploadResult.secure_url || uploadResult.url || "";
                  designPatternImages.push(extractCloudinaryPath(fullUrl));
                } catch (err) {
                  console.error(
                    `[InteriorDesignService] PATCH / - failed to upload designPattern image[${i}] to Cloudinary:`,
                    err
                  );
                }
              }
            }
          }
          if (designPatternImages.length > 0) {
            req.body.designPattern.images = designPatternImages;
          }
        }
      }

      const parsed = updateServiceWithoutSlugSchema.safeParse({
        body: req.body,
      });
      if (!parsed.success) {
        console.error(
          "[InteriorDesignService] PATCH / validation failed:",
          parsed.error.errors
        );
        return res
          .status(400)
          .json({ success: false, errors: parsed.error.errors });
      }

      const { slug } = parsed.data.body;
      const updateData = { ...parsed.data.body };
      delete (updateData as any).slug; // Remove slug from updateData as it's used to find the service

      // Clean up: remove null, undefined, or empty string images to preserve existing ones
      const cleanImages = (obj: any) => {
        if (obj && typeof obj === "object") {
          for (const key in obj) {
            if (key === "image" && (obj[key] == null || obj[key] === "")) {
              delete obj[key];
            } else if (typeof obj[key] === "object") {
              cleanImages(obj[key]);
            }
          }
        }
      };
      cleanImages(updateData);

      console.log(
        "[InteriorDesignService] PATCH / - calling updateServiceBySlug with:",
        JSON.stringify(updateData, null, 2)
      );
      const updatedService =
        await InteriorDesignServiceService.updateServiceBySlug(
          slug,
          updateData
        );
      if (!updatedService)
        return res
          .status(404)
          .json({ success: false, message: "Service not found" });

      console.log("[InteriorDesignService] PATCH / - update successful");
      return res.status(200).json({ success: true, data: updatedService });
    } catch (error) {
      console.error("[InteriorDesignService] PATCH / error:", error);
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Edit service-level fields (hero, philosophy, stats)
  async editService(req: Request, res: Response) {
    try {
      console.log(
        "[InteriorDesignService] PATCH editService - raw body:",
        req.body
      );

      // Preprocess form-data: convert bracket notation and parse JSON strings
      req.body = preprocessFormData(req.body);
      console.log(
        "[InteriorDesignService] PATCH editService - preprocessed body:",
        JSON.stringify(req.body, null, 2)
      );

      // Get existing service to preserve images
      const existingService =
        await InteriorDesignServiceService.getServiceBySlug(req.params.slug);
      if (!existingService) {
        return res
          .status(404)
          .json({ success: false, message: "Service not found" });
      }

      // Handle file uploads if any
      const anyReq = req as any;
      if (anyReq.file || anyReq.files) {
        const files: Express.Multer.File[] = [];

        if (anyReq.file) {
          files.push(anyReq.file as Express.Multer.File);
        } else if (anyReq.files) {
          if (Array.isArray(anyReq.files)) {
            files.push(...anyReq.files);
          } else if (typeof anyReq.files === "object") {
            Object.values(anyReq.files).forEach((fileOrArray: any) => {
              if (Array.isArray(fileOrArray)) {
                files.push(...fileOrArray);
              } else if (fileOrArray) {
                files.push(fileOrArray);
              }
            });
          }
        }

        // Process hero image (upload to Cloudinary)
        const heroFile = files.find(
          (f) =>
            f.fieldname === "hero[image]" ||
            f.fieldname === "heroImage" ||
            f.fieldname === "hero_image"
        );
        if (heroFile) {
          if (!req.body.hero || typeof req.body.hero !== "object") {
            req.body.hero = {};
          }
          try {
            const uploadResult: any = await uploadToCloudinary(
              heroFile.buffer,
              "ecoweb/interior-design-service"
            );
            const fullUrl = uploadResult.secure_url || uploadResult.url || "";
            (req.body.hero as any).image = extractCloudinaryPath(fullUrl);
            console.log(
              "[InteriorDesignService] PATCH - injected hero cloudinary path:",
              (req.body.hero as any).image
            );
          } catch (err) {
            console.error(
              "[InteriorDesignService] PATCH - failed to upload hero to Cloudinary:",
              err
            );
          }
        }

        // Process project images (upload to Cloudinary)
        if (Array.isArray(req.body.projects)) {
          req.body.projects = await Promise.all(
            req.body.projects.map(async (project: any, index: number) => {
              const projectImageFile = files.find(
                (f) =>
                  f.fieldname === `projects[${index}][image]` ||
                  f.fieldname === `projects.${index}.image` ||
                  f.fieldname === `projects[${index}].image`
              );
              if (projectImageFile) {
                console.log(
                  `[InteriorDesignService] PATCH - uploaded project[${index}] image metadata:`,
                  projectImageFile
                );
                try {
                  const uploadResult: any = await uploadToCloudinary(
                    projectImageFile.buffer,
                    "ecoweb/interior-design-service"
                  );
                  const fullUrl =
                    uploadResult.secure_url || uploadResult.url || "";
                  return { ...project, image: extractCloudinaryPath(fullUrl) };
                } catch (err) {
                  console.error(
                    `[InteriorDesignService] PATCH - failed to upload project[${index}] to Cloudinary:`,
                    err
                  );
                }
              } else if (!project.image) {
                // Preserve existing image if no new image provided
                let existingProject;
                if (project.id || project.slug) {
                  existingProject = existingService.projects.find(
                    (p) => p.id === project.id || p.slug === project.slug
                  );
                } else {
                  // Assume same index if no id/slug provided
                  existingProject = existingService.projects[index];
                }
                if (existingProject) {
                  project.image = existingProject.image;
                }
              }
              return project;
            })
          );
        }

        // Process designPattern images (upload to Cloudinary)
        if (
          req.body.designPattern &&
          typeof req.body.designPattern === "object"
        ) {
          const designPatternImages: string[] = [];
          const arrayNotationFiles = files.filter(
            (f) =>
              f.fieldname === "designPattern[images][]" ||
              f.fieldname === "designPattern.images"
          );
          if (arrayNotationFiles.length > 0) {
            for (const imageFile of arrayNotationFiles.slice(0, 2)) {
              try {
                const uploadResult: any = await uploadToCloudinary(
                  imageFile.buffer,
                  "ecoweb/interior-design-service"
                );
                const fullUrl =
                  uploadResult.secure_url || uploadResult.url || "";
                designPatternImages.push(extractCloudinaryPath(fullUrl));
              } catch (err) {
                console.error(
                  "[InteriorDesignService] PATCH - failed to upload designPattern image to Cloudinary:",
                  err
                );
              }
            }
          } else {
            for (let i = 0; i < 2; i++) {
              const imageFile = files.find(
                (f) =>
                  f.fieldname === `designPattern[images][${i}]` ||
                  f.fieldname === `designPattern.images.${i}`
              );
              if (imageFile) {
                try {
                  const uploadResult: any = await uploadToCloudinary(
                    imageFile.buffer,
                    "ecoweb/interior-design-service"
                  );
                  const fullUrl =
                    uploadResult.secure_url || uploadResult.url || "";
                  designPatternImages.push(extractCloudinaryPath(fullUrl));
                } catch (err) {
                  console.error(
                    `[InteriorDesignService] PATCH - failed to upload designPattern image[${i}] to Cloudinary:`,
                    err
                  );
                }
              }
            }
          }
          if (designPatternImages.length > 0) {
            req.body.designPattern.images = designPatternImages;
          } else if (req.body.designPattern && !req.body.designPattern.images) {
            // Preserve existing images if no new images provided
            req.body.designPattern.images =
              existingService.designPattern.images;
          }
        }
      }

      // Clean up: remove null, undefined, or empty string images to preserve existing ones
      const cleanImages = (obj: any) => {
        if (obj && typeof obj === "object") {
          for (const key in obj) {
            if (key === "image" && (obj[key] == null || obj[key] === "")) {
              delete obj[key];
            } else if (typeof obj[key] === "object") {
              cleanImages(obj[key]);
            }
          }
        }
      };
      cleanImages(req.body);

      const parsed = updateServiceSchema.safeParse({
        params: req.params,
        body: req.body,
      });
      if (!parsed.success) {
        console.error(
          "[InteriorDesignService] PATCH validation failed:",
          parsed.error.errors
        );
        return res
          .status(400)
          .json({ success: false, errors: parsed.error.errors });
      }

      const { slug } = parsed.data.params;
      const updateData = parsed.data.body;

      console.log(
        "[InteriorDesignService] PATCH - calling updateServiceBySlug with:",
        JSON.stringify(updateData, null, 2)
      );
      const updatedService =
        await InteriorDesignServiceService.updateServiceBySlug(
          slug,
          updateData
        );
      if (!updatedService)
        return res
          .status(404)
          .json({ success: false, message: "Service not found" });

      console.log("[InteriorDesignService] PATCH - update successful");
      return res.status(200).json({ success: true, data: updatedService });
    } catch (error) {
      console.error("[InteriorDesignService] PATCH error:", error);
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Delete a specific service by slug
  async deleteServiceBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const deletedService =
        await InteriorDesignServiceService.deleteServiceBySlug(slug);
      if (!deletedService)
        return res
          .status(404)
          .json({ success: false, message: "Service not found" });

      return res.status(200).json({
        success: true,
        message: "Service deleted successfully",
        data: deletedService,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },

  // Delete a specific project by slug
  async deleteBySlug(req: Request, res: Response) {
    try {
      const { slug } = req.params;
      const deletedProject = await InteriorDesignServiceService.deleteBySlug(
        slug
      );
      if (!deletedProject)
        return res
          .status(404)
          .json({ success: false, message: "Project not found" });

      return res.status(200).json({
        success: true,
        message: "Project deleted successfully",
        data: deletedProject,
      });
    } catch (error) {
      return res
        .status(500)
        .json({ success: false, error: (error as Error).message });
    }
  },
};
