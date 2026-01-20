import { Schema, model } from "mongoose";

const blogSchema = new Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
      index: true,
    },

    title: {
      type: String,
      required: true,
      trim: true,
    },

    introduction: {
      title: {
        type: String,
        required: true,
        trim: true,
      },
      description: {
        type: String,
        required: true,
      },
    },

    descriptionSection: {
      title: {
        type: String,
        required: true,
        trim: true,
      },
      description: {
        type: String,
        required: true,
      },
    },

    publicationDate: {
      type: Date,
      required: true,
    },

    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },

    readingTime: {
      type: Number, // minutes
      required: true,
    },

    authorName: {
      type: String,
      required: true,
      trim: true,
    },

    tableOfContents: {
      type: [String],
      default: [],
    },

    hero_image: {
      type: String,
      trim: true,
    },

    isPublished: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

export const BlogModel = model("Blog", blogSchema);
