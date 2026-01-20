import mongoose, { Schema, Document } from "mongoose";

// TypeScript interface
export interface IInteriorDesignService extends Document {
  slug: string;
  hero: {
    title: string;
    description: string;
    image: string;
  };
  philosophy: {
    sectionLabel: string;
    title: string;
    description: string;
  };
  stats: {
    interiorProjects: {
      count: number;
      label: string;
      suffix: string;
    };
    designAwards: {
      count: number;
      label: string;
      suffix: string;
    };
    clientSatisfaction: {
      percentage: number;
      label: string;
      suffix: string;
    };
  };
  projects: {
    id: string;
    title: string;
    slug: string;
    description: string;
    image: string;
  }[];
  designPattern: {
    images: string[]; // 2 images
    clientCount: number;
    patterns: {
      title: string;
      description: string;
      duration: string; // e.g., "1 week" or "1 month"
    }[];
  };
  serviceSlugs: string[];
  feature: String;
  createdAt: Date;
  updatedAt: Date;
}

// Project sub-schema
const projectSchema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    image: { type: String, required: true },
  },
  { _id: false }
);

// Design pattern sub-schema
const designPatternSchema = new Schema(
  {
    images: { type: [String], required: true }, // 2 images
    clientCount: { type: Number, required: true },
    patterns: [
      {
        title: { type: String, required: true },
        description: { type: String, required: true },
        duration: { type: String, required: true },
      },
    ],
  },
  { _id: false }
);

// Main schema
const interiorDesignServiceSchema = new Schema<IInteriorDesignService>(
  {
    slug: { type: String, required: true, unique: true },
    hero: {
      title: { type: String, required: true },
      description: { type: String, required: true },
      image: { type: String, required: true },
    },
    philosophy: {
      sectionLabel: { type: String, required: true },
      title: { type: String, required: true },
      description: { type: String, required: true },
    },
    stats: {
      interiorProjects: {
        count: { type: Number, required: true },
        label: { type: String, required: true },
        suffix: { type: String, required: true },
      },
      designAwards: {
        count: { type: Number, required: true },
        label: { type: String, required: true },
        suffix: { type: String, required: true },
      },
      clientSatisfaction: {
        percentage: { type: Number, required: true },
        label: { type: String, required: true },
        suffix: { type: String, required: true },
      },
    },
    projects: {
      type: [projectSchema],
      default: [],
    },
    designPattern: designPatternSchema,
    serviceSlugs: {
      type: [String],
      default: [],
    },
    feature: {
      type: String,
      default: false,
    },
  },
  { timestamps: true }
);

export const InteriorDesignServiceModel =
  mongoose.model<IInteriorDesignService>(
    "InteriorDesignService",
    interiorDesignServiceSchema
  );


