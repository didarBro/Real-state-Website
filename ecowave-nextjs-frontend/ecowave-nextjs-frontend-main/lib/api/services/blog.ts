// Blog API functions
import { apiFetch } from "../config";
import { getImageUrl } from "@/lib/utils/image";
import type {
  Blog,
  PaginatedBlogsResponse,
  BlogsApiResponse,
} from "@/types/blog.types";

export interface GetBlogsOptions {
  category?: string;
  isPublished?: boolean;
  search?: string;
  page?: number;
  limit?: number;
}

/**
 * Fetch blogs from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getBlogs(options?: GetBlogsOptions): Promise<Blog[]> {
  try {
    const queryParams = new URLSearchParams();

    if (options?.category) {
      queryParams.append("category", options.category);
    }
    if (options?.isPublished !== undefined) {
      queryParams.append("isPublished", String(options.isPublished));
    }
    if (options?.search) {
      queryParams.append("search", options.search);
    }
    if (options?.page) {
      queryParams.append("page", String(options.page));
    }
    if (options?.limit) {
      queryParams.append("limit", String(options.limit));
    }

    const queryString = queryParams.toString();
    const endpoint = queryString ? `blog?${queryString}` : "blog";

    const response = await apiFetch<BlogsApiResponse>(endpoint);

    if (
      response.success &&
      response.data &&
      Array.isArray(response.data.data)
    ) {
      // Map hero_image to full URL if it exists
      return response.data.data.map((blog) => ({
        ...blog,
        hero_image: blog.hero_image ? getImageUrl(blog.hero_image) : undefined,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching blogs from backend:", error);
    return [];
  }
}

/**
 * Fetch blogs with pagination info from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getBlogsWithPagination(
  options?: GetBlogsOptions
): Promise<PaginatedBlogsResponse | null> {
  try {
    const queryParams = new URLSearchParams();

    if (options?.category) {
      queryParams.append("category", options.category);
    }
    if (options?.isPublished !== undefined) {
      queryParams.append("isPublished", String(options.isPublished));
    }
    if (options?.search) {
      queryParams.append("search", options.search);
    }
    if (options?.page) {
      queryParams.append("page", String(options.page));
    }
    if (options?.limit) {
      queryParams.append("limit", String(options.limit));
    }

    const queryString = queryParams.toString();
    const endpoint = queryString ? `blog?${queryString}` : "blog";

    const response = await apiFetch<BlogsApiResponse>(endpoint);

    if (response.success && response.data) {
      // Map hero_image to full URL for all blogs
      return {
        ...response.data,
        data: response.data.data.map((blog) => ({
          ...blog,
          hero_image: blog.hero_image
            ? getImageUrl(blog.hero_image)
            : undefined,
        })),
      };
    }
    return null;
  } catch (error) {
    console.error("Error fetching blogs with pagination from backend:", error);
    return null;
  }
}

/**
 * Fetch blogs with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getBlogsCached(
  options?: GetBlogsOptions
): Promise<Blog[]> {
  try {
    const queryParams = new URLSearchParams();

    if (options?.category) {
      queryParams.append("category", options.category);
    }
    if (options?.isPublished !== undefined) {
      queryParams.append("isPublished", String(options.isPublished));
    }
    if (options?.search) {
      queryParams.append("search", options.search);
    }
    if (options?.page) {
      queryParams.append("page", String(options.page));
    }
    if (options?.limit) {
      queryParams.append("limit", String(options.limit));
    }

    const queryString = queryParams.toString();
    const endpoint = queryString ? `blog?${queryString}` : "blog";

    const response = await apiFetch<BlogsApiResponse>(endpoint, {
      // cache: "force-cache",
      // next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });

    if (
      response.success &&
      response.data &&
      Array.isArray(response.data.data)
    ) {
      // Map hero_image to full URL if it exists
      return response.data.data.map((blog) => ({
        ...blog,
        hero_image: blog.hero_image ? getImageUrl(blog.hero_image) : undefined,
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching blogs from backend:", error);
    return [];
  }
}

/**
 * Fetch blog by slug from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  try {
    const response = await apiFetch<{
      success: boolean;
      data: Blog;
      message?: string;
    }>(`blog/${slug}`);

    if (response.success && response.data) {
      return {
        ...response.data,
        hero_image: response.data.hero_image
          ? getImageUrl(response.data.hero_image)
          : undefined,
      };
    }
    return null;
  } catch (error) {
    console.error(`Error fetching blog by slug (${slug}) from backend:`, error);
    return null;
  }
}

/**
 * Fetch blog by slug with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getBlogBySlugCached(slug: string): Promise<Blog | null> {
  try {
    const cleanSlug = slug.trim();
    const endpoint = `blog/${cleanSlug}`;

    const response = await apiFetch<{
      success: boolean;
      data: Blog;
      message?: string;
    }>(endpoint, {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });

    if (response.success && response.data) {
      return {
        ...response.data,
        hero_image: response.data.hero_image
          ? getImageUrl(response.data.hero_image)
          : undefined,
      };
    }

    return null;
  } catch (error) {
    console.error(`Error fetching blog by slug (${slug}) from backend:`, error);
    return null;
  }
}
