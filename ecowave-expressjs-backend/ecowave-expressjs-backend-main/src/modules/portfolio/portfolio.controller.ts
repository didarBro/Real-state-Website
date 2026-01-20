import { Request, Response, NextFunction } from "express";
import { portfolioService } from "./portfolio.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

const getAllProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const type = req.query.type as string | undefined;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;

    const result = await portfolioService.getAllProjects(type, page, limit);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectsByType = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Type can come from params (if route has :type) or be undefined
    // Decode URL-encoded type parameter (handles spaces and special characters)
    const type = req.params.type
      ? decodeURIComponent(req.params.type)
      : undefined;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 12;

    // If type is not provided, "all", or empty, get all projects
    // Note: The service will slugify the type name automatically
    const typeParam =
      type && type.trim() && type.toLowerCase() !== "all"
        ? type.trim()
        : undefined;

    const result = await portfolioService.getProjectsByType(
      typeParam,
      page,
      limit
    );
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectByName = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.params;
    const result = await portfolioService.getProjectByName(name);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await portfolioService.getProjectById(id);
    // Wrap the single project in an array as per the specified response format
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: [result],
    });
  } catch (error) {
    next(error);
  }
};

const getProjectBasicInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.params;
    const result = await portfolioService.getProjectBasicInfo(name);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectBeforeImages = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.params;
    const result = await portfolioService.getProjectBeforeImages(name);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getProjectOverview = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { name } = req.params;
    const result = await portfolioService.getProjectOverview(name);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Handle file uploads - convert to object format
    const files = req.files as
      | Express.Multer.File[]
      | { [fieldname: string]: Express.Multer.File[] };
    const filesObj: { [key: string]: Express.Multer.File[] } = {};

    if (Array.isArray(files)) {
      files.forEach((file: Express.Multer.File) => {
        if (!filesObj[file.fieldname]) {
          filesObj[file.fieldname] = [];
        }
        filesObj[file.fieldname].push(file);
      });
    } else if (files) {
      Object.assign(filesObj, files);
    }

    // Handle hero_image - prefer file upload over URL
    let hero_image = req.body.hero_image;
    if (filesObj.hero_image && filesObj.hero_image.length > 0) {
      const uploadResult = await uploadToCloudinary(
        filesObj.hero_image[0].buffer
      );
      const fullUrl = (uploadResult as any).secure_url;
      hero_image = extractCloudinaryPath(fullUrl);
    }

    // Validate that hero_image is provided (either file or URL)
    if (!hero_image) {
      return sendResponse(res, {
        statusCode: httpStatus.BAD_REQUEST,
        success: false,
        message:
          "Hero image is required. Please provide either a file upload or a URL.",
      });
    }

    // Parse JSON strings for complex fields
    let keyFeatures: any[] = [];
    if (req.body.keyFeatures) {
      if (typeof req.body.keyFeatures === "string") {
        try {
          keyFeatures = JSON.parse(req.body.keyFeatures);
        } catch {
          // If parsing fails, try to handle legacy format (array of strings)
          try {
            const parsed = JSON.parse(req.body.keyFeatures);
            if (
              Array.isArray(parsed) &&
              parsed.length > 0 &&
              typeof parsed[0] === "string"
            ) {
              // Legacy format: convert array of strings to new format
              keyFeatures = [{ title: "Features", bulletPoints: parsed }];
            } else {
              keyFeatures = parsed;
            }
          } catch {
            keyFeatures = [
              { title: "Features", bulletPoints: [req.body.keyFeatures] },
            ];
          }
        }
      } else if (Array.isArray(req.body.keyFeatures)) {
        // Check if it's legacy format (array of strings) or new format (array of objects)
        if (
          req.body.keyFeatures.length > 0 &&
          typeof req.body.keyFeatures[0] === "string"
        ) {
          // Legacy format: convert to new format
          keyFeatures = [
            { title: "Features", bulletPoints: req.body.keyFeatures },
          ];
        } else {
          // New format: array of objects with title and bulletPoints
          keyFeatures = req.body.keyFeatures;
        }
      }
    }

    // Handle images as pairs of before/after images
    let images: any[] = [];

    // Method 1: Support pair-based uploads (imagePair_0_beforeImage, imagePair_0_afterImage, etc.)
    const pairPattern = /^imagePair_(\d+)_(beforeImage|afterImage)$/;
    const pairMap: {
      [key: number]: {
        beforeImage?: Express.Multer.File;
        afterImage?: Express.Multer.File;
      };
    } = {};

    Object.keys(filesObj).forEach((fieldname) => {
      const match = fieldname.match(pairPattern);
      if (match) {
        const pairIndex = parseInt(match[1]);
        const imageType = match[2] as "beforeImage" | "afterImage";
        if (!pairMap[pairIndex]) {
          pairMap[pairIndex] = {};
        }
        if (filesObj[fieldname] && filesObj[fieldname].length > 0) {
          pairMap[pairIndex][imageType] = filesObj[fieldname][0];
        }
      }
    });

    // If we have pair-based uploads, use them
    if (Object.keys(pairMap).length > 0) {
      images = await Promise.all(
        Object.keys(pairMap)
          .map((index) => parseInt(index))
          .sort((a, b) => a - b)
          .map(async (index) => {
            const pair = pairMap[index];
            const beforeUrl = pair.beforeImage
              ? ((await uploadToCloudinary(pair.beforeImage.buffer)) as any)
                  .secure_url
              : "";
            const afterUrl = pair.afterImage
              ? ((await uploadToCloudinary(pair.afterImage.buffer)) as any)
                  .secure_url
              : "";
            const imagePair: any = {
              afterImage: {
                url: afterUrl ? extractCloudinaryPath(afterUrl) : "",
              },
            };
            if (beforeUrl) {
              imagePair.beforeImage = {
                url: extractCloudinaryPath(beforeUrl),
              };
            }
            return imagePair;
          })
      );
      images = images.filter(
        (pair: {
          beforeImage?: { url: string };
          afterImage: { url: string };
        }) => pair.afterImage.url
      );
    }
    // Method 2: Fallback to array-based uploads (beforeImages[] and afterImages[] paired by index)
    else if (
      filesObj.beforeImages &&
      filesObj.beforeImages.length > 0 &&
      filesObj.afterImages &&
      filesObj.afterImages.length > 0
    ) {
      const maxLength = Math.max(
        filesObj.beforeImages.length,
        filesObj.afterImages.length
      );
      images = await Promise.all(
        Array.from({ length: maxLength }, async (_, index) => {
          const beforeUrl =
            index < filesObj.beforeImages.length
              ? (
                  (await uploadToCloudinary(
                    (filesObj.beforeImages[index] as Express.Multer.File).buffer
                  )) as any
                ).secure_url
              : "";
          const afterUrl =
            index < filesObj.afterImages.length
              ? (
                  (await uploadToCloudinary(
                    (filesObj.afterImages[index] as Express.Multer.File).buffer
                  )) as any
                ).secure_url
              : "";
          const imagePair: any = {
            afterImage: {
              url: afterUrl ? extractCloudinaryPath(afterUrl) : "",
            },
          };
          if (beforeUrl) {
            imagePair.beforeImage = {
              url: extractCloudinaryPath(beforeUrl),
            };
          }
          return imagePair;
        })
      );
      images = images.filter(
        (pair: {
          beforeImage?: { url: string };
          afterImage: { url: string };
        }) => pair.afterImage.url
      );
    }
    // Method 3: Handle JSON string or array of image pairs
    else if (req.body.images) {
      if (typeof req.body.images === "string") {
        try {
          images = JSON.parse(req.body.images);
        } catch {
          images = [];
        }
      } else if (Array.isArray(req.body.images)) {
        images = req.body.images;
      }
    }

    let testimonial: any = {};
    if (req.body.testimonial) {
      if (typeof req.body.testimonial === "string") {
        try {
          testimonial = JSON.parse(req.body.testimonial);
          // Handle legacy format where videoUrl is a string or array of strings
          if (testimonial.videoUrl && !testimonial.videos) {
            const videoUrls = Array.isArray(testimonial.videoUrl)
              ? testimonial.videoUrl
              : [testimonial.videoUrl];
            // Convert legacy format to new format
            testimonial.videos = videoUrls.map((url: string) => ({
              videoUrl: url,
              thumbnail_url: "", // Default empty thumbnail for legacy data
            }));
            delete testimonial.videoUrl;
          }
        } catch {
          testimonial = {};
        }
      } else if (typeof req.body.testimonial === "object") {
        testimonial = req.body.testimonial;
        // Handle legacy format where videoUrl is a string or array of strings
        if (testimonial.videoUrl && !testimonial.videos) {
          const videoUrls = Array.isArray(testimonial.videoUrl)
            ? testimonial.videoUrl
            : [testimonial.videoUrl];
          // Convert legacy format to new format
          testimonial.videos = videoUrls.map((url: string) => ({
            videoUrl: url,
            thumbnail_url: "", // Default empty thumbnail for legacy data
          }));
          delete testimonial.videoUrl;
        }
      }
    }

    // Handle feature field - convert string to boolean if needed
    let feature = false;
    if (req.body.feature !== undefined) {
      feature =
        req.body.feature === true ||
        req.body.feature === "true" ||
        req.body.feature === "1";
    }

    const projectData = {
      title: req.body.title,
      type: req.body.type,
      projectType: req.body.projectType,
      description: req.body.description,
      location: req.body.location,
      hero_image,
      year: req.body.year,
      area: req.body.area,
      client: req.body.client,
      projectOverview: req.body.projectOverview,
      keyFeatures,
      duration: req.body.duration,
      feature,
      images,
      testimonial,
    };

    const result = await portfolioService.createProject(projectData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Project created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: any = {};
    const files = req.files as
      | Express.Multer.File[]
      | { [fieldname: string]: Express.Multer.File[] };

    // Convert files to object format
    const filesObj: { [key: string]: Express.Multer.File[] } = {};
    if (Array.isArray(files)) {
      files.forEach((file: Express.Multer.File) => {
        if (!filesObj[file.fieldname]) {
          filesObj[file.fieldname] = [];
        }
        filesObj[file.fieldname].push(file);
      });
    } else if (files) {
      Object.assign(filesObj, files);
    }

    // Handle text fields
    if (req.body.title) updateData.title = req.body.title;
    if (req.body.type) updateData.type = req.body.type;
    if (req.body.projectType !== undefined)
      updateData.projectType = req.body.projectType;
    if (req.body.description) updateData.description = req.body.description;
    if (req.body.location) updateData.location = req.body.location;
    if (req.body.year) updateData.year = req.body.year;
    if (req.body.area) updateData.area = req.body.area;
    if (req.body.client) updateData.client = req.body.client;
    if (req.body.projectOverview)
      updateData.projectOverview = req.body.projectOverview;
    if (req.body.duration) updateData.duration = req.body.duration;

    // Handle feature field - convert string to boolean if needed
    if (req.body.feature !== undefined) {
      updateData.feature =
        req.body.feature === true ||
        req.body.feature === "true" ||
        req.body.feature === "1";
    }

    // Handle hero_image - prefer file upload over URL
    if (filesObj.hero_image && filesObj.hero_image.length > 0) {
      const uploadResult = await uploadToCloudinary(
        filesObj.hero_image[0].buffer
      );
      const fullUrl = (uploadResult as any).secure_url;
      updateData.hero_image = extractCloudinaryPath(fullUrl);
    } else if (req.body.hero_image) {
      updateData.hero_image = req.body.hero_image;
    }

    // Parse JSON strings for complex fields
    if (req.body.keyFeatures) {
      if (typeof req.body.keyFeatures === "string") {
        try {
          const parsed = JSON.parse(req.body.keyFeatures);
          // Handle legacy format (array of strings)
          if (
            Array.isArray(parsed) &&
            parsed.length > 0 &&
            typeof parsed[0] === "string"
          ) {
            updateData.keyFeatures = [
              { title: "Features", bulletPoints: parsed },
            ];
          } else {
            updateData.keyFeatures = parsed;
          }
        } catch {
          updateData.keyFeatures = [
            { title: "Features", bulletPoints: [req.body.keyFeatures] },
          ];
        }
      } else if (Array.isArray(req.body.keyFeatures)) {
        // Check if it's legacy format (array of strings) or new format (array of objects)
        if (
          req.body.keyFeatures.length > 0 &&
          typeof req.body.keyFeatures[0] === "string"
        ) {
          // Legacy format: convert to new format
          updateData.keyFeatures = [
            { title: "Features", bulletPoints: req.body.keyFeatures },
          ];
        } else {
          // New format: array of objects with title and bulletPoints
          updateData.keyFeatures = req.body.keyFeatures;
        }
      }
    }

    // Handle images as pairs of before/after images
    // Method 1: Support pair-based uploads (imagePair_0_beforeImage, imagePair_0_afterImage, etc.)
    const pairPattern = /^imagePair_(\d+)_(beforeImage|afterImage)$/;
    const pairMap: {
      [key: number]: {
        beforeImage?: Express.Multer.File;
        afterImage?: Express.Multer.File;
      };
    } = {};

    Object.keys(filesObj).forEach((fieldname) => {
      const match = fieldname.match(pairPattern);
      if (match) {
        const pairIndex = parseInt(match[1]);
        const imageType = match[2] as "beforeImage" | "afterImage";
        if (!pairMap[pairIndex]) {
          pairMap[pairIndex] = {};
        }
        if (filesObj[fieldname] && filesObj[fieldname].length > 0) {
          pairMap[pairIndex][imageType] = filesObj[fieldname][0];
        }
      }
    });

    // If we have pair-based uploads, use them
    if (Object.keys(pairMap).length > 0) {
      updateData.images = await Promise.all(
        Object.keys(pairMap)
          .map((index) => parseInt(index))
          .sort((a, b) => a - b)
          .map(async (index) => {
            const pair = pairMap[index];
            const beforeUrl = pair.beforeImage
              ? ((await uploadToCloudinary(pair.beforeImage.buffer)) as any)
                  .secure_url
              : "";
            const afterUrl = pair.afterImage
              ? ((await uploadToCloudinary(pair.afterImage.buffer)) as any)
                  .secure_url
              : "";
            const imagePair: any = {
              afterImage: {
                url: afterUrl ? extractCloudinaryPath(afterUrl) : "",
              },
            };
            if (beforeUrl) {
              imagePair.beforeImage = {
                url: extractCloudinaryPath(beforeUrl),
              };
            }
            return imagePair;
          })
      );
      updateData.images = updateData.images.filter(
        (pair: {
          beforeImage?: { url: string };
          afterImage: { url: string };
        }) => pair.afterImage.url
      );
    }
    // Method 2: Fallback to array-based uploads (beforeImages[] and afterImages[] paired by index)
    else if (
      filesObj.beforeImages &&
      filesObj.beforeImages.length > 0 &&
      filesObj.afterImages &&
      filesObj.afterImages.length > 0
    ) {
      const maxLength = Math.max(
        filesObj.beforeImages.length,
        filesObj.afterImages.length
      );
      updateData.images = await Promise.all(
        Array.from({ length: maxLength }, async (_, index) => {
          const beforeUrl =
            index < filesObj.beforeImages.length
              ? (
                  (await uploadToCloudinary(
                    (filesObj.beforeImages[index] as Express.Multer.File).buffer
                  )) as any
                ).secure_url
              : "";
          const afterUrl =
            index < filesObj.afterImages.length
              ? (
                  (await uploadToCloudinary(
                    (filesObj.afterImages[index] as Express.Multer.File).buffer
                  )) as any
                ).secure_url
              : "";
          const imagePair: any = {
            afterImage: {
              url: afterUrl ? extractCloudinaryPath(afterUrl) : "",
            },
          };
          if (beforeUrl) {
            imagePair.beforeImage = {
              url: extractCloudinaryPath(beforeUrl),
            };
          }
          return imagePair;
        })
      );
      updateData.images = updateData.images.filter(
        (pair: {
          beforeImage?: { url: string };
          afterImage: { url: string };
        }) => pair.afterImage.url
      );
    }
    // Method 3: Handle JSON string or array of image pairs
    else if (req.body.images) {
      if (typeof req.body.images === "string") {
        try {
          updateData.images = JSON.parse(req.body.images);
        } catch {
          updateData.images = [];
        }
      } else if (Array.isArray(req.body.images)) {
        updateData.images = req.body.images;
      }
    }

    if (req.body.testimonial) {
      if (typeof req.body.testimonial === "string") {
        try {
          updateData.testimonial = JSON.parse(req.body.testimonial);
          // Handle legacy format where videoUrl is a string or array of strings
          if (
            updateData.testimonial.videoUrl &&
            !updateData.testimonial.videos
          ) {
            const videoUrls = Array.isArray(updateData.testimonial.videoUrl)
              ? updateData.testimonial.videoUrl
              : [updateData.testimonial.videoUrl];
            // Convert legacy format to new format
            updateData.testimonial.videos = videoUrls.map((url: string) => ({
              videoUrl: url,
              thumbnail_url: "", // Default empty thumbnail for legacy data
            }));
            delete updateData.testimonial.videoUrl;
          }
        } catch {
          updateData.testimonial = {};
        }
      } else if (typeof req.body.testimonial === "object") {
        updateData.testimonial = req.body.testimonial;
        // Handle legacy format where videoUrl is a string or array of strings
        if (updateData.testimonial.videoUrl && !updateData.testimonial.videos) {
          const videoUrls = Array.isArray(updateData.testimonial.videoUrl)
            ? updateData.testimonial.videoUrl
            : [updateData.testimonial.videoUrl];
          // Convert legacy format to new format
          updateData.testimonial.videos = videoUrls.map((url: string) => ({
            videoUrl: url,
            thumbnail_url: "", // Default empty thumbnail for legacy data
          }));
          delete updateData.testimonial.videoUrl;
        }
      }
    }

    const result = await portfolioService.updateProject(id, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Project updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    await portfolioService.deleteProject(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Project deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};

const getAllProjectsData = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await portfolioService.getAllProjectsData();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getFeaturedProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await portfolioService.getFeaturedProjects();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllProjectTypes = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await portfolioService.getAllProjectTypes();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const portfolioController = {
  getAllProjects,
  getAllProjectsData,
  getFeaturedProjects,
  getProjectsByType,
  getAllProjectTypes,
  getProjectByName,
  getProjectById,
  getProjectBasicInfo,
  getProjectBeforeImages,
  getProjectOverview,
  createProject,
  updateProject,
  deleteProject,
};
