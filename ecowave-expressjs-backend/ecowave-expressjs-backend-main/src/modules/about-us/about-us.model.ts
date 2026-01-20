import mongoose, { Schema, Document } from "mongoose";
import { IAboutUs, IAboutUsImage, IAboutUsFeature } from "./about-us.interface";

export interface IAboutUsImageDocument extends IAboutUsImage, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IAboutUsFeatureDocument extends IAboutUsFeature, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IAboutUsDocument
  extends Omit<IAboutUs, "id" | "images" | "features">,
    Document {
  _id: mongoose.Types.ObjectId;
  images: mongoose.Types.ObjectId[];
  features: mongoose.Types.ObjectId[];
}

const AboutUsImageSchema = new Schema<IAboutUsImageDocument>(
  {
    url: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    alt: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    aboutUsId: {
      type: Schema.Types.ObjectId as any,
      ref: "AboutUs",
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

const AboutUsFeatureSchema = new Schema<IAboutUsFeatureDocument>(
  {
    icon: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    order: {
      type: Number,
      required: true,
    },
    aboutUsId: {
      type: Schema.Types.ObjectId as any,
      ref: "AboutUs",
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

const AboutUsSchema = new Schema<IAboutUsDocument>(
  {
    heading: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    images: [
      {
        type: Schema.Types.ObjectId,
        ref: "AboutUsImage",
      },
    ],
    features: [
      {
        type: Schema.Types.ObjectId,
        ref: "AboutUsFeature",
      },
    ],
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

export const AboutUsImage = mongoose.model<IAboutUsImageDocument>(
  "AboutUsImage",
  AboutUsImageSchema
);
export const AboutUsFeature = mongoose.model<IAboutUsFeatureDocument>(
  "AboutUsFeature",
  AboutUsFeatureSchema
);
export const AboutUs = mongoose.model<IAboutUsDocument>(
  "AboutUs",
  AboutUsSchema
);
