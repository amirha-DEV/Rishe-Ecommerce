"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Heart,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import type { HomeProduct } from "@/types/product.types";
import { calculateDiscountedPrice } from "./product.utils";

interface ProductCardProps {
  product: HomeProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);

  const swiperRef = useRef<SwiperType | null>(null);

  const discountedPrice = calculateDiscountedPrice(
    product.price,
    product.discount,
  );

  const hasDiscount = product.discount > 0;
  const hasMultipleImages = product.images.length > 1;

  const handleAddToWishlist = () => {
    setIsFavorite((prev) => !prev);
  };

  const handleAddToCart = () => {
    console.log("Added to cart:", product._id);
  };

  return (
    <article className="group min-w-0">
      {/* Product Image */}
      <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-[#e8e0d4]">
        {/* Product Images Slider */}
        <Swiper
          modules={[Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          onSlideChange={(swiper) => {
            setActiveImage(swiper.realIndex);
          }}
          loop={hasMultipleImages}
          autoplay={
            hasMultipleImages
              ? {
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: true,
                }
              : false
          }
          speed={800}
          className="h-full w-full"
        >
          {product.images.map((image, index) => (
            <SwiperSlide key={`${product._id}-${index}`}>
              <Link
                href={`/products/${product._id}`}
                className="relative block h-full w-full"
                aria-label={`View ${product.title}`}
              >
                <Image
                  src={image}
                  alt={`${product.title} - image ${index + 1}`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </Link>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Discount Badge */}
        {hasDiscount && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-[#63745b] px-3 py-1.5 text-[10px] font-medium text-white">
            {product.discount}% OFF
          </span>
        )}

        {/* Wishlist Button */}
        <button
          type="button"
          onClick={handleAddToWishlist}
          aria-label={isFavorite ? "Remove from wishlist" : "Add to wishlist"}
          className="absolute right-3 top-3 z-20 flex h-9 w-9 items-center justify-center rounded-full border border-white/60 bg-[#faf8f2]/90 text-[#514a40] backdrop-blur-md transition-all duration-300 hover:bg-white"
        >
          <Heart
            size={17}
            strokeWidth={1.7}
            className={isFavorite ? "fill-[#8b5549] text-[#8b5549]" : ""}
          />
        </button>

        {/* Image Navigation */}
        {hasMultipleImages && (
          <>
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf8f2]/90 text-[#514a40] opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white group-hover:opacity-100"
            >
              <ChevronLeft size={17} />
            </button>

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next image"
              className="absolute right-3 top-1/2 z-20 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full bg-[#faf8f2]/90 text-[#514a40] opacity-0 shadow-sm backdrop-blur-md transition-all duration-300 hover:bg-white group-hover:opacity-100"
            >
              <ChevronRight size={17} />
            </button>
          </>
        )}

        {/* Image Indicators */}
        {hasMultipleImages && (
          <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5">
            {product.images.map((image, index) => (
              <button
                key={`${product._id}-indicator-${index}`}
                type="button"
                onClick={() => swiperRef.current?.slideToLoop(index)}
                aria-label={`Show image ${index + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  activeImage === index ? "w-5 bg-white" : "w-1.5 bg-white/60"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="pt-4">
        {/* Category & Rating */}
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="text-[10px] uppercase tracking-[1.5px] text-[#9b907e]">
            {product.category}
          </span>

          <div className="flex shrink-0 items-center gap-1 text-[#8d7650]">
            <Star size={12} fill="currentColor" strokeWidth={1} />

            <span className="text-[10px] font-medium text-[#514a40]">
              {product.ratingAvg.toFixed(1)}
            </span>

            <span className="text-[9px] text-[#9b907e]">
              ({product.ratingCount})
            </span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/products/${product._id}`}>
          <h3 className="font-serif text-[18px] text-[#332b23] transition-colors duration-300 hover:text-[#63745b]">
            {product.title}
          </h3>
        </Link>

        {/* Description */}
        <p className="mt-1 line-clamp-2 min-h-[36px] text-[11px] leading-[18px] text-[#898174]">
          {product.description}
        </p>

        {/* Price */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-[17px] font-medium text-[#332b23]">
            ${discountedPrice.toLocaleString("en-US")}
          </span>

          {hasDiscount && (
            <span className="text-[12px] text-[#a69a85] line-through">
              ${product.price.toLocaleString("en-US")}
            </span>
          )}
        </div>

        {/* Add to Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#514638] bg-[#514638] px-4 py-3 text-[11px] font-medium text-white transition-all duration-300 hover:border-[#63745b] hover:bg-[#63745b]"
        >
          <ShoppingBag size={15} strokeWidth={1.7} />
          Add to cart
        </button>
      </div>
    </article>
  );
}
