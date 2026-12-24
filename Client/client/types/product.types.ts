export interface HomeProduct {
  _id: string;
  title: string;
  description: string;
  images: string[];
  price: number;
  discount: number;
  ratingAvg: number;
  ratingCount: number;
  category: string;
  isPublished: boolean;
}