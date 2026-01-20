// Blog types for API responses

export interface BlogIntroduction {
  title: string;
  description: string;
}

export interface BlogDescriptionSection {
  title: string;
  description: string;
}

export interface Blog {
  id: string;
  slug: string;
  title: string;
  introduction: BlogIntroduction;
  descriptionSection: BlogDescriptionSection;
  publicationDate: string;
  category: string;
  readingTime: number;
  authorName: string;
  tableOfContents: string[];
  hero_image?: string;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

// BlogCard type for UI components
export interface BlogCard {
  id: string;
  image: string;
  title: string;
  category: string;
  slug: string;
}

export interface PaginatedBlogsResponse {
  data: Blog[];
  total: number;
  page: number;
  limit: number;
}

export interface BlogsApiResponse {
  success: boolean;
  data: PaginatedBlogsResponse;
  message?: string;
}
