import { Request, Response, NextFunction } from "express";
import { partnerService } from "./partner.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

const createPartner = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Image file is required");
    }

    // Upload to Cloudinary
    const uploadResult = await uploadToCloudinary(req.file.buffer);
    const fullUrl = (uploadResult as any).secure_url;

    const partnerData = {
      title: req.body.title,
      image: extractCloudinaryPath(fullUrl),
    };

    const result = await partnerService.createPartner(partnerData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Partner created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getPartnerById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await partnerService.getPartnerById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Partner retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllPartners = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await partnerService.getAllPartners();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Partners retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updatePartner = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: { title?: string; image?: string } = {};

    if (req.body.title) {
      updateData.title = req.body.title;
    }

    if (req.file) {
      // Get existing partner to delete old image
      const existingPartner = await partnerService.getPartnerById(id);
      if (existingPartner.image) {
        await partnerService.deleteImageFile(existingPartner.image);
      }
      updateData.image = `/uploads/partners/${req.file.filename}`;
    }

    const result = await partnerService.updatePartner(id, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Partner updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deletePartner = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await partnerService.deletePartner(id);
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

export const partnerController = {
  createPartner,
  getPartnerById,
  getAllPartners,
  updatePartner,
  deletePartner,
};
