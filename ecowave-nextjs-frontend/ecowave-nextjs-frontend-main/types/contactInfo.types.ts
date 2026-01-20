// Backend API types for Contact Info
// ContactInfo interface matches backend IContactInfo schema exactly
export interface ContactInfo {
  id?: string;
  email: string;
  phone: string; // Backend uses 'phone', not 'phoneNumber'
  location: string;
  instagram_url?: string; // Backend uses 'instagram_url', not 'instagram'
  facebook_url?: string; // Backend uses 'facebook_url', not 'facebook'
  whatsapp?: string;
  youtube_url?: string;
  createdAt?: string;
  updatedAt?: string;
}

// Backend can return either structure:
// 1. data: { contactInfo: ContactInfo } (nested)
// 2. data: ContactInfo (direct - actual response)
export interface ContactInfoApiResponse {
  success: boolean;
  statusCode?: number;
  message: string;
  data: ContactInfo | { contactInfo: ContactInfo };
}

// Contact Form Submission types
export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  countryCode: string;
  message: string;
  agreeToTerms: boolean;
}

// Contact Form Submission Response - matches backend IContactFormSubmission
export interface ContactFormApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data?: {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber: string; // Backend uses 'phoneNumber', not 'phone'
    message: string;
    createdAt?: string;
    updatedAt?: string;
  };
}
