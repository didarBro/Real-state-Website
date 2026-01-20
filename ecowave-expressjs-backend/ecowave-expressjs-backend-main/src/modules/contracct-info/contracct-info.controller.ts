import { Request, Response, NextFunction } from 'express';
import { contracctInfoService } from './contracct-info.service';
import sendResponse from '../../utils/sendResponse';
import httpStatus from 'http-status';
import ApiError from '../../errors/ApiError';

// ==================== Contact Info Header Controllers ====================

const createContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.createContactInfo(req.body);
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Contact info created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.getContactInfo();
    if (!result) {
      throw new ApiError(httpStatus.NOT_FOUND, 'Contact info not found');
    }
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Contact info retrieved successfully',
      data: {
        contactInfo: result,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.updateContactInfo(req.body);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Contact info updated successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteContactInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.deleteContactInfo();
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

// ==================== Contact Form Submission Controllers ====================

const createContactFormSubmission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.createContactFormSubmission(
      req.body
    );
    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: 'Contact form submission created successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getContactFormSubmissionById = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await contracctInfoService.getContactFormSubmissionById(id);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Contact form submission retrieved successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getAllContactFormSubmissions = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const result = await contracctInfoService.getAllContactFormSubmissions();
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Contact form submissions retrieved successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateContactFormSubmission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await contracctInfoService.updateContactFormSubmission(
      id,
      req.body
    );
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: 'Contact form submission updated successfully',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteContactFormSubmission = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { id } = req.params;
    const result = await contracctInfoService.deleteContactFormSubmission(id);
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

export const contracctInfoController = {
  // Contact Info Header controllers
  createContactInfo,
  getContactInfo,
  updateContactInfo,
  deleteContactInfo,
  // Contact Form Submission controllers
  createContactFormSubmission,
  getContactFormSubmissionById,
  getAllContactFormSubmissions,
  updateContactFormSubmission,
  deleteContactFormSubmission,
};
