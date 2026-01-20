import mongoose, { Schema, Document } from "mongoose";

export interface IPortfolioTypeDocument extends Document {
  _id: mongoose.Types.ObjectId;
  name: string;
  slug: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const PortfolioTypeSchema = new Schema<IPortfolioTypeDocument>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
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

export const PortfolioType = mongoose.model<IPortfolioTypeDocument>(
  "PortfolioType",
  PortfolioTypeSchema
);

