export interface IAboutUsImage {
  id?: string;
  url: string;
  title: string;
  alt: string;
  order: number;
  aboutUsId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAboutUsFeature {
  id?: string;
  icon: string;
  title: string;
  description: string;
  order: number;
  aboutUsId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface IAboutUs {
  id?: string;
  heading: string;
  description: string;
  images: IAboutUsImage[];
  features: IAboutUsFeature[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateAboutUsRequest {
  heading: string;
  description: string;
  images: Omit<IAboutUsImage, 'id' | 'aboutUsId' | 'createdAt' | 'updatedAt'>[];
  features: Omit<IAboutUsFeature, 'id' | 'aboutUsId' | 'createdAt' | 'updatedAt'>[];
}

export interface IUpdateAboutUsRequest {
  heading?: string;
  description?: string;
  images?: (Omit<IAboutUsImage, 'aboutUsId' | 'createdAt' | 'updatedAt'> & { id?: string })[];
  features?: (Omit<IAboutUsFeature, 'aboutUsId' | 'createdAt' | 'updatedAt'> & { id?: string })[];
}

export interface ICreateAboutUsImageRequest {
  aboutUsId: string;
  url: string;
  title: string;
  alt: string;
  order: number;
}

export interface IUpdateAboutUsImageRequest {
  url?: string;
  title?: string;
  alt?: string;
  order?: number;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}



