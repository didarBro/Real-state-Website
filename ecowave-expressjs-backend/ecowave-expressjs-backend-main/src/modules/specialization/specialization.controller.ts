import { Request, Response, NextFunction } from "express";
import { specializationService } from "./specialization.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";
import { ISpecializationImage } from "./specialization.interface";

const createSpecialization = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Handle multiple image files
    const files = req.files as Express.Multer.File[];
    const imagesData: Omit<
      ISpecializationImage,
      "id" | "specializationId" | "createdAt" | "updatedAt"
    >[] = [];

    // Parse images data from form fields
    const imagesJson = req.body.images;
    let imagesArray = [];

    if (typeof imagesJson === "string") {
      imagesArray = JSON.parse(imagesJson);
    } else if (Array.isArray(imagesJson)) {
      imagesArray = imagesJson;
    }

    // Map files to images - files should correspond to images metadata
    if (files && files.length > 0) {
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const imageInfo = imagesArray[index] || {};
        const uploadResult = await uploadToCloudinary(file.buffer);
        const fullUrl = (uploadResult as any).secure_url;
        imagesData.push({
          url: extractCloudinaryPath(fullUrl),
          title: imageInfo.title || file.originalname,
          description: imageInfo.description || "",
          order:
            imageInfo.order !== undefined ? parseInt(imageInfo.order) : index,
        });
      }
    }

    const specializationData = {
      name: req.body.name,
      description: req.body.description,
      order: parseInt(req.body.order),
      images: imagesData,
    };

    const result = await specializationService.createSpecialization(
      specializationData
    );
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Specialization created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getSpecializationById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await specializationService.getSpecializationById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Specialization retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllSpecializations = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await specializationService.getAllSpecializations();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Specializations retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateSpecialization = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: Partial<{
      name: string;
      description: string;
      images: (Omit<
        ISpecializationImage,
        "specializationId" | "createdAt" | "updatedAt"
      > & { id?: string })[];
      order: number;
    }> = {};

    if (req.body.name) {
      updateData.name = req.body.name;
    }
    if (req.body.description) {
      updateData.description = req.body.description;
    }
    if (req.body.order) {
      updateData.order = parseInt(req.body.order);
    }

    // Handle images if provided
    const files = req.files as Express.Multer.File[];
    const imagesJson = req.body.images;

    if (imagesJson || (files && files.length > 0)) {
      let imagesArray = [];

      if (typeof imagesJson === "string") {
        imagesArray = JSON.parse(imagesJson);
      } else if (Array.isArray(imagesJson)) {
        imagesArray = imagesJson;
      }

      // Map files to images - files should only correspond to new image items (without id)
      let fileIndex = 0;
      const imagesData: (Omit<
        ISpecializationImage,
        "specializationId" | "createdAt" | "updatedAt"
      > & { id?: string })[] = [];
      for (let index = 0; index < imagesArray.length; index++) {
        const imageInfo = imagesArray[index];
        if (!imageInfo.id && files && files[fileIndex]) {
          // New image item - use uploaded file
          const uploadResult = await uploadToCloudinary(
            files[fileIndex].buffer
          );
          const fullUrl = (uploadResult as any).secure_url;
          const newImage: Omit<
            ISpecializationImage,
            "specializationId" | "createdAt" | "updatedAt"
          > = {
            url: extractCloudinaryPath(fullUrl),
            title: imageInfo.title || files[fileIndex].originalname,
            description: imageInfo.description || "",
            order:
              imageInfo.order !== undefined ? parseInt(imageInfo.order) : index,
          };
          imagesData.push(newImage);
          fileIndex++;
        } else if (imageInfo.id) {
          // Existing image item - preserve existing data
          const existingImage: Omit<
            ISpecializationImage,
            "specializationId" | "createdAt" | "updatedAt"
          > & { id: string } = {
            id: imageInfo.id,
            url: imageInfo.url || "",
            title: imageInfo.title || "",
            description: imageInfo.description || "",
            order:
              imageInfo.order !== undefined ? parseInt(imageInfo.order) : index,
          };
          imagesData.push(existingImage);
        }
      }

      updateData.images = imagesData;
    }

    const result = await specializationService.updateSpecialization(
      id,
      updateData
    );
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Specialization updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteSpecialization = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await specializationService.deleteSpecialization(id);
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

export const specializationController = {
  createSpecialization,
  getSpecializationById,
  getAllSpecializations,
  updateSpecialization,
  deleteSpecialization,
};
