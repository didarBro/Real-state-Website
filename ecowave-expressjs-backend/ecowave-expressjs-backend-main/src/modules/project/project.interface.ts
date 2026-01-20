export interface IProjectItem {
  id?: string;
  imageUrl: string;
  title: string;
  description: string;
  order: number;
  projectId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IProject {
  id?: string;
  heading: string;
  description: string;
  projects: IProjectItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateProjectRequest {
  heading: string;
  description: string;
  projects: Omit<
    IProjectItem,
    "id" | "projectId" | "createdAt" | "updatedAt"
  >[];
}

export interface IUpdateProjectRequest {
  heading?: string;
  description?: string;
  projects?: Omit<
    IProjectItem,
    "id" | "projectId" | "createdAt" | "updatedAt"
  >[];
}

export interface ICreateProjectItemRequest {
  projectId: string;
  imageUrl: string;
  title: string;
  description: string;
  order: number;
}

export interface IUpdateProjectItemRequest {
  imageUrl?: string;
  title?: string;
  description?: string;
  order?: number;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}
