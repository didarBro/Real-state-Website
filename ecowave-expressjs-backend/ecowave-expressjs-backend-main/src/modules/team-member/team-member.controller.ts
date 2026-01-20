import { Request, Response, NextFunction } from "express";
import { teamMemberService } from "./team-member.service";
import sendResponse from "../../utils/sendResponse";
import httpStatus from "http-status";
import ApiError from "../../errors/ApiError";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

const createTeamMember = async (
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
    const teamMemberData = {
      employeeName: req.body.employeeName,
      designation: req.body.designation,
      image: extractCloudinaryPath(fullUrl),
      shortDescription: req.body.shortDescription,
      facebook: req.body.facebook,
      linkedin: req.body.linkedin,
    };

    const result = await teamMemberService.createTeamMember(teamMemberData);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Team member created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getTeamMemberById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await teamMemberService.getTeamMemberById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Team member retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllTeamMembers = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await teamMemberService.getAllTeamMembers();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Team members retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const updateData: {
      employeeName?: string;
      designation?: string;
      image?: string;
      shortDescription?: string;
      facebook?: string;
      linkedin?: string;
    } = {};

    if (req.body.employeeName) {
      updateData.employeeName = req.body.employeeName;
    }
    if (req.body.designation) {
      updateData.designation = req.body.designation;
    }
    if (req.body.shortDescription) {
      updateData.shortDescription = req.body.shortDescription;
    }
    if (req.body.facebook !== undefined) {
      updateData.facebook = req.body.facebook;
    }
    if (req.body.linkedin !== undefined) {
      updateData.linkedin = req.body.linkedin;
    }

    if (req.file) {
      const uploadResult = await uploadToCloudinary(req.file.buffer);
      const fullUrl = (uploadResult as any).secure_url;
      updateData.image = extractCloudinaryPath(fullUrl);
    }

    const result = await teamMemberService.updateTeamMember(id, updateData);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Team member updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteTeamMember = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await teamMemberService.deleteTeamMember(id);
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

export const teamMemberController = {
  createTeamMember,
  getTeamMemberById,
  getAllTeamMembers,
  updateTeamMember,
  deleteTeamMember,
};
