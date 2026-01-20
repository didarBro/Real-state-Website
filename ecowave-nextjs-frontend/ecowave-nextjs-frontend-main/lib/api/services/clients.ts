// Clients/Testimonials API functions
import { apiFetch } from "../config";
import type { Client, ClientsApiResponse } from "@/types/api";

/**
 * Fetch clients/testimonials from backend API
 * Cache: "no-store" (default) - Always fetch fresh data
 */
export async function getClients(): Promise<Client[]> {
  try {
    const response = await apiFetch<ClientsApiResponse>("client");
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching clients from backend:", error);
    return [];
  }
}

/**
 * Fetch clients with Next.js caching (1 hour revalidation)
 * Use this in Server Components for better performance
 */
export async function getClientsCached(): Promise<Client[]> {
  try {
    const response = await apiFetch<ClientsApiResponse>("client", {
      cache: "force-cache",
      next: { revalidate: 3600 }, // Revalidate every 1 hour (3600 seconds)
    });
    if (response.success && Array.isArray(response.data)) {
      return response.data;
    }
    return [];
  } catch (error) {
    console.error("Error fetching clients from backend:", error);
    return [];
  }
}

