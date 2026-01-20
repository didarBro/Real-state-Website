import mongoose, { Schema, Document } from "mongoose";
import { IProject, IProjectItem } from "./project.interface";

export interface IProjectItemDocument
  extends Omit<IProjectItem, "projectId">,
    Document {
  _id: mongoose.Types.ObjectId;
  projectId: mongoose.Types.ObjectId;
}

export interface IProjectDocument
  extends Omit<IProject, "id" | "projects">,
    Document {
  _id: mongoose.Types.ObjectId;
  projects: mongoose.Types.ObjectId[];
}

const ProjectItemSchema = new Schema<IProjectItemDocument>(
  {
    imageUrl: {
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
    projectId: {
      type: Schema.Types.ObjectId as any,
      ref: "Project",
      required: true,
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

const ProjectSchema = new Schema<IProjectDocument>(
  {
    heading: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    projects: [
      {
        type: Schema.Types.ObjectId,
        ref: "ProjectItem",
      },
    ],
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

export const ProjectItem = mongoose.model<IProjectItemDocument>(
  "ProjectItem",
  ProjectItemSchema
);
export const Project = mongoose.model<IProjectDocument>(
  "Project",
  ProjectSchema
);
