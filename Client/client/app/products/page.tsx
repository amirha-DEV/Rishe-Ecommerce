"use client";
import React, { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { Product } from "@/types/products";



export default function products() {
  const apiUrl: string | undefined = process.env.NEXT_PUBLIC_BASE_URL;
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`${apiUrl}products`);

        const data = await res.json();
        setProducts(data.data);
      } catch (error) {
        console.log(error);
      }
    })();
  }, []);

  const items = products.map((item) => (
    <ProductCard key={item._id} product={item} />
  ));

  return (
    <div>
      <h2>products</h2>
      <div>{items}</div>
    </div>
  );
}
