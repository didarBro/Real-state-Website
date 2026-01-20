import mongoose from "mongoose";
import { AboutUs, AboutUsImage, AboutUsFeature } from "./about-us.model";
import {
  IAboutUs,
  ICreateAboutUsRequest,
  IUpdateAboutUsRequest,
  ICreateAboutUsImageRequest,
  IUpdateAboutUsImageRequest,
  IDeleteResponse,
} from "./about-us.interface";
import ApiError from "../../errors/ApiError";
import httpStatus from "http-status";
import fs from "fs";
import path from "path";

const createAboutUs = async (
  aboutUsData: ICreateAboutUsRequest
): Promise<IAboutUs> => {
  // Create about us first
  const aboutUs = new AboutUs({
    heading: aboutUsData.heading,
    description: aboutUsData.description,
    images: [],
    features: [],
  });

  const savedAboutUs = await aboutUs.save();

  // Create images with correct aboutUsId
  const images = await Promise.all(
    aboutUsData.images.map(async (image) => {
      const aboutUsImage = new AboutUsImage({
        url: image.url,
        title: image.title,
        alt: image.alt,
        order: image.order,
        aboutUsId: savedAboutUs._id,
      });
      return await aboutUsImage.save();
    })
  );

  // Create features with correct aboutUsId
  const features = await Promise.all(
    aboutUsData.features.map(async (feature) => {
      const aboutUsFeature = new AboutUsFeature({
        icon: feature.icon,
        title: feature.title,
        description: feature.description,
        order: feature.order,
        aboutUsId: savedAboutUs._id,
      });
      return await aboutUsFeature.save();
    })
  );

  // Update about us with image and feature references
  savedAboutUs.images = images.map((image) => image._id);
  savedAboutUs.features = features.map((feature) => feature._id);
  await savedAboutUs.save();

  // Populate and return
  const populatedAboutUs = await AboutUs.findById(savedAboutUs._id)
    .populate("images")
    .populate("features");
  if (!populatedAboutUs) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to create about us"
    );
  }

  return formatAboutUsResponse(populatedAboutUs);
};

const getAboutUs = async (): Promise<IAboutUs | null> => {
  const aboutUs = await AboutUs.findOne()
    .populate("images")
    .populate("features")
    .sort({ createdAt: -1 });
  if (!aboutUs) {
    return null;
  }
  return formatAboutUsResponse(aboutUs);
};

const updateAboutUs = async (
  aboutUsId: string,
  updateData: IUpdateAboutUsRequest
): Promise<IAboutUs> => {
  const aboutUs = await AboutUs.findById(aboutUsId);
  if (!aboutUs) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us not found");
  }

  if (updateData.heading !== undefined) {
    aboutUs.heading = updateData.heading;
  }
  if (updateData.description !== undefined) {
    aboutUs.description = updateData.description;
  }

  if (updateData.images !== undefined) {
    // Delete existing images that are not in the update
    const existingImageIds = updateData.images
      .filter((img) => img.id)
      .map((img) => new mongoose.Types.ObjectId(img.id));
    await AboutUsImage.deleteMany({
      aboutUsId: aboutUs._id.toString(),
      _id: { $nin: existingImageIds },
    } as any);

    // Update or create images
    const updatedImages = await Promise.all(
      updateData.images.map(async (image) => {
        if (image.id) {
          // Update existing image
          const existingImage = await AboutUsImage.findById(image.id);
          if (existingImage) {
            existingImage.url = image.url;
            existingImage.title = image.title;
            existingImage.alt = image.alt;
            existingImage.order = image.order;
            return await existingImage.save();
          }
        }
        // Create new image
        const newImage = new AboutUsImage({
          url: image.url,
          title: image.title,
          alt: image.alt,
          order: image.order,
          aboutUsId: aboutUs._id,
        });
        return await newImage.save();
      })
    );

    aboutUs.images = updatedImages.map((img) => img._id);
  }

  if (updateData.features !== undefined) {
    // Delete existing features that are not in the update
    const existingFeatureIds = updateData.features
      .filter((feat) => feat.id)
      .map((feat) => new mongoose.Types.ObjectId(feat.id));
    await AboutUsFeature.deleteMany({
      aboutUsId: aboutUs._id.toString(),
      _id: { $nin: existingFeatureIds },
    } as any);

    // Update or create features
    const updatedFeatures = await Promise.all(
      updateData.features.map(async (feature) => {
        if (feature.id) {
          // Update existing feature
          const existingFeature = await AboutUsFeature.findById(feature.id);
          if (existingFeature) {
            existingFeature.icon = feature.icon;
            existingFeature.title = feature.title;
            existingFeature.description = feature.description;
            existingFeature.order = feature.order;
            return await existingFeature.save();
          }
        }
        // Create new feature
        const newFeature = new AboutUsFeature({
          icon: feature.icon,
          title: feature.title,
          description: feature.description,
          order: feature.order,
          aboutUsId: aboutUs._id,
        });
        return await newFeature.save();
      })
    );

    aboutUs.features = updatedFeatures.map((feat) => feat._id);
  }

  const updatedAboutUs = await aboutUs.save();
  const populatedAboutUs = await AboutUs.findById(updatedAboutUs._id)
    .populate("images")
    .populate("features");
  if (!populatedAboutUs) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      "Failed to update about us"
    );
  }

  return formatAboutUsResponse(populatedAboutUs);
};

