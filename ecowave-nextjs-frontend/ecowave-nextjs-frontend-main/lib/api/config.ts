// Common API Configuration

/**
 * Get Backend API Base URL
 * Works for both server-side and client-side
 */
export function getApiBaseUrl(): string {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  // If the env var is missing in production, surface a loud error instead of silently
  // falling back to localhost. This prevents shipping a bundle that points to localhost.
  if (!apiUrl) {
    if (process.env.NODE_ENV === "production") {
      throw new Error(
        "Missing NEXT_PUBLIC_API_URL in production. Set it at build time."
      );
    }
    return "http://localhost:5000/api";
  }

  return apiUrl;
}

/**
 * Get Backend Base URL (without /api) for serving static files like images
 * Works for both server-side and client-side
 */
export function getBackendBaseUrl(): string {
  const apiUrl = getApiBaseUrl();
  // Remove /api from the end if present
  return apiUrl.replace(/\/api$/, "");
}

// Image URL utility has been moved to @/lib/utils/image
// Import getImageUrl from "@/lib/utils/image" instead

// Cache options type
export type CacheOption =
  | "default"
  | "no-store"
  | "reload"
  | "no-cache"
  | "force-cache"
  | "only-if-cached";

// Extended fetch options with Next.js cache support
export interface ApiFetchOptions extends RequestInit {
  cache?: CacheOption;
  next?: {
    revalidate?: number | false;
    tags?: string[];
  };
}

/**
 * Common fetch function with error handling
 * @param endpoint - API endpoint (e.g., "services" or "/services")
 * @param options - Fetch options including cache configuration
 * @param defaultCache - Default cache strategy (default: "no-store")
 */
export async function apiFetch<T>(
  endpoint: string,
  options?: ApiFetchOptions,
  defaultCache: CacheOption = "no-store"
): Promise<T> {
  const baseUrl = getApiBaseUrl();
  const url = `${baseUrl}${
    endpoint.startsWith("/") ? endpoint : `/${endpoint}`
  }`;

  try {
    // Use cache from options, or defaultCache, or "no-store"
    const cacheStrategy = options?.cache ?? defaultCache;

    // Add timeout to prevent hanging requests (5 seconds)
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000);

    try {
      const response = await fetch(url, {
        ...options,
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          // Add authentication headers if needed
          // "Authorization": `Bearer ${token}`,
          ...options?.headers,
        },
        cache: cacheStrategy,
        // Next.js specific cache options
        ...(options?.next && { next: options.next }),
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        // throw new Error(`API Error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      return data;
    } catch (fetchError) {
      clearTimeout(timeoutId);
      throw fetchError;
    }
  } catch (error) {
    // Enhanced error logging with more context
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error";
    const isNetworkError =
      errorMessage.includes("fetch failed") ||
      errorMessage.includes("ECONNREFUSED") ||
      errorMessage.includes("Failed to fetch") ||
      errorMessage.includes("aborted") ||
      (error instanceof Error && error.name === "AbortError");

    if (isNetworkError) {
      // Create a custom error that can be caught gracefully
      const networkError = new Error(
        `NetworkError: Cannot connect to API at ${baseUrl}`
      );
      networkError.name = "NetworkError";
      // Only log in development mode to avoid noise in production
      if (process.env.NODE_ENV === "development") {
        console.warn(
          `⚠️  Backend API not available at ${baseUrl}\n` +
            `   The page will use fallback data. To connect to the backend:\n` +
            `   1. Start the backend server: cd ecowave-expressjs-backend && npm run dev\n` +
            `   2. Or set environment variable: NEXT_PUBLIC_API_URL=your-backend-url`
        );
      }
      throw networkError;
    }

    console.error(`Error fetching ${endpoint} from ${url}:`, error);
    throw error;
  }
}
