export interface IMediaPublication {
  id?: string;
  org: string;
  title: string;
  date: string;
  link: string;
  img?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateMediaPublicationRequest {
  org: string;
  title: string;
  date: string;
  link: string;
  img?: string;
}

export interface IUpdateMediaPublicationRequest {
  org?: string;
  title?: string;
  date?: string;
  link?: string;
  img?: string;
}

export interface IGetAllMediaPublicationsFilter {
  search?: string;
  org?: string;
}

export interface IPaginationOptions {
  page?: number;
  limit?: number;
}

export interface IPaginatedMediaPublicationsResponse {
  data: IMediaPublication[];
  total: number;
  page: number;
  limit: number;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}



