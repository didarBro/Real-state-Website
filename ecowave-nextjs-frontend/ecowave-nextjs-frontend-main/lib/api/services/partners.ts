// Partners API functions
import { apiFetch } from "../config";
import type { Partner, PartnersApiResponse } from "@/types/api";

/**
 * Fetch partners from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getPartners(): Promise<Partner[]> {
  try {
    const response = await apiFetch<PartnersApiResponse>("partner");
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching partners from backend:", error);
    return [];
  }
}

/**
 * Fetch partners with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getPartnersCached(): Promise<Partner[]> {
  try {
    const response = await apiFetch<PartnersApiResponse>("partner", {
      // cache: "force-cache",
      // next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching partners from backend:", error);
    return [];
  }
}

