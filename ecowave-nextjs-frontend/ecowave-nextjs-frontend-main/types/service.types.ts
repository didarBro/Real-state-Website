// Backend API types for Services
export interface ServiceHero {
  title: string;
  description: string;
  image: string;
}

export interface ServiceHeroData {
  slug: string;
  hero: ServiceHero;
}

export interface ServicesHeroApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ServiceHeroData[];
}

// Service Detail types for individual service page
export interface ServiceDetail {
  slug: string;
  title: string;
  description: string;
  content?: string;
  image?: string;
  // Hero section data
  hero?: {
    subtitle?: string;
    title: string;
    description: string;
    buttonText?: string;
    buttonHref?: string;
    image?: string;
  };
  subtitle?: string;
  heroImage?: string;
  buttonText?: string;
  buttonHref?: string;
  // CompleteService section data
  stats?: Array<{
    number: string;
    label: string;
  }>;
  completeServiceTitle?: string;
  completeServiceDescription?: string;
  // ProjectShowCase section data
  projects?: Array<{
    id: string;
    title: string;
    description: string;
    image: string;
  }>;
  philosophy?: {
    sectionLabel: string;
    title: string;
    description: string;
  };
  // DesignProcess section data (optional, can use default)
  designPattern?: {
    title?: string;
    description?: string;
    patterns?: Array<{
      title: string;
      description: string;
      duration?: string;
    }>;
    images?: string[];
    clientCount?: number;
  };
  // ServiceBanner section data
  bannerTitle?: string;
  bannerDescription?: string;
  bannerImage?: string;
  // OtherServices section data
  serviceSlugs?: string[];
}

export interface ServiceDetailApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ServiceDetail;
}
