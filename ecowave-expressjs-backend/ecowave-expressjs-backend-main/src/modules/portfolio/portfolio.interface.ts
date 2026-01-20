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
  beforeImage?: IBeforeImage;
  afterImage: IAfterImage;
}

export interface IKeyFeature {
  title: string;
  bulletPoints: string[];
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

export interface IProject {
  id?: string;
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
  keyFeatures: IKeyFeature[];
  duration?: string;
  feature?: boolean;
  images: IImagePair[];
  testimonial: ITestimonial;
  createdAt?: string;
  updatedAt?: string;
}

export interface IProjectListItem {
  id: string;
  title: string;
  location: string;
  duration?: string;
  description: string;
  type: string;
  projectType?: string;
  image: string;
}

export interface IPagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface IProjectListResponse {
  projects: IProjectListItem[];
  total: number; // Total count of projects matching the filter
  pagination: IPagination;
  filters?: {
    availableTypes: Array<{ name: string; count: number }>;
    selectedType?: string;
    selectedTypeSlug?: string;
  };
  filter?: {
    type: string;
    count: number;
  };
}

export interface IProjectType {
  name: string;
  count: number;
}

export interface IGetTypeInfoRequest {
  type: string;
}

export interface IGetTypeInfoResponse {
  type: IProjectType;
  isValid: boolean;
}

export interface ICreateProjectRequest {
  title: string;
  type: string; // User-provided type name (will be slugified)
  projectType?: string;
  description: string;
  location: string;
  hero_image: string;
  year: string;
  area: string;
  client: string;
  projectOverview: string;
  keyFeatures: IKeyFeature[];
  duration?: string;
  feature?: boolean;
  images: Omit<IImagePair, "id">[];
  testimonial: ITestimonial;
}

export interface IUpdateProjectRequest {
  title?: string;
  type?: string; // User-provided type name (will be slugified)
  projectType?: string;
  description?: string;
  location?: string;
  hero_image?: string;
  year?: string;
  area?: string;
  client?: string;
  projectOverview?: string;
  keyFeatures?: IKeyFeature[];
  duration?: string;
  feature?: boolean;
  images?: Omit<IImagePair, "id">[];
  testimonial?: ITestimonial;
}

export interface IDeleteResponse {
  message: string;
}

export interface IProjectBasicInfo {
  id: string;
  title: string;
  type: string;
  projectType?: string;
  description: string;
  location: string;
  hero_image: string;
  year: string;
  area: string;
  client: string;
}

export interface IProjectBeforeImages {
  images: IImagePair[];
}

export interface IProjectOverview {
  projectOverview: string;
  keyFeatures: IKeyFeature[];
}

export interface IProjectTypeItem {
  id: string;
  name: string;
  slug: string;
}

export interface IProjectTypesResponse {
  types: IProjectTypeItem[];
  total: number;
}
