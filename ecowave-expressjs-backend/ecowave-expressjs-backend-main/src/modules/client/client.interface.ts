export interface IClient {
  id?: string;
  title: string;
  description: string;
  rating: number;
  authorName: string;
  authorRole: string;
  authorImage: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateClientRequest {
  title: string;
  description: string;
  rating: number;
  authorName: string;
  authorRole: string;
  authorImage: string;
}

export interface IUpdateClientRequest {
  title?: string;
  description?: string;
  rating?: number;
  authorName?: string;
  authorRole?: string;
  authorImage?: string;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}






