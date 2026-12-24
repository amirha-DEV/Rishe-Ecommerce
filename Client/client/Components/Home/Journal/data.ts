
export interface JournalArticle {
  id: number;
  category: string;
  readTime: number;
  title: string;
  image: string;
  href: string;
}

export const journalArticles: JournalArticle[] = [
  {
    id: 1,
    category: "CRAFT",
    readTime: 8,
    title: "In the workshop: a conversation with master carver Reza",
    image: "/images/categories/artisan-editions.png",
    href: "/journal/master-carver-reza",
  },
  {
    id: 2,
    category: "INTERIORS",
    readTime: 6,
    title: "How to live warmly with less",
    image: "/images/categories/furniture.png",
    href: "/journal/live-warmly",
  },
  {
    id: 3,
    category: "MATERIALS",
    readTime: 5,
    title: "Why walnut ages so beautifully",
    image: "/images/categories/home-objects.png",
    href: "/journal/walnut-wood",
  },
];
