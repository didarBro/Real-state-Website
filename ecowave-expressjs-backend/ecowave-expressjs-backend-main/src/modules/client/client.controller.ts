import { Request, Response, NextFunction } from "express";
import { clientService } from "./client.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

const createClient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        "Author image file is required"
      );
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);
    const fullUrl = (uploadResult as any).secure_url;
    const clientData = {
      title: req.body.title,
      description: req.body.description,
      rating: req.body.rating,
      authorName: req.body.authorName,
      authorRole: req.body.authorRole,
      authorImage: extractCloudinaryPath(fullUrl),
    };

    const result = await clientService.createClient(clientData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Client created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getClientById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await clientService.getClientById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Client retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllClients = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await clientService.getAllClients();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Clients retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateClient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: {
      title?: string;
      description?: string;
      rating?: number;
      authorName?: string;
      authorRole?: string;
      authorImage?: string;
    } = {};

    if (req.body.title) {
      updateData.title = req.body.title;
    }
    if (req.body.description) {
      updateData.description = req.body.description;
    }
    if (req.body.rating !== undefined) {
      updateData.rating = req.body.rating;
    }
    if (req.body.authorName) {
      updateData.authorName = req.body.authorName;
    }
    if (req.body.authorRole) {
      updateData.authorRole = req.body.authorRole;
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      const fullUrl = (uploadResult as any).secure_url;
      updateData.authorImage = extractCloudinaryPath(fullUrl);
    }

    const result = await clientService.updateClient(id, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Client updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteClient = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await clientService.deleteClient(id);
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

export const clientController = {
  createClient,
  getClientById,
  getAllClients,
  updateClient,
  deleteClient,
};
