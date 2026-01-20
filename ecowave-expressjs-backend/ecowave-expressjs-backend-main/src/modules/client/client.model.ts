import mongoose, { Schema, Document } from 'mongoose';
import { IClient } from './client.interface';

export interface IClientDocument extends Omit<IClient, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const ClientSchema = new Schema<IClientDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    rating: {
      type: Number,
      required: true,
      min: 0,
      max: 5,
    },
    authorName: {
      type: String,
      required: true,
    },
    authorRole: {
      type: String,
      required: true,
    },
    authorImage: {
      type: String,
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

export const Client = mongoose.model<IClientDocument>('Client', ClientSchema);






