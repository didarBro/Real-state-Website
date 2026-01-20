import { z } from "zod";

const ownerHonoredBody = {
  org: z.string().min(1, "Organization is required").trim(),
  title: z.string().min(1, "Title is required").trim(),
  year: z.string().min(1, "Year is required").trim(),
  desc: z.string().min(1, "Description is required").trim(),
};

export const createOwnerHonoredSchema = z.object({
  body: z.object(ownerHonoredBody),
});

export const slugParamSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
});

export const updateOwnerHonoredSchema = z.object({
  params: z.object({
    slug: z.string().min(1, "Slug is required"),
  }),
  body: z
    .object(ownerHonoredBody)
    .partial()
    .refine(
      (data) => Object.keys(data).length > 0,
      "At least one field must be provided"
    ),
});
