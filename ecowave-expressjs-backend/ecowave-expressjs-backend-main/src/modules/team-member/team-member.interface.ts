export interface ITeamMember {
  id?: string;
  employeeName: string;
  designation: string;
  image: string;
  shortDescription?: string;
  facebook?: string;
  linkedin?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateTeamMemberRequest {
  employeeName: string;
  designation: string;
  image: string;
  shortDescription?: string;
  facebook?: string;
  linkedin?: string;
}

export interface IUpdateTeamMemberRequest {
  employeeName?: string;
  designation?: string;
  image?: string;
  shortDescription?: string;
  facebook?: string;
  linkedin?: string;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}





