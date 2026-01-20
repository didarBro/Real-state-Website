export interface IProject {
  id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
}

export interface IDesignPatternItem {
  title: string;
  description: string;
  duration: string; // e.g., "1 week" or "1 month"
}

export interface IDesignPattern {
  images: string[]; // 2 images
  clientCount: number;
  patterns: IDesignPatternItem[];
}

export interface IStatsItem {
  count?: number;
  percentage?: number;
  label: string;
  suffix: string; // e.g., "+", "%"
}

export interface IStats {
  interiorProjects: IStatsItem;
  designAwards: IStatsItem;
  clientSatisfaction: IStatsItem;
}

export interface IPhilosophy {
  sectionLabel: string;
  title: string;
  description: string;
}

export interface IHero {
  title: string;
  description: string;
  image: string;
}

export interface IInteriorDesignService {
  slug: string;
  hero: IHero;
  philosophy: IPhilosophy;
  stats: IStats;
  projects: IProject[];
  designPattern: IDesignPattern;
  serviceSlugs: string[];
  feature?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}
