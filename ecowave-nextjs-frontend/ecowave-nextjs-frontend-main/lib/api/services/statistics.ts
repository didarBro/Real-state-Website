// Statistics API functions
import { apiFetch } from "../config";
import type { Statistic, StatisticsApiResponse } from "@/types/api";

/**
 * Fetch statistics/projects from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getStatistics(): Promise<Statistic[]> {
  try {
    const response = await apiFetch<StatisticsApiResponse>("statistic/project");
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching statistics from backend:", error);
    return [];
  }
}

/**
 * Fetch statistics/projects with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getStatisticsCached(): Promise<Statistic[]> {
  try {
    const response = await apiFetch<StatisticsApiResponse>(
      "statistic/project",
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
    console.error("Error fetching statistics from backend:", error);
    return [];
  }
}

