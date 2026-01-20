// Company Owner Honor API functions
import { apiFetch } from "../config";
import type {
  CompanyOwnerHonor,
  CompanyOwnerHonorsApiResponse,
} from "@/types/api";

/**
 * Fetch company owner honors from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getCompanyOwnerHonors(): Promise<CompanyOwnerHonor[]> {
  try {
    const response = await apiFetch<CompanyOwnerHonorsApiResponse>(
      "company-owner/honor"
    );
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching company owner honors from backend:", error);
    return [];
  }
}

/**
 * Fetch company owner honors with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getCompanyOwnerHonorsCached(): Promise<
  CompanyOwnerHonor[]
> {
  try {
    const response = await apiFetch<CompanyOwnerHonorsApiResponse>(
      "company-owner/honor",
      {
        cache: "force-cache",
        next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
      }
    );
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    // Handle network errors gracefully - return empty array instead of crashing
    const errorMessage = error instanceof Error ? error.message : String(error);
    if (
      errorMessage.includes("NetworkError") ||
      errorMessage.includes("Cannot connect to API")
    ) {
      // Silently return empty array for network errors in production
      if (process.env.NODE_ENV === "development") {
        console.warn(
          "⚠️  Backend API not available. Using empty honors array."
        );
      }
      return [];
    }
    console.error("Error fetching company owner honors from backend:", error);
    return [];
  }
}
