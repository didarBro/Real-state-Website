import mongoose, { Schema, Document } from "mongoose";
import {
  ISpecialization,
  ISpecializationImage,
} from "./specialization.interface";

export interface ISpecializationImageDocument
  extends ISpecializationImage,
    Document {
  _id: mongoose.Types.ObjectId;
}

export interface ISpecializationDocument
  extends Omit<ISpecialization, "id" | "images">,
    Document {
  _id: mongoose.Types.ObjectId;
  images: mongoose.Types.ObjectId[];
}

const SpecializationImageSchema = new Schema<ISpecializationImageDocument>(
  {
    url: {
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
    specializationId: {
      type: Schema.Types.ObjectId as any,
      ref: "Specialization",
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

const SpecializationSchema = new Schema<ISpecializationDocument>(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    images: [
      {
        type: Schema.Types.ObjectId,
        ref: "SpecializationImage",
      },
    ],
    order: {
      type: Number,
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

export const SpecializationImage = mongoose.model<ISpecializationImageDocument>(
  "SpecializationImage",
  SpecializationImageSchema
);
export const Specialization = mongoose.model<ISpecializationDocument>(
  "Specialization",
  SpecializationSchema
);
