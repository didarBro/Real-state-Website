import { Partner } from './partner.model';
import {
  IPartner,
  ICreatePartnerRequest,
  IUpdatePartnerRequest,
  IDeleteResponse,
} from './partner.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';
import fs from 'fs';
import path from 'path';

const createPartner = async (partnerData: ICreatePartnerRequest): Promise<IPartner> => {
  const partner = new Partner({
    title: partnerData.title,
    image: partnerData.image,
  });

  const savedPartner = await partner.save();
  return formatPartnerResponse(savedPartner);
};

const getPartnerById = async (partnerId: string): Promise<IPartner> => {
  const partner = await Partner.findById(partnerId);
  if (!partner) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Partner not found');
  }
  return formatPartnerResponse(partner);
};

const getAllPartners = async (): Promise<IPartner[]> => {
  const partners = await Partner.find().sort({ createdAt: -1 });
  return partners.map((partner) => formatPartnerResponse(partner));
};

const updatePartner = async (
  partnerId: string,
  updateData: IUpdatePartnerRequest
): Promise<IPartner> => {
  const partner = await Partner.findById(partnerId);
  if (!partner) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Partner not found');
  }

  if (updateData.title !== undefined) {
    partner.title = updateData.title;
  }
  if (updateData.image !== undefined) {
    partner.image = updateData.image;
  }

  const updatedPartner = await partner.save();
  return formatPartnerResponse(updatedPartner);
};

const deletePartner = async (partnerId: string): Promise<IDeleteResponse> => {
  const partner = await Partner.findById(partnerId);
  if (!partner) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Partner not found');
  }

  // Delete the image file if it exists
  if (partner.image) {
    await deleteImageFile(partner.image);
  }

  await Partner.findByIdAndDelete(partnerId);

  return {
    message: 'Partner deleted successfully',
    deletedId: partnerId,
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

// Helper function to format response
const formatPartnerResponse = (partner: any): IPartner => {
  return {
    id: partner._id ? partner._id.toString() : partner.id,
    title: partner.title,
    image: partner.image,
    createdAt: partner.createdAt ? partner.createdAt.toISOString() : undefined,
    updatedAt: partner.updatedAt ? partner.updatedAt.toISOString() : undefined,
  };
};

export const partnerService = {
  createPartner,
  getPartnerById,
  getAllPartners,
  updatePartner,
  deletePartner,
  deleteImageFile,
};

