import mongoose, { Schema, Document } from 'mongoose';
import {
  IExperience,
  IProject,
  IFollower,
  IAward,
} from './statistic.interface';

export interface IExperienceDocument extends Omit<IExperience, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IProjectDocument extends Omit<IProject, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IFollowerDocument extends Omit<IFollower, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

export interface IAwardDocument extends Omit<IAward, 'id'>, Document {
  _id: mongoose.Types.ObjectId;
}

const ExperienceSchema = new Schema<IExperienceDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    experienceYear: {
      type: Number,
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

const ProjectSchema = new Schema<IProjectDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    projectNumbers: {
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

const FollowerSchema = new Schema<IFollowerDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    followersNumbers: {
      type: Number,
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

const AwardSchema = new Schema<IAwardDocument>(
  {
    title: {
      type: String,
      required: true,
    },
    awardNumbers: {
      type: Number,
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

export const Experience = mongoose.model<IExperienceDocument>('Experience', ExperienceSchema);
export const ProjectStat = mongoose.model<IProjectDocument>('ProjectStat', ProjectSchema);
export const Follower = mongoose.model<IFollowerDocument>('Follower', FollowerSchema);
export const Award = mongoose.model<IAwardDocument>('Award', AwardSchema);




