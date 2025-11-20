export enum AppTab {
  RESEARCH = 'research',
  COPYWRITING = 'copywriting',
  IMAGES = 'images',
  VIDEO = 'video'
}

export interface ResearchResult {
  productName: string;
  trendScore: number;
  targetAudience: string;
  pricePoint: string;
  reasonToBuy: string;
}

export interface MarketingCopy {
  title: string;
  seoDescription: string;
  features: string[];
  adHooks: string[];
}

export interface GeneratedImage {
  url: string;
  prompt: string;
}

export interface GeneratedVideo {
  url: string;
  prompt: string;
}
