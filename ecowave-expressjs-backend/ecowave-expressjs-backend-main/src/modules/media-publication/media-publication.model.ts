import { Schema, model } from "mongoose";

const mediaPublicationSchema = new Schema(
  {
    org: {
      type: String,
      required: true,
      trim: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    date: {
      type: String,
      required: true,
      trim: true,
    },
    link: {
      type: String,
      required: true,
      trim: true,
      validate: {
        validator: function (v: string) {
          try {
            new URL(v);
            return true;
          } catch {
            return false;
          }
        },
        message: "Link must be a valid URL",
      },
    },
    img: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const MediaPublicationModel = model("MediaPublication", mediaPublicationSchema);



