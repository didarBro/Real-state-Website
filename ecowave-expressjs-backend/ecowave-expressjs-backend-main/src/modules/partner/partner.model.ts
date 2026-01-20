import mongoose, { Schema, Document } from 'mongoose';
import { IPartner } from './partner.interface';

export interface IPartnerDocument extends Omit<IPartner, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const PartnerSchema = new Schema<IPartnerDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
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

export const Partner = mongoose.model<IPartnerDocument>('Partner', PartnerSchema);









