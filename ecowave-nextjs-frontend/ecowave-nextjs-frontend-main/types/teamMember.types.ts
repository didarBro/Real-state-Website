// Team Member related types

// Backend API types
export interface TeamMember {
  id: string;
  employeeName: string;
  designation: string;
  image: string;
  shortDescription?: string;
  facebook?: string;
  linkedin?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface TeamMembersApiResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: TeamMember[];
}
