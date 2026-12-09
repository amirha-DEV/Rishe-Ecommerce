import { Product } from "@/types/products";
import React from "react";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div>
      <h2>{product.title.fa}</h2>
      <p>{product.description.en}</p>
    </div>
  );
}
