/**
 * Centralized query keys for TanStack Query
 * This helps avoid typos and ensures consistency across the app
 */

export const queryKeys = {
  // Tours
  tours: ["tours"] as const,
  tour: (id: string) => ["tours", id] as const,
  tourCategories: ["tourCategories"] as const,

  // Packages
  packages: ["packages"] as const,
  package: (id: string) => ["packages", id] as const,

  // Products
  products: ["products"] as const,
  product: (id: string) => ["products", id] as const,

  // Gallery
  gallery: ["gallery"] as const,
  publicGallery: ["publicGallery"] as const,

  // Blog
  blogs: ["blogs"] as const,
  blog: (id: string) => ["blogs", id] as const,

  // Reviews
  reviews: ["reviews"] as const,

  // FAQ
  faqs: ["faqs"] as const,

  // Banners
  banners: ["banners"] as const,

  // Company Info
  companyInfo: ["companyInfo"] as const,

  // Team
  team: ["team"] as const,

  // Leadership
  leadership: ["leadership"] as const,

  // Visa Types
  visaTypes: ["visaTypes"] as const,
  visaType: (id: string) => ["visaTypes", id] as const,

  // Countries
  countries: ["countries"] as const,

  // Policies
  policies: ["policies"] as const,
  policy: (id: string) => ["policies", id] as const,
} as const;
