import { Request, Response, NextFunction } from "express";
import { projectService } from "./project.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";
import { IProjectItem } from "./project.interface";

const createProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    // Handle multiple image files
    const files = req.files as Express.Multer.File[];
    const projectsData: Omit<
      IProjectItem,
      "id" | "projectId" | "createdAt" | "updatedAt"
    >[] = [];

    if (files && files.length > 0) {
      // Parse projects data from form fields
      const projectsJson = req.body.projects;
      let projectsArray = [];

      if (typeof projectsJson === "string") {
        projectsArray = JSON.parse(projectsJson);
      } else if (Array.isArray(projectsJson)) {
        projectsArray = projectsJson;
      }

      // Map files to project item data
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const projectInfo = projectsArray[index] || {};
        const uploadResult = await uploadToCloudinary(file.buffer);
        const fullUrl = (uploadResult as any).secure_url;
        projectsData.push({
          imageUrl: extractCloudinaryPath(fullUrl),
          title: projectInfo.title || "",
          description: projectInfo.description || "",
          order:
            projectInfo.order !== undefined
              ? parseInt(projectInfo.order)
              : index,
        });
      }
    }

    const projectData = {
      heading: req.body.heading,
      description: req.body.description,
      projects: projectsData,
    };

    const result = await projectService.createProject(projectData);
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

const getProject = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await projectService.getProject();
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, "Project not found");
    }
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

const updateProject = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: {
      heading?: string;
      description?: string;
      projects?: Array<{
        imageUrl: string;
        title: string;
        description: string;
        order: number;
      }>;
    } = {};

    if (req.body.heading) {
      updateData.heading = req.body.heading;
    }
    if (req.body.description) {
      updateData.description = req.body.description;
    }

    // Handle images if files are uploaded
    const files = req.files as Express.Multer.File[];
    if (files && files.length > 0) {
      // Parse projects data from form fields
      const projectsJson = req.body.projects;
      let projectsArray = [];

      if (typeof projectsJson === "string") {
        projectsArray = JSON.parse(projectsJson);
      } else if (Array.isArray(projectsJson)) {
        projectsArray = projectsJson;
      }

      // Map files to project item data
      const projectsData = [];
      for (let index = 0; index < files.length; index++) {
        const file = files[index];
        const projectInfo = projectsArray[index] || {};
        const uploadResult = await uploadToCloudinary(file.buffer);
        const fullUrl = (uploadResult as any).secure_url;
        projectsData.push({
          imageUrl: extractCloudinaryPath(fullUrl),
          title: projectInfo.title || "",
          description: projectInfo.description || "",
          order:
            projectInfo.order !== undefined
              ? parseInt(projectInfo.order)
              : index,
        });
      }

      updateData.projects = projectsData;
    } else if (req.body.projects) {
      // If projects are provided as JSON (for updating existing projects without new files)
      updateData.projects =
        typeof req.body.projects === "string"
          ? JSON.parse(req.body.projects)
          : req.body.projects;
    }

    const result = await projectService.updateProject(id, updateData);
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
    const result = await projectService.deleteProject(id);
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

const getProjectItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { itemId } = req.params;
    const result = await projectService.getProjectItem(itemId);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Project item retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const createProjectItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    if (!req.file) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Image file is required");
    }

    const imagePath = `/uploads/project/${req.file.filename}`;
    const itemData = {
      projectId: req.body.projectId,
      imageUrl: imagePath,
      title: req.body.title,
      description: req.body.description,
      order: parseInt(req.body.order),
    };

    const result = await projectService.createProjectItem(itemData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Project item created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateProjectItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { itemId } = req.params;
    const updateData: {
      imageUrl?: string;
      title?: string;
      description?: string;
      order?: number;
    } = {};

    if (req.body.title) {
      updateData.title = req.body.title;
    }
    if (req.body.description) {
      updateData.description = req.body.description;
    }
    if (req.body.order) {
      updateData.order = parseInt(req.body.order);
    }

    if (req.file) {
      // Get existing project item to delete old image
      const existingItem = await projectService.getProjectItem(itemId);
      if (existingItem.imageUrl) {
        await projectService.deleteImageFile(existingItem.imageUrl);
      }
      updateData.imageUrl = `/uploads/project/${req.file.filename}`;
    }

    const result = await projectService.updateProjectItem(itemId, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Project item updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteProjectItem = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { itemId } = req.params;
    const result = await projectService.deleteProjectItem(itemId);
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

export const projectController = {
  createProject,
  getProject,
  updateProject,
  deleteProject,
  getProjectItem,
  createProjectItem,
  updateProjectItem,
  deleteProjectItem,
};
