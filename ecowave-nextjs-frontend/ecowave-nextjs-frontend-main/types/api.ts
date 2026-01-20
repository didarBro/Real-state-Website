// Common API types - Re-export all domain-specific types for easy access
// All types are organized in separate files but can be imported from here for convenience

// Re-export Client/Testimonial types
export type { Client, ClientsApiResponse, Testimonial } from "./client.types";

// Re-export TeamMember types
export type { TeamMember, TeamMembersApiResponse } from "./teamMember.types";

// Re-export Partner types
export type { Partner, PartnersApiResponse } from "./partner.types";

// Re-export Service types
export type {
  ServiceHero,
  ServiceHeroData,
  ServicesHeroApiResponse,
  ServiceDetail,
  ServiceDetailApiResponse,
} from "./service.types";

// Re-export Statistic types
export type { Statistic, StatisticsApiResponse } from "./statistic.types";

// Re-export ContactInfo types
export type {
  ContactInfo,
  ContactInfoApiResponse,
  ContactFormData,
  ContactFormApiResponse,
} from "./contactInfo.types";

// Re-export Portfolio types
export type {
  PortfolioProject,
  FeaturedProjectsApiResponse,
} from "./portfolio.types";

// Re-export Blog types
export type {
  Blog,
  BlogIntroduction,
  BlogDescriptionSection,
  PaginatedBlogsResponse,
  BlogsApiResponse,
} from "./blog.types";

// Re-export Company Owner Honor types
export type {
  CompanyOwnerHonor,
  CompanyOwnerHonorsApiResponse,
} from "./companyOwnerHonor.types";