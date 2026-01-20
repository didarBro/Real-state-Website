export interface IPartner {
  id?: string;
  title: string;
  image: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreatePartnerRequest {
  title: string;
  image: string;
}

export interface IUpdatePartnerRequest {
  title?: string;
  image?: string;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}














