// Portfolio types for API responses

export interface IBeforeImage {
  id?: string;
  url: string;
}

export interface IAfterImage {
  id?: string;
  url: string;
}

export interface IImagePair {
  id?: string;
  beforeImage: IBeforeImage;
  afterImage: IAfterImage;
}

export interface IVideo {
  videoUrl: string;
  thumbnail_url: string;
}

export interface ITestimonial {
  title: string;
  description: string;
  videos: IVideo[];
}

export interface IKeyFeature {
  title: string;
  bulletPoints: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  slug: string;
  type: string; // Stores slug
  projectType?: string;
  description: string;
  location: string;
  hero_image: string;
  year: string;
  area: string;
  client: string;
  projectOverview: string;
  keyFeatures: IKeyFeature[] | string[]; // Support both old (string[]) and new (IKeyFeature[]) formats
  duration?: string;
  feature?: boolean;
  images: IImagePair[];
  testimonial: ITestimonial;
  createdAt?: string;
  updatedAt?: string;
}

export interface FeaturedProjectsApiResponse {
  success: boolean;
  data: PortfolioProject[];
  message?: string;
}
