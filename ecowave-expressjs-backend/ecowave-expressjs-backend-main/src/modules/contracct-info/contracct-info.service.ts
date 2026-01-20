import { ContactInfo, ContactFormSubmission } from './contracct-info.model';
import {
  IContactInfo,
  IContactFormSubmission,
  ICreateContactInfoRequest,
  IUpdateContactInfoRequest,
  ICreateContactFormSubmissionRequest,
  IUpdateContactFormSubmissionRequest,
  IDeleteResponse,
  IAllContactData,
} from './contracct-info.interface';
import ApiError from '../../errors/ApiError';
import httpStatus from 'http-status';

// ==================== Contact Info Header Services (Singleton) ====================

const createContactInfo = async (
  contactInfoData: ICreateContactInfoRequest
): Promise<IContactInfo> => {
  // Check if contact info already exists (singleton pattern)
  const existingContactInfo = await ContactInfo.findOne();
  if (existingContactInfo) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Contact info already exists. Use update endpoint instead.'
    );
  }

  const contactInfo = new ContactInfo({
    email: contactInfoData.email,
    phone: contactInfoData.phone,
    location: contactInfoData.location,
    instagram_url: contactInfoData.instagram_url || '',
    facebook_url: contactInfoData.facebook_url || '',
    whatsapp: contactInfoData.whatsapp || '',
    youtube_url: contactInfoData.youtube_url || '',
  });

  const savedContactInfo = await contactInfo.save();
  return formatContactInfoResponse(savedContactInfo);
};

const getContactInfo = async (): Promise<IContactInfo | null> => {
  const contactInfo = await ContactInfo.findOne();
  if (!contactInfo) {
    return null;
  }
  return formatContactInfoResponse(contactInfo);
};

const updateContactInfo = async (
  updateData: IUpdateContactInfoRequest
): Promise<IContactInfo> => {
  let contactInfo = await ContactInfo.findOne();
  
  if (!contactInfo) {
    // If no contact info exists, create it
    contactInfo = new ContactInfo({
      email: updateData.email || '',
      phone: updateData.phone || '',
      location: updateData.location || '',
      instagram_url: updateData.instagram_url || '',
      facebook_url: updateData.facebook_url || '',
      whatsapp: updateData.whatsapp || '',
      youtube_url: updateData.youtube_url || '',
    });
  } else {
    // Update existing contact info
    if (updateData.email !== undefined) {
      contactInfo.email = updateData.email;
    }
    if (updateData.phone !== undefined) {
      contactInfo.phone = updateData.phone;
    }
    if (updateData.location !== undefined) {
      contactInfo.location = updateData.location;
    }
    if (updateData.instagram_url !== undefined) {
      contactInfo.instagram_url = updateData.instagram_url;
    }
    if (updateData.facebook_url !== undefined) {
      contactInfo.facebook_url = updateData.facebook_url;
    }
    if (updateData.whatsapp !== undefined) {
      contactInfo.whatsapp = updateData.whatsapp;
    }
    if (updateData.youtube_url !== undefined) {
      contactInfo.youtube_url = updateData.youtube_url;
    }
  }

  const updatedContactInfo = await contactInfo.save();
  return formatContactInfoResponse(updatedContactInfo);
};

const deleteContactInfo = async (): Promise<IDeleteResponse> => {
  const contactInfo = await ContactInfo.findOne();
  if (!contactInfo) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Contact info not found');
  }

  await ContactInfo.findByIdAndDelete(contactInfo._id);

  return {
    message: 'Contact info deleted successfully',
    deletedId: contactInfo._id.toString(),
  };
};

// Helper function to format ContactInfo response
const formatContactInfoResponse = (contactInfo: any): IContactInfo => {
  return {
    id: contactInfo._id ? contactInfo._id.toString() : contactInfo.id,
    email: contactInfo.email,
    phone: contactInfo.phone,
    location: contactInfo.location,
    instagram_url: contactInfo.instagram_url || undefined,
    facebook_url: contactInfo.facebook_url || undefined,
    whatsapp: contactInfo.whatsapp || undefined,
    youtube_url: contactInfo.youtube_url || undefined,
    createdAt: contactInfo.createdAt ? contactInfo.createdAt.toISOString() : undefined,
    updatedAt: contactInfo.updatedAt ? contactInfo.updatedAt.toISOString() : undefined,
  };
};

