import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import sendResponse from "../../utils/sendResponse";
import ApiError from "../../errors/ApiError";
import { CompanyOwnerService } from "./company-owner.service";

const create = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await CompanyOwnerService.create(req.body);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Owner honor created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await CompanyOwnerService.getAll();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Owner honors retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getBySlug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const result = await CompanyOwnerService.getBySlug(slug);
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, "Owner honor not found");
    }
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Owner honor retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const result = await CompanyOwnerService.update(slug, req.body);
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, "Owner honor not found");
    }
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Owner honor updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { slug } = req.params;
    const result = await CompanyOwnerService.remove(slug);
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, "Owner honor not found");
    }
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Owner honor deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const ownerHonoredController = {
  create,
  getAll,
  getBySlug,
  update,
  remove,
};
