import mongoose, { Schema, Document } from 'mongoose';
import { ITeamMember } from './team-member.interface';

export interface ITeamMemberDocument extends Omit<ITeamMember, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const TeamMemberSchema = new Schema<ITeamMemberDocument>(
  {
    employeeName: {
      type: String,
      required: true,
    },
    designation: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    shortDescription: {
      type: String,
      required: false,
    },
    facebook: {
      type: String,
      required: false,
    },
    linkedin: {
      type: String,
      required: false,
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

export const TeamMember = mongoose.model<ITeamMemberDocument>('TeamMember', TeamMemberSchema);





