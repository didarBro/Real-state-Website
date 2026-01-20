// Team Members API functions
import { apiFetch } from "../config";
import type { TeamMember, TeamMembersApiResponse } from "@/types/api";

/**
 * Fetch team members from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const response = await apiFetch<TeamMembersApiResponse>("team-member");
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching team members from backend:", error);
    return [];
  }
}

/**
 * Fetch team members with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getTeamMembersCached(): Promise<TeamMember[]> {
  try {
    const response = await apiFetch<TeamMembersApiResponse>("team-member", {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching team members from backend:", error);
    return [];
  }
}

