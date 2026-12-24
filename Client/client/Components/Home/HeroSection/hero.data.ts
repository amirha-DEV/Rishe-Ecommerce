import { HeroSlide } from "@/types/hero.types";

export const heroSlides: HeroSlide[] = [
  {
    id: 1,
    subtitle: "NATURAL COLLECTIONS",
    title: "Beauty, found in honest materials.",
    description: "Sculptural forms inspired by landscape, ritual, and home.",
    image: "/images/hero/hero-1.png",
    badge: "100% Natural Materials",
    primaryButton: {
      text: "Explore the collection",
      href: "/products",
    },
    secondaryButton: {
      text: "Our craft story",
      href: "/our-story",
    },
  },
  {
    id: 2,
    subtitle: "HANDMADE COLLECTIONS",
    title: "Made by hand, inspired by nature.",
    description: "Unique wooden pieces crafted with care and attention.",
    image: "/images/hero/hero-2.png",
    badge: "Handcrafted",
    primaryButton: {
      text: "Explore handmade",
      href: "/categories",
    },
    secondaryButton: {
      text: "Our craft story",
      href: "/our-story",
    },
  },
  {
    id: 3,
    subtitle: "TIMELESS DESIGN",
    title: "Bring nature into your home.",
    description:
      "Thoughtful objects designed to become part of your everyday rituals.",
    image: "/images/hero/hero-3.png",
    badge: "Natural Wood",
    primaryButton: {
      text: "Discover products",
      href: "/products",
    },
    secondaryButton: {
      text: "Our story",
      href: "/our-story",
    },
  },
];
