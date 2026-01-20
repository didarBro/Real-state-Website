// Company Owner Honor types

export interface CompanyOwnerHonor {
  id: string;
  org: string;
  title: string;
  year: string;
  desc: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
}

export interface CompanyOwnerHonorsApiResponse {
  success: boolean;
  message: string;
  data: CompanyOwnerHonor[];
}

