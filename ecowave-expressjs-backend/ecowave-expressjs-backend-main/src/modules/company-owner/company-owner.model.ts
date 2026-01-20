import { Schema, model } from "mongoose";
import { IOwnerHonored } from "./company-owner.interface";

const toSlug = (input: string) =>
  input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

const ownerHonoredSchema = new Schema<IOwnerHonored>(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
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
    year: {
      type: String, // keeping string to allow formats like "2024", "2023–2024"
      required: true,
    },
    desc: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: function (_doc, ret: any) {
        ret.id = ret._id ? String(ret._id) : undefined;
        delete ret._id;
        delete ret.__v;
        return ret;
      },
    },
  }
);

// Automatically generate slug from title and org on create/update before validation
ownerHonoredSchema.pre<IOwnerHonored>("validate", function () {
  if (!this.slug) {
    const base = `${this.title || ""}-${this.org || ""}`;
    this.slug = toSlug(base);
  }
});

export const OwnerHonoredModel = model(
  "OwnerHonored",
  ownerHonoredSchema
);
