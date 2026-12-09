export interface Product {
  _id: string;
  title: {
    fa: string;
    en: string;
  };
  images: string[];
  description: {
    fa: string;
    en: string;
  };
  ratingCount: number;
  ratingAvg: number;
  isPublished: boolean;
}