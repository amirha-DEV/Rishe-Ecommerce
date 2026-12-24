"use client";

import { useRef, useState } from "react";
import Link from "next/link";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";

import "swiper/css";

import { heroSlides } from "./hero.data";

export default function HeroSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);

  if (heroSlides.length === 0) return null;

  const activeSlide = heroSlides[activeIndex];

  const goToSlide = (index: number) => {
    swiperRef.current?.slideToLoop(index);
  };

  return (
    <section className="w-full bg-[#f5f0e7] px-5 pb-24 pt-4 text-[#29231d]">
      <div className="mx-auto grid max-w-[1090px] grid-cols-1 items-center gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        {/* Image Slider */}
        <div className="relative min-w-0">
          <Swiper
            modules={[Autoplay]}
            className="!h-[420px] overflow-hidden !rounded-[20px] sm:!h-[480px] lg:!h-[545px]"
            loop={heroSlides.length > 1}
            autoplay={
              heroSlides.length > 1
                ? {
                    delay: 5000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                  }
                : false
            }
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
          >
            {heroSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <img
                  src={slide.image}
                  alt={slide.title}
                  className="h-full w-full object-cover"
                />
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Image Badge */}
          <div className="absolute -bottom-5 right-[-15px] z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full bg-[#faf8f1] text-center shadow-sm sm:-right-12 sm:h-28 sm:w-28">
            <span className="font-serif text-xl">100%</span>

            <small className="mt-1 max-w-[75px] text-[9px] leading-tight text-[#777066]">
              {activeSlide.badge.replace("100% ", "")}
            </small>
          </div>

          {/* Image Pagination */}
          <div className="absolute bottom-6 left-6 z-10 flex items-center gap-4 text-xs text-white">
            <span>{String(activeIndex + 1).padStart(2, "0")}</span>

            <div className="h-px w-12 bg-white/60" />

            <span>{String(heroSlides.length).padStart(2, "0")}</span>
          </div>
        </div>

        {/* Hero Content */}
        <div className="flex flex-col items-start lg:pl-0">
          {/* Subtitle */}
          <div className="mb-8 flex items-center gap-4">
            <span className="h-px w-7 bg-[#b9a991]" />

            <p className="text-[10px] font-medium tracking-[0.25em] text-[#777066]">
              {activeSlide.subtitle}
            </p>
          </div>

          {/* Title */}
          <h1 className="max-w-[440px] font-serif text-5xl leading-[1.05] tracking-[-0.04em] sm:text-6xl lg:text-[60px]">
            {activeSlide.title}
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-[350px] text-sm leading-7 text-[#82796f]">
            {activeSlide.description}
          </p>

          {/* Buttons */}
          <div className="mt-7 flex flex-wrap items-center gap-6">
            <Link
              href={activeSlide.primaryButton.href}
              className="flex items-center gap-7 rounded-full bg-[#29231d] px-6 py-3.5 text-xs text-white transition-colors duration-300 hover:bg-[#514337]"
            >
              {activeSlide.primaryButton.text}
              <span className="text-lg">›</span>
            </Link>

            <Link
              href={activeSlide.secondaryButton.href}
              className="border-b border-[#8e8477] pb-1 text-xs text-[#51483e] transition-colors hover:text-black"
            >
              {activeSlide.secondaryButton.text}
            </Link>
          </div>

          {/* Slider Controls */}
          <div className="mt-12 flex items-center gap-5 text-xs text-[#81786e]">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              aria-label="Previous slide"
              className="transition-colors hover:text-black"
            >
              ‹
            </button>

            {heroSlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={activeIndex === index ? "true" : undefined}
                className={`transition-colors ${
                  activeIndex === index
                    ? "font-semibold text-[#29231d]"
                    : "text-[#aaa198] hover:text-[#29231d]"
                }`}
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}

            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              aria-label="Next slide"
              className="transition-colors hover:text-black"
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
