// Services API functions
import { apiFetch } from "../config";
import type {
  ServiceHeroData,
  ServicesHeroApiResponse,
  ServiceDetail,
  ServiceDetailApiResponse,
} from "@/types/api";

/**
 * Fetch services hero data from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getServicesHeroData(): Promise<ServiceHeroData[]> {
  try {
    const response = await apiFetch<ServicesHeroApiResponse>("services/hero");
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching services hero data from backend:", error);
    return [];
  }
}

/**
 * Fetch services hero data with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getServicesHeroDataCached(): Promise<ServiceHeroData[]> {
  try {
    const response = await apiFetch<ServicesHeroApiResponse>("services/hero", {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching services hero data from backend:", error);
    return [];
  }
}

/**
 * Fetch featured services from backend API
 * Returns only hero data (slug and hero) for Specialization component
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getFeaturedServices(): Promise<ServiceHeroData[]> {
  try {
    const response = await apiFetch<{
      success: boolean;
      statusCode: number;
      message: string;
      data: ServiceDetail[];
    }>("services/featured");

    if (response.success && Array.isArray(response.data)) {
      // Map ServiceDetail to ServiceHeroData format
      return response.data
        .filter((service) => service.slug && service.hero)
        .map((service) => ({
          slug: service.slug,
          hero: {
            title: service.hero?.title || service.title || "",
            description: service.hero?.description || service.description || "",
            image:
              service.hero?.image || service.heroImage || service.image || "",
          },
        }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching featured services from backend:", error);
    return [];
  }
}

/**
 * Fetch featured services with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getFeaturedServicesCached(): Promise<ServiceHeroData[]> {
  try {
    const response = await apiFetch<{
      success: boolean;
      statusCode: number;
      message: string;
      data: ServiceDetail[];
    }>("services/featured", {
      // cache: "force-cache",
      // next: { revalidate: 3600 }, 
    });

    if (response.success && Array.isArray(response.data)) {
      // Map ServiceDetail to ServiceHeroData format
      return response.data
        .filter((service) => service.slug && service.hero)
        .map((service) => ({
          slug: service.slug,
          hero: {
            title: service.hero?.title || service.title || "",
            description: service.hero?.description || service.description || "",
            image:
              service.hero?.image || service.heroImage || service.image || "",
          },
        }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching featured services from backend:", error);
    return [];
  }
}

/**
 * Fetch service detail by slug from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getServiceBySlug(
  slug: string
): Promise<ServiceDetail | null> {
  try {
    const response = await apiFetch<ServiceDetailApiResponse>(
      `services/${slug}`
    );
    if (response.success && response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error(
      `Error fetching service by slug (${slug}) from backend:`,
      error
    );
    return null;
  }
}

/**
 * Fetch service detail by slug with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getServiceBySlugCached(
  slug: string
): Promise<ServiceDetail | null> {
  try {
    const response = await apiFetch<ServiceDetailApiResponse>(
      `services/${slug}`,
      {
        cache: "force-cache",
        next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      }
    );
    if (response.success && response.data) {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error(
      `Error fetching service by slug (${slug}) from backend:`,
      error
    );
    return null;
  }
}

/**
 * Fetch multiple services by slugs
 * Maps ServiceDetail to simplified Service format for OtherServices component
 */
export async function getServicesBySlugs(
  slugs: string[]
): Promise<
  Array<{ id: string; title: string; description: string; image: string }>
> {
  if (!slugs || slugs.length === 0) {
    return [];
  }

  try {
    // Fetch all services in parallel
    const servicePromises = slugs.map((slug) => getServiceBySlug(slug));
    const services = await Promise.all(servicePromises);

    // Map ServiceDetail to Service format
    return services
      .filter((service): service is ServiceDetail => service !== null)
      .map((service) => ({
        id: service.slug,
        title: service.title || service.hero?.title || "Service",
        description: service.description || service.hero?.description || "",
        image: service.image || service.hero?.image || service.heroImage || "",
      }));
  } catch (error) {
    console.error("Error fetching services by slugs:", error);
    return [];
  }
}
