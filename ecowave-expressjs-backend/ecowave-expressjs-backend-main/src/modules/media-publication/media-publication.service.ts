import { MediaPublicationModel } from "./media-publication.model";
import {
  IMediaPublication,
  ICreateMediaPublicationRequest,
  IUpdateMediaPublicationRequest,
  IGetAllMediaPublicationsFilter,
  IPaginationOptions,
  IPaginatedMediaPublicationsResponse,
  IDeleteResponse,
} from "./media-publication.interface";
import ApiError from "../../errors/ApiError";
import httpStatus from "http-status";
import fs from "fs";
import path from "path";

const formatMediaPublication = (doc: any): IMediaPublication => {
  return {
    id: doc._id ? doc._id.toString() : doc.id,
    org: doc.org,
    title: doc.title,
    date: doc.date,
    link: doc.link,
    img: doc.img,
    createdAt: doc.createdAt ? doc.createdAt.toISOString() : undefined,
    updatedAt: doc.updatedAt ? doc.updatedAt.toISOString() : undefined,
  };
};

const create = async (payload: ICreateMediaPublicationRequest): Promise<IMediaPublication> => {
  try {
    const mediaPublication = await MediaPublicationModel.create({
      org: payload.org,
      title: payload.title,
      date: payload.date,
      link: payload.link,
      img: payload.img,
    });

    return formatMediaPublication(mediaPublication);
  } catch (error: any) {
    throw error;
  }
};

const getAll = async (
  filters: IGetAllMediaPublicationsFilter,
  options: IPaginationOptions
): Promise<IPaginatedMediaPublicationsResponse> => {
  const query: any = {};

  if (filters.org) {
    query.org = filters.org;
  }

  if (filters.search) {
    const regex = new RegExp(filters.search, "i");
    query.$or = [
      { org: regex },
      { title: regex },
      { date: regex },
    ];
  }

  const page = options.page && options.page > 0 ? options.page : 1;
  const limit = options.limit && options.limit > 0 ? options.limit : 10;
  const skip = (page - 1) * limit;

  const [mediaPublications, total] = await Promise.all([
    MediaPublicationModel.find(query).sort({ createdAt: -1 }).skip(skip).limit(limit),
    MediaPublicationModel.countDocuments(query),
  ]);

  return {
    data: mediaPublications.map(formatMediaPublication),
    total,
    page,
    limit,
  };
};

const getById = async (id: string): Promise<IMediaPublication> => {
  const mediaPublication = await MediaPublicationModel.findById(id);
  if (!mediaPublication) {
    throw new ApiError(httpStatus.NOT_FOUND, "Media publication not found");
  }
  return formatMediaPublication(mediaPublication);
};

const update = async (id: string, payload: IUpdateMediaPublicationRequest): Promise<IMediaPublication> => {
  const mediaPublication = await MediaPublicationModel.findById(id);
  if (!mediaPublication) {
    throw new ApiError(httpStatus.NOT_FOUND, "Media publication not found");
  }

  // Delete old image file if a new one is being uploaded
  if (payload.img !== undefined && mediaPublication.img && mediaPublication.img !== payload.img) {
    await deleteImageFile(mediaPublication.img);
  }

  if (payload.org !== undefined) {
    mediaPublication.org = payload.org;
  }

  if (payload.title !== undefined) {
    mediaPublication.title = payload.title;
  }

  if (payload.date !== undefined) {
    mediaPublication.date = payload.date;
  }

  if (payload.link !== undefined) {
    mediaPublication.link = payload.link;
  }

  if (payload.img !== undefined) {
    mediaPublication.img = payload.img;
  }

  const updated = await mediaPublication.save();
  return formatMediaPublication(updated);
};

const remove = async (id: string): Promise<IDeleteResponse> => {
  const mediaPublication = await MediaPublicationModel.findById(id);

  if (!mediaPublication) {
    throw new ApiError(httpStatus.NOT_FOUND, "Media publication not found");
  }

  // Delete the image file if it exists
  if (mediaPublication.img) {
    await deleteImageFile(mediaPublication.img);
  }

  await MediaPublicationModel.findByIdAndDelete(id);

  return {
    message: "Media publication deleted successfully",
    deletedId: mediaPublication._id ? mediaPublication._id.toString() : id,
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

export const mediaPublicationService = {
  create,
  getAll,
  getById,
  update,
  delete: remove,
  deleteImageFile,
};



