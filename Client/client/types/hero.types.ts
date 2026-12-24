export interface HeroSlide {
  id: number;
  subtitle: string;
  title: string;
  description: string;
  image: string;
  badge: string;
  primaryButton: {
    text: string;
    href: string;
  };
  secondaryButton: {
    text: string;
    href: string;
  };
}
