// Export all API utilities
export {
  getApiBaseUrl,
  apiFetch,
  getBackendBaseUrl,
} from "./config";
export type { CacheOption, ApiFetchOptions } from "./config";

// Export image utilities
export { getImageUrl } from "@/lib/utils/image";

// Re-export all service functions from services
export * from "./services";

// Re-export types from types folder for convenience
export type {
  // Client/Testimonial types
  Client,
  ClientsApiResponse,
  Testimonial,
  // TeamMember types
  TeamMember,
  TeamMembersApiResponse,
  // Partner types
  Partner,
  PartnersApiResponse,
  // Service types
  ServiceHero,
  ServiceHeroData,
  ServicesHeroApiResponse,
  ServiceDetail,
  ServiceDetailApiResponse,
  // Statistic types
  Statistic,
  StatisticsApiResponse,
  // ContactInfo types
  ContactInfo,
  ContactInfoApiResponse,
  ContactFormData,
  ContactFormApiResponse,
  // Portfolio types
  PortfolioProject,
  FeaturedProjectsApiResponse,
  // Blog types
  Blog,
  BlogsApiResponse,
  PaginatedBlogsResponse,
} from "@/types/api";
