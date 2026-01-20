import { InteriorDesignServiceModel } from "./interior-design-service.model";
import {
  IInteriorDesignService,
  IProject,
} from "./interior-design-service.interface";

export class InteriorDesignServiceService {
  // Create a new service document
  static async create(payload: any) {
    const service = new InteriorDesignServiceModel(payload);
    await service.save();
    return service;
  }

  // Get all service documents
  static async getAll() {
    return InteriorDesignServiceModel.find();
  }

  // Get all featured services (where feature === true)
  static async getFeaturedServices(): Promise<IInteriorDesignService[]> {
    return InteriorDesignServiceModel.find({ feature: 'true' });
  }

  // Get all hero data from all services
  static async getAllHeroData() {
    const services = await InteriorDesignServiceModel.find().select(
      "slug hero"
    );
    return services.map((service) => ({
      slug: service.slug,
      hero: service.hero,
    }));
  }

  // Get a specific service by slug
  static async getServiceBySlug(
    slug: string
  ): Promise<IInteriorDesignService | null> {
    return InteriorDesignServiceModel.findOne({ slug });
  }

  // Get multiple services by slugs (for serviceSlugs selection)
  static async getServicesBySlugs(
    slugs: string[]
  ): Promise<IInteriorDesignService[]> {
    return InteriorDesignServiceModel.find({ slug: { $in: slugs } });
  }

  // Get a specific project by slug
  static async getBySlug(slug: string): Promise<IProject | null> {
    const service = await InteriorDesignServiceModel.findOne({
      "projects.slug": slug,
    });
    if (!service) return null;
    const project = service.projects.find((p) => p.slug === slug) || null;
    return project;
  }

  // Edit a specific project by slug (partial updates)
  static async editBySlug(
    slug: string,
    updateData: Partial<IProject>
  ): Promise<IProject | null> {
    // Build the update object for only the provided fields
    const updateObj: any = {};
    for (const key in updateData) {
      if (updateData[key as keyof IProject] !== undefined) {
        updateObj[`projects.$.${key}`] = updateData[key as keyof IProject];
      }
    }

    // Update only the specified fields using positional operator
    const result = await InteriorDesignServiceModel.updateOne(
      { "projects.slug": slug },
      { $set: updateObj }
    );

    if (result.matchedCount === 0) return null;

    // Fetch and return the updated project
    const service = await InteriorDesignServiceModel.findOne({
      "projects.slug": slug,
    });
    if (!service) return null;

    const updatedProject = service.projects.find((p) => p.slug === slug);
    return updatedProject || null;
  }

  // Delete a specific service by slug
  static async deleteServiceBySlug(
    slug: string
  ): Promise<IInteriorDesignService | null> {
    return InteriorDesignServiceModel.findOneAndDelete({ slug });
  }

  // Delete a specific project by slug
  static async deleteBySlug(slug: string): Promise<IProject | null> {
    const service = await InteriorDesignServiceModel.findOne({
      "projects.slug": slug,
    });
    if (!service) return null;

    const projectIndex = service.projects.findIndex((p) => p.slug === slug);
    if (projectIndex === -1) return null;

    const deletedProject = service.projects.splice(projectIndex, 1)[0];
    await service.save();

    return deletedProject;
  }

  // Update service-level fields by slug
  static async updateServiceBySlug(
    slug: string,
    updateData: Record<string, unknown>
  ): Promise<IInteriorDesignService | null> {
    // Build the update object for only the provided fields
    const updateObj: any = {};
    const buildSetObject = (data: any, prefix: string = "") => {
      for (const key in data) {
        if (data[key] !== undefined && data[key] !== null) {
          const fullKey = prefix ? `${prefix}.${key}` : key;
          if (typeof data[key] === "object" && !Array.isArray(data[key])) {
            buildSetObject(data[key], fullKey);
          } else {
            updateObj[`$set`] = updateObj[`$set`] || {};
            updateObj[`$set`][fullKey] = data[key];
          }
        }
      }
    };
    buildSetObject(updateData);

    if (Object.keys(updateObj).length === 0) {
      // No updates
      return InteriorDesignServiceModel.findOne({ slug });
    }

    return InteriorDesignServiceModel.findOneAndUpdate({ slug }, updateObj, {
      new: true,
    });
  }
}
