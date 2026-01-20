export interface IExperience {
  id?: string;
  title: string;
  experienceYear: number;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IProject {
  id?: string;
  title: string;
  projectNumbers: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IFollower {
  id?: string;
  title: string;
  followersNumbers: number;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAward {
  id?: string;
  title: string;
  awardNumbers: number;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateExperienceRequest {
  title: string;
  experienceYear: number;
  image: string;
}

export interface ICreateProjectRequest {
  title: string;
  projectNumbers: string;
  image: string;
}

export interface ICreateFollowerRequest {
  title: string;
  followersNumbers: number;
  image: string;
}

export interface ICreateAwardRequest {
  title: string;
  awardNumbers: number;
  image: string;
}

export interface IUpdateExperienceRequest {
  title?: string;
  experienceYear?: number;
  image?: string;
}

export interface IUpdateProjectRequest {
  title?: string;
  projectNumbers?: string;
  image?: string;
}

export interface IUpdateFollowerRequest {
  title?: string;
  followersNumbers?: number;
  image?: string;
}

export interface IUpdateAwardRequest {
  title?: string;
  awardNumbers?: number;
  image?: string;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}




