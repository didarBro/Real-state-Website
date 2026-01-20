// Backend API types
export interface Client {
  id: string;
  title: string;
  description: string;
  rating: number;
  authorName: string;
  authorRole: string;
  authorImage: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ClientsApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: Client[];
}

// Frontend component types (mapped from Client for UI usage)
export interface Testimonial {
  id: string | number;
  rating: number;
  headline: string;
  text: string;
  name: string;
  title: string;
  image: string;
}
