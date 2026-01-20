import { BlogModel } from "./blog.model";
import {
  IBlog,
  ICreateBlogRequest,
  IUpdateBlogRequest,
  IGetAllBlogsFilter,
  IPaginationOptions,
  IPaginatedBlogsResponse,
  IDeleteResponse,
} from "./blog.interface";
import ApiError from "../../errors/ApiError";
import httpStatus from "http-status";
import fs from "fs";
import path from "path";

const formatBlog = (doc: any): IBlog => {
  return {
    id: doc._id ? doc._id.toString() : doc.id,
    slug: doc.slug,
    title: doc.title,
    introduction: {
      title: doc.introduction?.title,
      description: doc.introduction?.description,
    },
    descriptionSection: {
      title: doc.descriptionSection?.title,
      description: doc.descriptionSection?.description,
    },
    publicationDate: doc.publicationDate
      ? new Date(doc.publicationDate).toISOString()
      : new Date().toISOString(),
    category: doc.category,
    readingTime: doc.readingTime,
    authorName: doc.authorName,
    tableOfContents: Array.isArray(doc.tableOfContents) ? doc.tableOfContents : [],
    hero_image: doc.hero_image,
    isPublished: typeof doc.isPublished === "boolean" ? doc.isPublished : true,
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : undefined,
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : undefined,
  };
};

const create = async (payload: ICreateBlogRequest): Promise<IBlog> => {
  try {
    const blog = await BlogModel.create({
      slug: payload.slug,
      title: payload.title,
      introduction: payload.introduction,
      descriptionSection: payload.descriptionSection,
      publicationDate:
        payload.publicationDate instanceof Date
          ? payload.publicationDate
          : new Date(payload.publicationDate),
      category: payload.category,
      readingTime: payload.readingTime,
      authorName: payload.authorName,
      tableOfContents: payload.tableOfContents ?? [],
      hero_image: payload.hero_image,
      isPublished: payload.isPublished ?? true,
    });

    return formatBlog(blog);
  } catch (error: any) {
    // Handle duplicate slug error
    if (error?.code === 11000 && error.keyPattern && error.keyPattern.slug) {
      throw new ApiError(httpStatus.CONFLICT, "A blog with this slug already exists");
    }
    throw error;
  }
};

const getAll = async (
  filters: IGetAllBlogsFilter,
  options: IPaginationOptions
): Promise<IPaginatedBlogsResponse> => {
  const query: any = {};

  if (filters.category) {
    query.category = filters.category;
  }

  if (typeof filters.isPublished === "boolean") {
    query.isPublished = filters.isPublished;
  }

  if (filters.search) {
    const regex = new RegExp(filters.search, "i");
    query.$or = [
      { title: regex },
      { "introduction.title": regex },
      { "introduction.description": regex },
      { "descriptionSection.title": regex },
      { "descriptionSection.description": regex },
      { category: regex },
      { authorName: regex },
    ];
  }

  const page = options.page && options.page > 0 ? options.page : 1;
  const limit = options.limit && options.limit > 0 ? options.limit : 10;
  const skip = (page - 1) * limit;

  const [blogs, total] = await Promise.all([
    BlogModel.find(query).sort({ publicationDate: -1 }).skip(skip).limit(limit),
    BlogModel.countDocuments(query),
  ]);

  return {
    data: blogs.map(formatBlog),
    total,
    page,
    limit,
  };
};

const getBySlug = async (slug: string): Promise<IBlog> => {
  const blog = await BlogModel.findOne({ slug });
  if (!blog) {
    throw new ApiError(httpStatus.NOT_FOUND, "Blog not found");
  }
  return formatBlog(blog);
};

const update = async (slug: string, payload: IUpdateBlogRequest): Promise<IBlog> => {
  const blog = await BlogModel.findOne({ slug });
  if (!blog) {
    throw new ApiError(httpStatus.NOT_FOUND, "Blog not found");
  }

  // Delete old image file if a new one is being uploaded
  if (payload.hero_image !== undefined && blog.hero_image && blog.hero_image !== payload.hero_image) {
    await deleteImageFile(blog.hero_image);
  }

  if (payload.title !== undefined) {
    blog.title = payload.title;
  }

  if (payload.introduction) {
    blog.introduction = {
      title: payload.introduction.title ?? blog.introduction?.title ?? '',
      description: payload.introduction.description ?? blog.introduction?.description ?? '',
    };
  }

  if (payload.descriptionSection) {
    blog.descriptionSection = {
      title: payload.descriptionSection.title ?? blog.descriptionSection?.title ?? '',
      description: payload.descriptionSection.description ?? blog.descriptionSection?.description ?? '',
    };
  }

  if (payload.publicationDate !== undefined) {
    blog.publicationDate =
      payload.publicationDate instanceof Date
        ? payload.publicationDate
        : new Date(payload.publicationDate);
  }

  if (payload.category !== undefined) {
    blog.category = payload.category;
  }

  if (payload.readingTime !== undefined) {
    blog.readingTime = payload.readingTime;
  }

  if (payload.authorName !== undefined) {
    blog.authorName = payload.authorName;
  }

  if (payload.tableOfContents !== undefined) {
    blog.tableOfContents = payload.tableOfContents;
  }

  if (payload.hero_image !== undefined) {
    blog.hero_image = payload.hero_image;
  }

  if (payload.isPublished !== undefined) {
    blog.isPublished = payload.isPublished;
  }

  const updated = await blog.save();
  return formatBlog(updated);
};

const remove = async (slug: string): Promise<IDeleteResponse> => {
  const blog = await BlogModel.findOne({ slug });

  if (!blog) {
    throw new ApiError(httpStatus.NOT_FOUND, "Blog not found");
  }

  // Delete the image file if it exists
  if (blog.hero_image) {
    await deleteImageFile(blog.hero_image);
  }

  await BlogModel.findOneAndDelete({ slug });

  return {
    message: "Blog deleted successfully",
    deletedId: blog._id ? blog._id.toString() : slug,
  };
};

const deleteImageFile = async (imagePath: string): Promise<void> => {
  try {
    const filePath = path.join(process.cwd(), imagePath);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    // Log error but don't throw - file deletion failure shouldn't break the operation
    console.error("Error deleting image file:", error);
  }
};

export const blogService = {
  create,
  getAll,
  getBySlug,
  update,
  delete: remove,
  deleteImageFile,
};
