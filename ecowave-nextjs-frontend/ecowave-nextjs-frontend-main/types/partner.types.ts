// Backend API types
export interface Partner {
  id: string;
  title: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface PartnersApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: Partner[];
}

