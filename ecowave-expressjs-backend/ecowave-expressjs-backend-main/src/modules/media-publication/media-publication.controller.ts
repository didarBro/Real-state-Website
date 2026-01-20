import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import sendResponse from "../../utils/sendResponse";
import ApiError from "../../errors/ApiError";
import { mediaPublicationService } from "./media-publication.service";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";
import {
  ICreateMediaPublicationRequest,
  IUpdateMediaPublicationRequest,
  IGetAllMediaPublicationsFilter,
  IPaginationOptions,
} from "./media-publication.interface";

const create = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Handle file upload - single file for img (upload to Cloudinary)
    let img = req.body.img;
    if (req.file) {
      const uploadResult: any = await uploadToCloudinary(
        req.file.buffer,
        "ecoweb/media-publication"
      );
      const fullUrl = uploadResult.secure_url || uploadResult.url;
      img = extractCloudinaryPath(fullUrl);
    }

    const payload: ICreateMediaPublicationRequest = {
      org: req.body.org,
      title: req.body.title,
      date: req.body.date,
      link: req.body.link,
      img: img,
    };

    const result = await mediaPublicationService.create(payload);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Media publication created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAll = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const filters: IGetAllMediaPublicationsFilter = {
      org: req.query.org as string | undefined,
      search: req.query.search as string | undefined,
    };

    const options: IPaginationOptions = {
      page: req.query.page ? parseInt(req.query.page as string, 10) : undefined,
      limit: req.query.limit
        ? parseInt(req.query.limit as string, 10)
        : undefined,
    };

    const result = await mediaPublicationService.getAll(filters, options);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Media publications retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getById = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new ApiError(httpStatus.BAD_REQUEST, "ID is required");
    }

    const result = await mediaPublicationService.getById(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Media publication retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const update = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new ApiError(httpStatus.BAD_REQUEST, "ID is required");
    }

    // Handle file upload - single file for img (upload to Cloudinary)
    let img = req.body.img;
    if (req.file) {
      const uploadResult: any = await uploadToCloudinary(
        req.file.buffer,
        "ecoweb/media-publication"
      );
      const fullUrl = uploadResult.secure_url || uploadResult.url;
      img = extractCloudinaryPath(fullUrl);
    }

    const payload: IUpdateMediaPublicationRequest = {
      org: req.body.org,
      title: req.body.title,
      date: req.body.date,
      link: req.body.link,
      img: img,
    };

    const result = await mediaPublicationService.update(id, payload);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Media publication updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const remove = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { id } = req.params;

    if (!id) {
      throw new ApiError(httpStatus.BAD_REQUEST, "ID is required");
    }

    const result = await mediaPublicationService.delete(id);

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

export const mediaPublicationController = {
  create,
  getAll,
  getById,
  update,
  delete: remove,
};
