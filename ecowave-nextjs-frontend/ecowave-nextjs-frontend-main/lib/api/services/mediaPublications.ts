// Media Publications API functions
import { apiFetch } from "../config";
import { getImageUrl } from "@/lib/utils/image";

export interface MediaPublication {
  id: string;
  org: string;
  title: string;
  date: string;
  link: string;
  img: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaPublicationsApiResponse {
  success: boolean;
  message: string;
  data: {
    data: MediaPublication[];
    total: number;
    page: number;
    limit: number;
  };
}

/**
 * Fetch media publications from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getMediaPublications(): Promise<MediaPublication[]> {
  try {
    const response = await apiFetch<MediaPublicationsApiResponse>(
      "media-publications"
    );
    if (response.success && response.data?.data && Array.isArray(response.data.data)) {
      // Map image URLs to full URLs
      return response.data.data.map((item) => ({
        ...item,
        img: item.img ? getImageUrl(item.img) : "",
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching media publications from backend:", error);
    return [];
  }
}

/**
 * Fetch media publications with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getMediaPublicationsCached(): Promise<MediaPublication[]> {
  try {
    const response = await apiFetch<MediaPublicationsApiResponse>(
      "media-publications",
      {
        cache: "force-cache",
        next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      }
    );
    if (response.success && response.data?.data && Array.isArray(response.data.data)) {
      // Map image URLs to full URLs
      return response.data.data.map((item) => ({
        ...item,
        img: item.img ? getImageUrl(item.img) : "",
      }));
    }
    return [];
  } catch (error) {
    console.error("Error fetching media publications from backend:", error);
    return [];
  }
}

