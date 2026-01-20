// Portfolio API functions
import { apiFetch } from "../config";
import { getImageUrl } from "@/lib/utils/image";
import type {
  PortfolioProject,
  FeaturedProjectsApiResponse,
} from "@/types/portfolio.types";

/**
 * Fetch featured portfolio projects from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getFeaturedProjects(): Promise<PortfolioProject[]> {
  try {
    const response = await apiFetch<FeaturedProjectsApiResponse>(
      "portfolio/projects/featured"
    );
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching featured projects from backend:", error);
    return [];
  }
}

/**
 * Fetch featured portfolio projects with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getFeaturedProjectsCached(): Promise<PortfolioProject[]> {
  try {
    const response = await apiFetch<FeaturedProjectsApiResponse>(
      "portfolio/projects/featured",
      {
        // cache: "force-cache",
        // next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      }
    );
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching featured projects from backend:", error);
    return [];
  }
}

export interface GetAllProjectsOptions {
  type?: string;
  page?: number;
  limit?: number;
}

export interface ProjectListItem {
  id: string;
  title: string;
  location: string;
  duration?: string;
  description: string;
  type: string;
  projectType?: string;
  image: string;
}

export interface ProjectsApiResponse {
  success: boolean;
  data: {
    projects: ProjectListItem[];
    total: number;
    pagination: {
      page: number;
      limit: number;
      total: number;
      totalPages: number;
    };
    filters: {
      availableTypes: Array<{ name: string; count: number }>;
      selectedType: string;
      selectedTypeSlug?: string;
    };
  };
  message?: string;
}

/**
 * Fetch all portfolio projects from backend API
 * Uses /all/projects endpoint which returns full project data
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getAllProjects(
  options?: GetAllProjectsOptions
): Promise<PortfolioProject[]> {
  try {
    // Use /all/projects endpoint for full project data
    const response = await apiFetch<FeaturedProjectsApiResponse>(
      "portfolio/all/projects"
    );

    if (response.success && Array.isArray(response.data)) {
      let projects = response.data;

      // Filter by type if provided
      if (options?.type && options.type !== "All") {
        projects = projects.filter(
          (project) =>
            project.type?.toLowerCase() === options.type?.toLowerCase() ||
            project.projectType?.toLowerCase() === options.type?.toLowerCase()
        );
      }

      // Apply pagination if provided
      if (options?.page && options?.limit) {
        const start = (options.page - 1) * options.limit;
        const end = start + options.limit;
        projects = projects.slice(start, end);
      } else if (options?.limit) {
        projects = projects.slice(0, options.limit);
      }

      return projects;
    }
    return [];
  } catch (error) {
    console.error("Error fetching all projects from backend:", error);
    return [];
  }
}

/**
 * Fetch all portfolio projects with Next.js caching (1 hour revalidation)
 * Uses /all/projects endpoint which returns full project data
 * Use this in Server Components for better performance
 */
export async function getAllProjectsCached(
  options?: GetAllProjectsOptions
): Promise<PortfolioProject[]> {
  try {
    // Use /all/projects endpoint for full project data
    const response = await apiFetch<FeaturedProjectsApiResponse>(
      "portfolio/all/projects",
      {
        cache: "force-cache",
        next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      }
    );

    if (response.success && Array.isArray(response.data)) {
      let projects = response.data;

      // Filter by type if provided
      if (options?.type && options.type !== "All") {
        projects = projects.filter(
          (project) =>
            project.type?.toLowerCase() === options.type?.toLowerCase() ||
            project.projectType?.toLowerCase() === options.type?.toLowerCase()
        );
      }

      // Apply pagination if provided
      if (options?.page && options?.limit) {
        const start = (options.page - 1) * options.limit;
        const end = start + options.limit;
        projects = projects.slice(start, end);
      } else if (options?.limit) {
        projects = projects.slice(0, options.limit);
      }

      return projects;
    }
    return [];
  } catch (error) {
    console.error("Error fetching all projects from backend:", error);
    return [];
  }
}

export interface ProjectTypeItem {
  id: string;
  name: string;
  slug: string;
}

export interface ProjectTypesApiResponse {
  success: boolean;
  data: {
    types: ProjectTypeItem[];
    total: number;
  };
  message?: string;
}

