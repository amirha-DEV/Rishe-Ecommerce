import type { HomeProduct } from "@/types/product.types";

const productImages = [
  "/images/categories/furniture.png",
  "/images/categories/home-objects.png",
  "/images/categories/artisan-editions.png",
];

export const featuredProducts: HomeProduct[] = [
  {
    _id: "product-1",
    title: "Walnut Side Table",
    description: "A timeless side table crafted from natural walnut wood.",
    images: productImages,
    price: 220,
    discount: 18,
    ratingAvg: 4.8,
    ratingCount: 24,
    category: "Furniture",
    isPublished: true,
  },
  {
    _id: "product-2",
    title: "Minimal Wooden Chair",
    description: "A simple chair inspired by natural forms and materials.",
    images: productImages,
    price: 180,
    discount: 10,
    ratingAvg: 4.9,
    ratingCount: 36,
    category: "Furniture",
    isPublished: true,
  },
  {
    _id: "product-3",
    title: "Oak Wall Shelf",
    description: "A handcrafted oak shelf for your everyday essentials.",
    images: productImages,
    price: 140,
    discount: 15,
    ratingAvg: 4.7,
    ratingCount: 18,
    category: "Home Objects",
    isPublished: true,
  },
  {
    _id: "product-4",
    title: "Wooden Table Lamp",
    description: "A warm wooden lamp designed for calm interiors.",
    images: productImages,
    price: 160,
    discount: 0,
    ratingAvg: 4.6,
    ratingCount: 12,
    category: "Home Objects",
    isPublished: true,
  },
];
