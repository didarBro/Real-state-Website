export interface ISpecializationImage {
  id?: string;
  url: string;
  title: string;
  description: string;
  order: number;
  specializationId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ISpecialization {
  id?: string;
  name: string;
  description: string;
  images: ISpecializationImage[];
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateSpecializationRequest {
  name: string;
  description: string;
  images: Omit<ISpecializationImage, 'id' | 'specializationId' | 'createdAt' | 'updatedAt'>[];
  order: number;
}

export interface IUpdateSpecializationRequest {
  name?: string;
  description?: string;
  images?: (Omit<ISpecializationImage, 'specializationId' | 'createdAt' | 'updatedAt'> & { id?: string })[];
  order?: number;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}
