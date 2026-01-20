import mongoose, { Schema, Document } from "mongoose";
import {
  IProject,
  IBeforeImage,
  IAfterImage,
  IImagePair,
  ITestimonial,
  IKeyFeature,
  IVideo,
} from "./portfolio.interface";

export interface IBeforeImageDocument extends IBeforeImage, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IAfterImageDocument extends IAfterImage, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IImagePairDocument
  extends Omit<IImagePair, "beforeImage" | "afterImage">,
    Document {
  _id: mongoose.Types.ObjectId;
  beforeImage: IBeforeImageDocument;
  afterImage: IAfterImageDocument;
}

export interface ITestimonialDocument extends ITestimonial, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IProjectDocument
  extends Omit<IProject, "id" | "images" | "testimonial">,
    Document {
  _id: mongoose.Types.ObjectId;
  slug: string;
  images: IImagePairDocument[];
  testimonial: ITestimonialDocument;
}

const BeforeImageSchema = new Schema<IBeforeImageDocument>(
  {
    url: {
      type: String,
      required: true,
    },
  },
  {
    _id: true,
    toJSON: {
      transform: function (doc: any, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const AfterImageSchema = new Schema<IAfterImageDocument>(
  {
    url: {
      type: String,
      required: true,
    },
  },
  {
    _id: true,
    toJSON: {
      transform: function (doc: any, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const ImagePairSchema = new Schema<IImagePairDocument>(
  {
    beforeImage: {
      type: BeforeImageSchema,
      required: false,
    },
    afterImage: {
      type: AfterImageSchema,
      required: true,
    },
  },
  {
    _id: true,
    toJSON: {
      transform: function (doc: any, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const KeyFeatureSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    bulletPoints: {
      type: [String],
      required: true,
      default: [],
    },
  },
  {
    _id: false,
  }
);

const VideoSchema = new Schema(
  {
    videoUrl: {
      type: String,
      required: true,
    },
    thumbnail_url: {
      type: String,
      required: true,
    },
  },
  {
    _id: false,
  }
);

const TestimonialSchema = new Schema<ITestimonialDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    videos: {
      type: [VideoSchema],
      required: true,
      default: [],
    },
  },
  {
    _id: true,
    toJSON: {
      transform: function (doc: any, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

const ProjectSchema = new Schema<IProjectDocument>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      index: true, // For searching by title
    },
    slug: {
      type: String,
      required: true,
      unique: true, // unique: true automatically creates an index
    },
    type: {
      type: String,
      required: true,
      index: true, // For filtering by type (stores slug)
    },
    projectType: {
      type: String,
      required: false,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    hero_image: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    area: {
      type: String,
      required: true,
    },
    client: {
      type: String,
      required: true,
    },
    projectOverview: {
      type: String,
      required: true,
    },
    keyFeatures: {
      type: [KeyFeatureSchema],
      required: true,
      default: [],
    },
    duration: {
      type: String,
      required: false,
    },
    feature: {
      type: Boolean,
      required: false,
      default: false,
      index: true, // For filtering featured projects
    },
    images: {
      type: [ImagePairSchema],
      default: [],
    },
    testimonial: {
      type: TestimonialSchema,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (doc: any, ret: any) {
        ret.id = ret._id.toString();
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Create indexes for better query performance
ProjectSchema.index({ type: 1, createdAt: -1 });
ProjectSchema.index({ title: "text" }); // Text search index
// Note: slug index is automatically created by unique: true constraint

export const PortfolioProject = mongoose.model<IProjectDocument>(
  "PortfolioProject",
  ProjectSchema
);
