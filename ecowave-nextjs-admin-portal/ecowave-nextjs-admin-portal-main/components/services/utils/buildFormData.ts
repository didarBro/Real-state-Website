import { ServiceFormData, Service, ServiceProject } from '../types';

interface BuildFormDataParams {
  formData: ServiceFormData | Service;
  imageFile: File | null;
  projectImages: (File | null)[];
  designPatternImages: File[];
  isEditing: boolean;
}

export const buildServiceFormData = ({
  formData,
  imageFile,
  projectImages,
  designPatternImages,
  isEditing,
}: BuildFormDataParams): FormData => {
  const data = new FormData();

  const heroData: { title: string; description: string; image?: string } = {
    title: formData.hero.title,
    description: formData.hero.description,
  };

  if (imageFile) {
    data.append("heroImage", imageFile);
  } else if (formData.hero?.image) {
    heroData.image = formData.hero.image;
  }

  data.append("hero", JSON.stringify(heroData));

  data.append("philosophy", JSON.stringify(formData.philosophy));

  data.append(
    "stats",
    JSON.stringify({
      interiorProjects: {
        count: Number(formData.stats.interiorProjects.count),
        suffix: formData.stats.interiorProjects.suffix,
        label: formData.stats.interiorProjects.label,
      },
      designAwards: {
        count: Number(formData.stats.designAwards.count),
        suffix: formData.stats.designAwards.suffix,
        label: formData.stats.designAwards.label,
      },
      clientSatisfaction: {
        percentage: Number(formData.stats.clientSatisfaction.percentage),
        suffix: formData.stats.clientSatisfaction.suffix,
        label: formData.stats.clientSatisfaction.label,
      },
    })
  );

  const allProjects = formData.projects || [];
  const validProjects = allProjects.filter(
    (p: ServiceProject) =>
      p &&
      p.title &&
      typeof p.title === "string" &&
      p.title.trim() !== "" &&
      p.description &&
      typeof p.description === "string" &&
      p.description.trim() !== ""
  );

  if (validProjects.length > 0) {
    validProjects.forEach((p: ServiceProject, validIndex: number) => {
      const originalIndex = allProjects.findIndex((proj) => proj === p);
      const file = (originalIndex >= 0 && projectImages) ? projectImages[originalIndex] : null;

      data.append(`projects[${validIndex}][id]`, p.id || `proj-${Date.now()}-${validIndex}`);
      data.append(`projects[${validIndex}][title]`, p.title.trim());
      data.append(`projects[${validIndex}][description]`, p.description.trim());
      data.append(
        `projects[${validIndex}][slug]`,
        p.title.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "") || `project-${validIndex + 1}`
      );

      if (file instanceof File) {
        data.append(`projects[${validIndex}][image]`, file);
      } else {
        data.append(`projects[${validIndex}][image]`, p.image || "");
      }
    });
  }

  const existingPatternImages = (formData.designPattern.images || []).filter(
    (img: string) => typeof img === "string" && img.trim() !== "" && !img.includes("temp")
  );

  const designPatternData = {
    clientCount: Number(formData.designPattern.clientCount),
    patterns: formData.designPattern.patterns,
    images: existingPatternImages,
  };

  data.append("designPattern", JSON.stringify(designPatternData));

  if (designPatternImages && designPatternImages.length > 0) {
    designPatternImages.forEach((file: File, index: number) => {
      if (file instanceof File && file.size > 0) {
        data.append(`designPattern[images][${index}]`, file, file.name);
      }
    });
  }

  if (formData.serviceSlugs && Array.isArray(formData.serviceSlugs)) {
    formData.serviceSlugs.forEach((slug: string) => {
      if (slug && slug.trim() !== "") {
        data.append("serviceSlugs", slug);
      }
    });
  }

  const featureValue = String(formData.feature).toLowerCase() === "true";
  data.append("feature", featureValue ? "true" : "false");

  return data;
};