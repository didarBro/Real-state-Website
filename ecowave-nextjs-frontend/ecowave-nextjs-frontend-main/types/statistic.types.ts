// Backend API types for Statistics/Projects
export interface Statistic {
  id?: string;
  title: string;
  projectNumbers: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface StatisticsApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: Statistic[];
}

