import { getApiBaseUrl } from "@/lib/api/config";

/**
 * Get full image URL from backend relative path
 * @param imagePath - Relative path from backend (e.g., "/uploads/client/image.png" or "/uploads/portfolio/WhatsApp Image 2025-11-04 at 11.06.30-1766988887164-787690593.jpeg")
 * @returns Full URL to the image
 */
export function getImageUrl(imagePath: string): string {
  if (!imagePath) return "";

  // If it's already a full URL, return as is
  if (imagePath.startsWith("http://") || imagePath.startsWith("https://")) {
    return imagePath;
  }

  // Normalize the path: ensure it starts with /
  const normalizedPath = imagePath.startsWith("/")
    ? imagePath
    : `/${imagePath}`;

  // Split the path into segments for proper encoding
  // We need to encode each segment separately to preserve slashes
  const pathSegments = normalizedPath.split("/");
  const encodedSegments = pathSegments.map((segment, index) => {
    // Don't encode the first empty segment (from leading slash)
    if (index === 0 && segment === "") return "";
    // Encode each segment to handle spaces and special characters
    return encodeURIComponent(segment);
  });

  // Join segments back with slashes
  const encodedPath = encodedSegments.join("/");

  // Use API base URL (which includes /api) for images
  const apiBaseUrl = getApiBaseUrl();
  const finalUrl = `${process.env.NEXT_PUBLIC_IMG_API_URL}${encodedPath}`;
  return finalUrl;
}

/**
 * Determine if an image should be unoptimized based on environment and URL
 * @param imageUrl - Full image URL
 * @returns true if image should be unoptimized (localhost in development or external URLs), false otherwise
 */
export function shouldUnoptimizeImage(imageUrl: string): boolean {
  if (!imageUrl) return false;

  // Unoptimize localhost images in development
  if (
    process.env.NODE_ENV === "development" &&
    (imageUrl.includes("localhost") || imageUrl.includes("127.0.0.1"))
  ) {
    return true;
  }

  // Unoptimize external URLs (like cdn.simpleicons.org) to avoid Next.js optimization issues
  if (imageUrl.startsWith("http://") || imageUrl.startsWith("https://")) {
    // Check if it's an external domain (not our backend)
    const backendBaseUrl =
      process.env.NEXT_PUBLIC_IMG_API_URL || "http://localhost:5000";
    if (!imageUrl.startsWith(backendBaseUrl)) {
      return true;
    }
  }

  return false;
}