// ==================== Contact Form Submission Services ====================

const createContactFormSubmission = async (
  submissionData: ICreateContactFormSubmissionRequest
): Promise<IContactFormSubmission> => {
  const submission = new ContactFormSubmission({
    firstName: submissionData.firstName,
    lastName: submissionData.lastName,
    email: submissionData.email,
    phoneNumber: submissionData.phoneNumber,
    message: submissionData.message,
  });

  const savedSubmission = await submission.save();
  return formatContactFormSubmissionResponse(savedSubmission);
};

const getContactFormSubmissionById = async (
  submissionId: string
): Promise<IContactFormSubmission> => {
  const submission = await ContactFormSubmission.findById(submissionId);
  if (!submission) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Contact form submission not found');
  }
  return formatContactFormSubmissionResponse(submission);
};

const getAllContactFormSubmissions = async (): Promise<IContactFormSubmission[]> => {
  const submissions = await ContactFormSubmission.find().sort({ createdAt: -1 });
  return submissions.map((submission) =>
    formatContactFormSubmissionResponse(submission)
  );
};

// Get all contact data (contact info + all submissions)
const getAllContactData = async (): Promise<IAllContactData> => {
  const contactInfo = await getContactInfo();
  const contactFormSubmissions = await getAllContactFormSubmissions();
  
  return {
    contactInfo,
    contactFormSubmissions,
  };
};

const updateContactFormSubmission = async (
  submissionId: string,
  updateData: IUpdateContactFormSubmissionRequest
): Promise<IContactFormSubmission> => {
  const submission = await ContactFormSubmission.findById(submissionId);
  if (!submission) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Contact form submission not found');
  }

  if (updateData.firstName !== undefined) {
    submission.firstName = updateData.firstName;
  }
  if (updateData.lastName !== undefined) {
    submission.lastName = updateData.lastName;
  }
  if (updateData.email !== undefined) {
    submission.email = updateData.email;
  }
  if (updateData.phoneNumber !== undefined) {
    submission.phoneNumber = updateData.phoneNumber;
  }
  if (updateData.message !== undefined) {
    submission.message = updateData.message;
  }

  const updatedSubmission = await submission.save();
  return formatContactFormSubmissionResponse(updatedSubmission);
};

const deleteContactFormSubmission = async (
  submissionId: string
): Promise<IDeleteResponse> => {
  const submission = await ContactFormSubmission.findById(submissionId);
  if (!submission) {
    throw new ApiError(httpStatus.NOT_FOUND, 'Contact form submission not found');
  }

  await ContactFormSubmission.findByIdAndDelete(submissionId);

  return {
    message: 'Contact form submission deleted successfully',
    deletedId: submissionId,
  };
};

// Helper function to format ContactFormSubmission response
const formatContactFormSubmissionResponse = (
  submission: any
): IContactFormSubmission => {
  return {
    id: submission._id ? submission._id.toString() : submission.id,
    firstName: submission.firstName,
    lastName: submission.lastName,
    email: submission.email,
    phoneNumber: submission.phoneNumber,
    message: submission.message,
    createdAt: submission.createdAt ? submission.createdAt.toISOString() : undefined,
    updatedAt: submission.updatedAt ? submission.updatedAt.toISOString() : undefined,
  };
};

export const contracctInfoService = {
  // Contact Info Header services
  createContactInfo,
  getContactInfo,
  updateContactInfo,
  deleteContactInfo,
  // Contact Form Submission services
  createContactFormSubmission,
  getContactFormSubmissionById,
  getAllContactFormSubmissions,
  updateContactFormSubmission,
  deleteContactFormSubmission,
  // Combined services
  getAllContactData,
};