/**
 * Fetch all project types from backend API (from database)
 * @param endpoint - Optional custom endpoint (default: "portfolio/types")
 * @returns Array of type names (strings)
 */
export async function getProjectTypes(endpoint?: string): Promise<string[]> {
  try {
    const apiEndpoint = endpoint || "portfolio/types";
    const response = await apiFetch<ProjectTypesApiResponse>(apiEndpoint);

    if (
      response.success &&
      response.data &&
      Array.isArray(response.data.types)
    ) {
      // Extract type names from the response
      return response.data.types.map((type) => type.name);
    }
    return [];
  } catch (error) {
    console.error("Error fetching project types from backend:", error);
    return [];
  }
}

/**
 * Fetch all project types with full details from backend API (from database)
 * @param endpoint - Optional custom endpoint (default: "portfolio/types")
 * @returns Array of ProjectTypeItem with id, name, slug
 */
export async function getProjectTypesWithDetails(
  endpoint?: string
): Promise<ProjectTypeItem[]> {
  try {
    const apiEndpoint = endpoint || "portfolio/types";
    const response = await apiFetch<ProjectTypesApiResponse>(apiEndpoint);

    if (
      response.success &&
      response.data &&
      Array.isArray(response.data.types)
    ) {
      return response.data.types;
    }
    return [];
  } catch (error) {
    console.error("Error fetching project types from backend:", error);
    return [];
  }
}

/**
 * API response for single project
 */
export interface ProjectApiResponse {
  success: boolean;
  data: PortfolioProject;
  message?: string;
}

/**
 * Fetch project by slug from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 * @param slug - Project slug
 */
export async function getProjectBySlug(
  slug: string
): Promise<PortfolioProject | null> {
  try {
    // Backend endpoint uses /project/:name but it searches by slug internally
    // Encode the slug for URL
    const encodedSlug = encodeURIComponent(slug);
    const response = await apiFetch<ProjectApiResponse>(
      `portfolio/project/${encodedSlug}`
    );

    if (response.success && response.data) {
      // Map image URLs to full URLs
      return {
        ...response.data,
        hero_image: response.data.hero_image
          ? getImageUrl(response.data.hero_image)
          : "",
        images: (response.data.images || []).map((imgPair) => ({
          ...imgPair,
          beforeImage: {
            ...imgPair.beforeImage,
            url: imgPair.beforeImage?.url
              ? getImageUrl(imgPair.beforeImage.url)
              : "",
          },
          afterImage: {
            ...imgPair.afterImage,
            url: imgPair.afterImage?.url
              ? getImageUrl(imgPair.afterImage.url)
              : "",
          },
        })),
      };
    }
    return null;
  } catch (error) {
    console.error(
      `Error fetching project by slug (${slug}) from backend:`,
      error
    );
    return null;
  }
}

/**
 * Fetch project by slug with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 * @param slug - Project slug
 */
export async function getProjectBySlugCached(
  slug: string
): Promise<PortfolioProject | null> {
  try {
    // Backend endpoint uses /project/:name but it searches by slug internally
    // Encode the slug for URL
    const encodedSlug = encodeURIComponent(slug);
    const response = await apiFetch<ProjectApiResponse>(
      `portfolio/project/${encodedSlug}`,
      // {
      //   cache: "force-cache",
      //   next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      // }
    );

    if (response.success && response.data) {
      // Map image URLs to full URLs
      return {
        ...response.data,
        hero_image: response.data.hero_image
          ? getImageUrl(response.data.hero_image)
          : "",
        images: (response.data.images || []).map((imgPair) => ({
          ...imgPair,
          beforeImage: {
            ...imgPair.beforeImage,
            url: imgPair.beforeImage?.url
              ? getImageUrl(imgPair.beforeImage.url)
              : "",
          },
          afterImage: {
            ...imgPair.afterImage,
            url: imgPair.afterImage?.url
              ? getImageUrl(imgPair.afterImage.url)
              : "",
          },
        })),
      };
    }
    return null;
  } catch (error) {
    console.error(
      `Error fetching project by slug (${slug}) from backend:`,
      error
    );
    return null;
  }
}
