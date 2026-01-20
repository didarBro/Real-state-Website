import { Request, Response, NextFunction } from "express";
import { aboutUsService } from "./about-us.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";
import { IAboutUsImage } from "./about-us.interface";

const createAboutUs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Handle multiple image files
    const files = req.files as Express.Multer.File[];
    const imagesData: Omit<
      IAboutUsImage,
      "id" | "aboutUsId" | "createdAt" | "updatedAt"
    >[] = [];

    if (files && files.length > 0) {
      // Parse images data from form fields
      const imagesJson = req.body.images;
      let imagesArray = [];

      if (typeof imagesJson === "string") {
        imagesArray = JSON.parse(imagesJson);
      } else if (Array.isArray(imagesJson)) {
        imagesArray = imagesJson;
      }

      // Upload each file to Cloudinary and map to image data
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const imageInfo = imagesArray[index] || {};

        // Upload to Cloudinary
        const uploadResult = await uploadToCloudinary(file.buffer);
        const fullUrl = (uploadResult as any).secure_url;

        imagesData.push({
          url: extractCloudinaryPath(fullUrl),
          title: imageInfo.title || file.originalname,
          alt: imageInfo.alt || file.originalname,
          order:
            imageInfo.order !== undefined ? parseInt(imageInfo.order) : index,
        });
      }
    }

    const aboutUsData = {
      heading: req.body.heading,
      description: req.body.description,
      images: imagesData,
      features:
        typeof req.body.features === "string"
          ? JSON.parse(req.body.features)
          : req.body.features || [],
    };

    const result = await aboutUsService.createAboutUs(aboutUsData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "About us created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAboutUs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await aboutUsService.getAboutUs();
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, "About us not found");
    }
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "About us retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateAboutUs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: any = {};

    if (req.body.heading) {
      updateData.heading = req.body.heading;
    }
    if (req.body.description) {
      updateData.description = req.body.description;
    }

    // Handle features if provided
    if (req.body.features) {
      updateData.features =
        typeof req.body.features === "string"
          ? JSON.parse(req.body.features)
          : req.body.features;
    }

    // Handle images if files are uploaded
    const files = req.files as Express.Multer.File[];
    if (files && files.length > 0) {
      // Parse images data from form fields
      const imagesJson = req.body.images;
      let imagesArray = [];

      if (typeof imagesJson === "string") {
        imagesArray = JSON.parse(imagesJson);
      } else if (Array.isArray(imagesJson)) {
        imagesArray = imagesJson;
      }

      // Upload files to Cloudinary and map to image data
      const imagesData = [];
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const imageInfo = imagesArray[index] || {};
        const uploadResult = await uploadToCloudinary(file.buffer);
        const fullUrl = (uploadResult as any).secure_url;
        imagesData.push({
          url: extractCloudinaryPath(fullUrl),
          title: imageInfo.title || file.originalname,
          alt: imageInfo.alt || file.originalname,
          order:
            imageInfo.order !== undefined ? parseInt(imageInfo.order) : index,
        });
      }

      updateData.images = imagesData;
    } else if (req.body.images) {
      // If images are provided as JSON (for updating existing images without new files)
      updateData.images =
        typeof req.body.images === "string"
          ? JSON.parse(req.body.images)
          : req.body.images;
    }

    const result = await aboutUsService.updateAboutUs(id, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "About us updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteAboutUs = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await aboutUsService.deleteAboutUs(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAboutUsImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { imageId } = req.params;
    const result = await aboutUsService.getAboutUsImage(imageId);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "About us image retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const createAboutUsImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Image file is required");
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);
    const imageData = {
      aboutUsId: req.body.aboutUsId,
      url: (uploadResult as any).secure_url,
      title: req.body.title,
      alt: req.body.alt,
      order: parseInt(req.body.order),
    };

    const result = await aboutUsService.createAboutUsImage(imageData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "About us image created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateAboutUsImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { imageId } = req.params;
    const updateData: {
      url?: string;
      title?: string;
      alt?: string;
      order?: number;
    } = {};

    if (req.body.title) {
      updateData.title = req.body.title;
    }
    if (req.body.alt) {
      updateData.alt = req.body.alt;
    }
    if (req.body.order) {
      updateData.order = parseInt(req.body.order);
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      updateData.url = (uploadResult as any).secure_url;
    }

    const result = await aboutUsService.updateAboutUsImage(imageId, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "About us image updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteAboutUsImage = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { imageId } = req.params;
    const result = await aboutUsService.deleteAboutUsImage(imageId);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: result.message,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const aboutUsController = {
  createAboutUs,
  getAboutUs,
  updateAboutUs,
  deleteAboutUs,
  getAboutUsImage,
  createAboutUsImage,
  updateAboutUsImage,
  deleteAboutUsImage,
};
