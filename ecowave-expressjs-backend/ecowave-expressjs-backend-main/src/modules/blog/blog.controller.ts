import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import sendResponse from "../../utils/sendResponse";
import ApiError from "../../errors/ApiError";
import { blogService } from "./blog.service";
import {
  ICreateBlogRequest,
  IUpdateBlogRequest,
  IGetAllBlogsFilter,
  IPaginationOptions,
} from "./blog.interface";
import slugify from "slugify";
import {
  uploadToCloudinary,
  extractCloudinaryPath,
} from "../../middleware/upload";

const create = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    // Handle file upload - single file for hero_image
    let hero_image = req.body.hero_image;
    if (req.file) {
      const uploadResult: any = await uploadToCloudinary(
        req.file.buffer,
        "ecoweb/blog"
      );
      const fullUrl = uploadResult.secure_url || uploadResult.url;
      hero_image = extractCloudinaryPath(fullUrl);
    }

    // Parse JSON fields if they are strings (from form-data)
    let introduction = req.body.introduction;
    let descriptionSection = req.body.descriptionSection;
    let tableOfContents = req.body.tableOfContents;

    if (typeof introduction === "string") {
      try {
        introduction = JSON.parse(introduction);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    if (typeof descriptionSection === "string") {
      try {
        descriptionSection = JSON.parse(descriptionSection);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    if (typeof tableOfContents === "string") {
      try {
        tableOfContents = JSON.parse(tableOfContents);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    // Auto-generate slug from title if not provided
    let slug = req.body.slug;
    if (!slug && req.body.title) {
      slug = slugify(req.body.title, {
        lower: true,
        strict: true,
        trim: true,
      });
      console.log(
        `[Blog] Auto-generated slug from title "${req.body.title}": ${slug}`
      );
    }

    // Handle isPublished - convert string to boolean if needed
    let isPublished: boolean | undefined = undefined;
    if (req.body.isPublished !== undefined) {
      if (typeof req.body.isPublished === "string") {
        isPublished =
          req.body.isPublished === "true" ||
          req.body.isPublished === "1" ||
          req.body.isPublished === "True";
      } else if (typeof req.body.isPublished === "boolean") {
        isPublished = req.body.isPublished;
      }
    }

    const payload: ICreateBlogRequest = {
      slug: slug!,
      title: req.body.title,
      introduction: introduction,
      descriptionSection: descriptionSection,
      publicationDate: req.body.publicationDate,
      category: req.body.category,
      readingTime: req.body.readingTime,
      authorName: req.body.authorName,
      tableOfContents: tableOfContents,
      hero_image: hero_image,
      isPublished: isPublished,
    };

    const result = await blogService.create(payload);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "Blog created successfully",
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
    const filters: IGetAllBlogsFilter = {
      category: req.query.category as string | undefined,
      isPublished:
        typeof req.query.isPublished === "string"
          ? req.query.isPublished === "true"
          : (req.query.isPublished as unknown as boolean | undefined),
      search: req.query.search as string | undefined,
    };

    const options: IPaginationOptions = {
      page: req.query.page ? parseInt(req.query.page as string, 10) : undefined,
      limit: req.query.limit
        ? parseInt(req.query.limit as string, 10)
        : undefined,
    };

    const result = await blogService.getAll(filters, options);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Blogs retrieved successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getBySlug = async (
  req: Request,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const { slug } = req.params;

    if (!slug) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Slug is required");
    }

    const result = await blogService.getBySlug(slug);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Blog retrieved successfully",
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
    const { slug } = req.params;

    if (!slug) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Slug is required");
    }

    // Handle file upload - single file for hero_image
    let hero_image = req.body.hero_image;
    if (req.file) {
      const uploadResult: any = await uploadToCloudinary(
        req.file.buffer,
        "ecoweb/blog"
      );
      const fullUrl = uploadResult.secure_url || uploadResult.url;
      hero_image = extractCloudinaryPath(fullUrl);
    }

    // Parse JSON fields if they are strings (from form-data)
    let introduction = req.body.introduction;
    let descriptionSection = req.body.descriptionSection;
    let tableOfContents = req.body.tableOfContents;

    if (typeof introduction === "string") {
      try {
        introduction = JSON.parse(introduction);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    if (typeof descriptionSection === "string") {
      try {
        descriptionSection = JSON.parse(descriptionSection);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    if (typeof tableOfContents === "string") {
      try {
        tableOfContents = JSON.parse(tableOfContents);
      } catch (e) {
        // If parsing fails, keep as is
      }
    }

    // Handle isPublished - convert string to boolean if needed
    let isPublished: boolean | undefined = undefined;
    if (req.body.isPublished !== undefined) {
      if (typeof req.body.isPublished === "string") {
        isPublished =
          req.body.isPublished === "true" ||
          req.body.isPublished === "1" ||
          req.body.isPublished === "True";
      } else if (typeof req.body.isPublished === "boolean") {
        isPublished = req.body.isPublished;
      }
    }

    const payload: IUpdateBlogRequest = {
      title: req.body.title,
      introduction: introduction,
      descriptionSection: descriptionSection,
      publicationDate: req.body.publicationDate,
      category: req.body.category,
      readingTime: req.body.readingTime,
      authorName: req.body.authorName,
      tableOfContents: tableOfContents,
      hero_image: hero_image,
      isPublished: isPublished,
    };

    const result = await blogService.update(slug, payload);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Blog updated successfully",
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
    const { slug } = req.params;

    if (!slug) {
      throw new ApiError(httpStatus.BAD_REQUEST, "Slug is required");
    }

    const result = await blogService.delete(slug);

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

export const blogController = {
  create,
  getAll,
  getBySlug,
  update,
  delete: remove,
};
