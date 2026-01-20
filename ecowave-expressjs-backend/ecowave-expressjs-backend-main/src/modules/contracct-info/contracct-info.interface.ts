// Contact Info Header Interface (Singleton - only one record)
export interface IContactInfo {
  id?: string;
  email: string;
  phone: string;
  location: string;
  instagram_url?: string;
  facebook_url?: string;
  whatsapp?: string;
  youtube_url?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateContactInfoRequest {
  email: string;
  phone: string;
  location: string;
  instagram_url?: string;
  facebook_url?: string;
  whatsapp?: string;
  youtube_url?: string;
}

export interface IUpdateContactInfoRequest {
  email?: string;
  phone?: string;
  location?: string;
  instagram_url?: string;
  facebook_url?: string;
  whatsapp?: string;
  youtube_url?: string;
}

// Contact Form Submission Interface (Multiple records)
export interface IContactFormSubmission {
  id?: string;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  message: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateContactFormSubmissionRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  message: string;
}

export interface IUpdateContactFormSubmissionRequest {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string;
  message?: string;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}

// Combined response interface for all contact data
export interface IAllContactData {
  contactInfo: IContactInfo | null;
  contactFormSubmissions: IContactFormSubmission[];
}