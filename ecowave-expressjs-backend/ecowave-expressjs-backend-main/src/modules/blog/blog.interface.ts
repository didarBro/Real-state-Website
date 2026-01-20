export interface IBlogIntroduction {
  title: string;
  description: string;
}

export interface IBlogDescriptionSection {
  title: string;
  description: string;
}

export interface IBlog {
  id?: string;
  slug: string;
  title: string;
  introduction: IBlogIntroduction;
  descriptionSection: IBlogDescriptionSection;
  publicationDate: string;
  category: string;
  readingTime: number;
  authorName: string;
  tableOfContents: string[];
  hero_image?: string;
  isPublished: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateBlogRequest {
  slug: string;
  title: string;
  introduction: IBlogIntroduction;
  descriptionSection: IBlogDescriptionSection;
  /**
   * ISO date string or Date when creating the blog
   */
  publicationDate: string | Date;
  category: string;
  readingTime: number;
  authorName: string;
  tableOfContents?: string[];
  hero_image?: string;
  isPublished?: boolean;
}

export interface IUpdateBlogRequest {
  title?: string;
  introduction?: Partial<IBlogIntroduction>;
  descriptionSection?: Partial<IBlogDescriptionSection>;
  publicationDate?: string | Date;
  category?: string;
  readingTime?: number;
  authorName?: string;
  tableOfContents?: string[];
  hero_image?: string;
  isPublished?: boolean;
}

export interface IGetAllBlogsFilter {
  category?: string;
  isPublished?: boolean;
  search?: string;
}

export interface IPaginationOptions {
  page?: number;
  limit?: number;
}

export interface IPaginatedBlogsResponse {
  data: IBlog[];
  total: number;
  page: number;
  limit: number;
}

export interface IDeleteResponse {
  message: string;
  deletedId: string;
}
