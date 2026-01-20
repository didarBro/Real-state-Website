import mongoose, { Schema, Document } from 'mongoose';
import {
  IContactInfo,
  IContactFormSubmission,
} from './contracct-info.interface';

// Contact Info Header Document Interface
export interface IContactInfoDocument extends Omit<IContactInfo, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

// Contact Form Submission Document Interface
export interface IContactFormSubmissionDocument
  extends Omit<IContactFormSubmission, 'id'>,
    Document {
  _id: mongoose.Types.ObjectId;
}

// Contact Info Schema (Header Section - Singleton)
const ContactInfoSchema = new Schema<IContactInfoDocument>(
  {
    email: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    location: {
      type: String,
      required: true,
      trim: true,
    },
    instagram_url: {
      type: String,
      default: '',
      trim: true,
    },
    facebook_url: {
      type: String,
      default: '',
      trim: true,
    },
    whatsapp: {
      type: String,
      default: '',
      trim: true,
    },
    youtube_url: {
      type: String,
      default: '',
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Contact Form Submission Schema
const ContactFormSubmissionSchema = new Schema<IContactFormSubmissionDocument>(
  {
    firstName: {
      type: String,
      required: true,
      trim: true,
    },
    lastName: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

export const ContactInfo = mongoose.model<IContactInfoDocument>(
  'ContactInfo',
  ContactInfoSchema
);

export const ContactFormSubmission = mongoose.model<IContactFormSubmissionDocument>(
  'ContactFormSubmission',
  ContactFormSubmissionSchema
);