const deleteAboutUs = async (aboutUsId: string): Promise<IDeleteResponse> => {
  const aboutUs = await AboutUs.findById(aboutUsId);
  if (!aboutUs) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us not found");
  }

  // Get all images before deleting to remove files
  const images = await AboutUsImage.find({ aboutUsId: aboutUs._id.toString() } as any);
  for (const image of images) {
    if (image.url) {
      await deleteImageFile(image.url);
    }
  }

  // Delete all associated images and features
  await AboutUsImage.deleteMany({ aboutUsId: aboutUs._id.toString() } as any);
  await AboutUsFeature.deleteMany({ aboutUsId: aboutUs._id.toString() } as any);

  // Delete the about us
  await AboutUs.findByIdAndDelete(aboutUsId);

  return {
    message: "About us deleted successfully",
    deletedId: aboutUsId,
  };
};

const getAboutUsImage = async (imageId: string) => {
  const image = await AboutUsImage.findById(imageId);
  if (!image) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us image not found");
  }
  return formatAboutUsImageResponse(image);
};

const createAboutUsImage = async (imageData: ICreateAboutUsImageRequest) => {
  // Verify about us exists
  const aboutUs = await AboutUs.findById(imageData.aboutUsId);
  if (!aboutUs) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us not found");
  }

  const image = new AboutUsImage({
    url: imageData.url,
    title: imageData.title,
    alt: imageData.alt,
    order: imageData.order,
    aboutUsId: imageData.aboutUsId,
  });

  const savedImage = await image.save();

  // Add to about us's images array
  aboutUs.images.push(savedImage._id);
  await aboutUs.save();

  return formatAboutUsImageResponse(savedImage, true);
};

const updateAboutUsImage = async (
  imageId: string,
  updateData: IUpdateAboutUsImageRequest
) => {
  const image = await AboutUsImage.findById(imageId);
  if (!image) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us image not found");
  }

  if (updateData.url !== undefined) {
    image.url = updateData.url;
  }
  if (updateData.title !== undefined) {
    image.title = updateData.title;
  }
  if (updateData.alt !== undefined) {
    image.alt = updateData.alt;
  }
  if (updateData.order !== undefined) {
    image.order = updateData.order;
  }

  const updatedImage = await image.save();
  return formatAboutUsImageResponse(updatedImage, false);
};

const deleteAboutUsImage = async (
  imageId: string
): Promise<IDeleteResponse> => {
  const image = await AboutUsImage.findById(imageId);
  if (!image) {
    throw new ApiError(httpStatus.NOT_FOUND, "About us image not found");
  }

  // Delete the image file
  if (image.url) {
    await deleteImageFile(image.url);
  }

  // Remove from about us's images array
  if (image.aboutUsId) {
    const aboutUs = await AboutUs.findById(image.aboutUsId);
    if (aboutUs) {
      aboutUs.images = aboutUs.images.filter(
        (id) => id.toString() !== image._id.toString()
      );
      await aboutUs.save();
    }
  }

  await AboutUsImage.findByIdAndDelete(imageId);

  return {
    message: "About us image deleted successfully",
    deletedId: imageId,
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

// Helper functions to format responses
const formatAboutUsResponse = (aboutUs: any): IAboutUs => {
  const images = Array.isArray(aboutUs.images)
    ? aboutUs.images.map((image: any) => ({
        id: image._id ? image._id.toString() : image.id,
        url: image.url,
        title: image.title,
        alt: image.alt,
        order: image.order,
      }))
    : [];

  const features = Array.isArray(aboutUs.features)
    ? aboutUs.features.map((feature: any) => ({
        id: feature._id ? feature._id.toString() : feature.id,
        icon: feature.icon,
        title: feature.title,
        description: feature.description,
        order: feature.order,
      }))
    : [];

  return {
    id: aboutUs._id ? aboutUs._id.toString() : aboutUs.id,
    heading: aboutUs.heading,
    description: aboutUs.description,
    images,
    features,
    createdAt: aboutUs.createdAt ? aboutUs.createdAt.toISOString() : undefined,
    updatedAt: aboutUs.updatedAt ? aboutUs.updatedAt.toISOString() : undefined,
  };
};

const formatAboutUsImageResponse = (
  image: any,
  includeCreatedAt: boolean = false
) => {
  const response: any = {
    id: image._id ? image._id.toString() : image.id,
    url: image.url,
    title: image.title,
    alt: image.alt,
    order: image.order,
    aboutUsId: image.aboutUsId ? image.aboutUsId.toString() : image.aboutUsId,
  };

  if (includeCreatedAt && image.createdAt) {
    response.createdAt = image.createdAt.toISOString();
  } else if (!includeCreatedAt && image.updatedAt) {
    response.updatedAt = image.updatedAt.toISOString();
  }

  return response;
};

export const aboutUsService = {
  createAboutUs,
  getAboutUs,
  updateAboutUs,
  deleteAboutUs,
  getAboutUsImage,
  createAboutUsImage,
  updateAboutUsImage,
  deleteAboutUsImage,
  deleteImageFile,
};
