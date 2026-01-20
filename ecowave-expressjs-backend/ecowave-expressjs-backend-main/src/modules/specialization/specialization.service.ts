import mongoose from 'mongoose';
import { Specialization, SpecializationImage } from './specialization.model';
import {
  ISpecialization,
  ICreateSpecializationRequest,
  IUpdateSpecializationRequest,
  IDeleteResponse,
} from './specialization.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

const createSpecialization = async (
  specializationData: ICreateSpecializationRequest
): Promise<ISpecialization> => {
  // Create specialization first
  const specialization = new Specialization({
    name: specializationData.name,
    description: specializationData.description,
    order: specializationData.order,
    images: [],
  });

  const savedSpecialization = await specialization.save();

  // Create specialization images with correct specializationId
  const images = await Promise.all(
    specializationData.images.map(async (image) => {
      const specializationImage = new SpecializationImage({
        url: image.url,
        title: image.title,
        description: image.description,
        order: image.order,
        specializationId: savedSpecialization._id,
      });
      return await specializationImage.save();
    })
  );

  // Update specialization with image references
  savedSpecialization.images = images.map((image) => image._id);
  await savedSpecialization.save();

  // Populate and return
  const populatedSpecialization = await Specialization.findById(savedSpecialization._id).populate('images');
  if (!populatedSpecialization) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to create specialization');
  }

  return formatSpecializationResponse(populatedSpecialization);
};

const getSpecializationById = async (specializationId: string): Promise<ISpecialization> => {
  const specialization = await Specialization.findById(specializationId).populate('images');
  if (!specialization) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Specialization not found');
  }
  return formatSpecializationResponse(specialization);
};

const getAllSpecializations = async (): Promise<ISpecialization[]> => {
  const specializations = await Specialization.find().populate('images').sort({ order: 1, createdAt: -1 });
  return specializations.map((specialization) => formatSpecializationResponse(specialization));
};

const updateSpecialization = async (
  specializationId: string,
  updateData: IUpdateSpecializationRequest
): Promise<ISpecialization> => {
  const specialization = await Specialization.findById(specializationId);
  if (!specialization) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Specialization not found');
  }

  if (updateData.name !== undefined) {
    specialization.name = updateData.name;
  }
  if (updateData.description !== undefined) {
    specialization.description = updateData.description;
  }
  if (updateData.order !== undefined) {
    specialization.order = updateData.order;
  }

  if (updateData.images !== undefined) {
    // Get existing images
    const existingImages = await SpecializationImage.find({ specializationId: specialization._id.toString() } as any);
    const existingImageMap = new Map(
      existingImages.map((image) => [image._id.toString(), image])
    );

    // Find images that will be deleted (not in the update)
    const updatedImageIds = updateData.images
      .filter((image) => image.id)
      .map((image) => image.id!);
    
    const imagesToDelete = existingImages.filter(
      (image) => !updatedImageIds.includes(image._id.toString())
    );

    // Delete image files for images that will be removed
    for (const image of imagesToDelete) {
      if (image.url) {
        await deleteImageFile(image.url);
      }
    }

    // Delete existing images that are not in the update
    if (imagesToDelete.length > 0) {
      await SpecializationImage.deleteMany({
        specializationId: specialization._id.toString(),
        _id: { $in: imagesToDelete.map((image) => image._id) },
      } as any);
    }

    // Update or create images
    const updatedImages = await Promise.all(
      updateData.images.map(async (image) => {
        if (image.id) {
          // Update existing image
          const existingImage = existingImageMap.get(image.id);
          if (existingImage) {
            // Delete old image file if image was updated
            if (existingImage.url && image.url && image.url !== existingImage.url) {
              await deleteImageFile(existingImage.url);
            }
            
            if (image.url !== undefined) {
              existingImage.url = image.url;
            }
            if (image.title !== undefined) {
              existingImage.title = image.title;
            }
            if (image.description !== undefined) {
              existingImage.description = image.description;
            }
            existingImage.order = image.order;
            return await existingImage.save();
          }
        }
        // Create new image
        const newImage = new SpecializationImage({
          url: image.url,
          title: image.title,
          description: image.description,
          order: image.order,
          specializationId: specialization._id,
        });
        return await newImage.save();
      })
    );

    specialization.images = updatedImages.map((image) => image._id);
  }

  const updatedSpecialization = await specialization.save();
  const populatedSpecialization = await Specialization.findById(updatedSpecialization._id).populate('images');
  if (!populatedSpecialization) {
    throw new ApiError(httpStatus.INTERNAL_SERVER_ERROR, 'Failed to update specialization');
  }

  return formatSpecializationResponse(populatedSpecialization);
};

const deleteSpecialization = async (specializationId: string): Promise<IDeleteResponse> => {
  const specialization = await Specialization.findById(specializationId);
  if (!specialization) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Specialization not found');
  }

  // Get all images to delete their image files
  const images = await SpecializationImage.find({ specializationId: specialization._id.toString() } as any);
  for (const image of images) {
    if (image.url) {
      await deleteImageFile(image.url);
    }
  }

  // Delete all associated images
  await SpecializationImage.deleteMany({ specializationId: specialization._id.toString() } as any);

  // Delete the specialization
  await Specialization.findByIdAndDelete(specializationId);

  return {
    message: 'Specialization deleted successfully',
    deletedId: specializationId,
  };
};

// Helper function to format response
const formatSpecializationResponse = (specialization: any): ISpecialization => {
  const images = Array.isArray(specialization.images)
    ? specialization.images.map((image: any) => ({
        id: image._id ? image._id.toString() : image.id,
        url: image.url,
        title: image.title,
        description: image.description,
        order: image.order,
      }))
    : [];

  return {
    id: specialization._id ? specialization._id.toString() : specialization.id,
    name: specialization.name,
    description: specialization.description,
    images,
    order: specialization.order,
    createdAt: specialization.createdAt ? specialization.createdAt.toISOString() : undefined,
    updatedAt: specialization.updatedAt ? specialization.updatedAt.toISOString() : undefined,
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
    console.error('Error deleting image file:', error);
  }
};

export const specializationService = {
  createSpecialization,
  getSpecializationById,
  getAllSpecializations,
  updateSpecialization,
  deleteSpecialization,
  deleteImageFile,
};
