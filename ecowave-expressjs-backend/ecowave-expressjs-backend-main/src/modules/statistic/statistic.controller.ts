import { Request, Response, NextFunction } from "express";
import { statisticService } from "./statistic.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

// Project Controllers
const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Image file is required");
    }

    const uploadResult = await uploadToCloudinary(req.file.buffer);
    const fullUrl = (uploadResult as any).secure_url;
    const projectData = {
      title: req.body.title,
      projectNumbers: req.body.projectNumbers,
      image: extractCloudinaryPath(fullUrl),
    };

    const result = await statisticService.createProject(projectData);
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

const getProjectById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await statisticService.getProjectById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Project retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllProjects = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await statisticService.getAllProjects();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Projects retrieved successfully",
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
    const updateData: {
      title?: string;
      projectNumbers?: string;
      image?: string;
    } = {};

    if (req.body.title) {
      updateData.title = req.body.title;
    }
    if (req.body.projectNumbers !== undefined) {
      updateData.projectNumbers = req.body.projectNumbers;
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      const fullUrl = (uploadResult as any).secure_url;
      updateData.image = extractCloudinaryPath(fullUrl);
    }

    const result = await statisticService.updateProject(id, updateData);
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
    const result = await statisticService.deleteProject(id);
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

export const statisticController = {
  // Project
  createProject,
  getProjectById,
  getAllProjects,
  updateProject,
  deleteProject,
};
