"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  Search,
  Heart,
  ShoppingBag,
  UserRound,
  Sun,
  Languages,
  Menu,
  X,
} from "lucide-react";

const navLinks = [
  { title: "Home", href: "/" },
  { title: "Products", href: "/products" },
  { title: "Categories", href: "/categories" },
  { title: "Journal", href: "/journal" },
  { title: "Our story", href: "/our-story" },
];

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY < 50) {
        setIsVisible(true);
      } else if (currentScrollY > lastScrollY.current) {
        setIsVisible(false);
        setIsMobileMenuOpen(false);
      } else {
        setIsVisible(true);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full px-4 pt-3 transition-all duration-500 ease-in-out md:px-6 ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "-translate-y-full opacity-0 pointer-events-none"
      }`}
    >
      <nav className="relative mx-auto flex max-w-[1080px] items-center justify-between rounded-[20px] border border-white/60 bg-[#faf8f2]/90 px-5 py-3 shadow-[0_4px_25px_rgba(70,55,35,0.04)] backdrop-blur-xl md:px-7">
        {/* Logo */}
        <Link
          href="/"
          className="relative flex shrink-0 items-center"
          onClick={closeMobileMenu}
        >
          <Image
            src="/images/logo/logo.PNG"
            alt="RISHE"
            width={110}
            height={38}
            priority
            className="h-auto w-[95px] object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative py-2 text-[11px] font-medium text-[#514a40] transition-colors duration-300 hover:text-[#17130f] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#514a40] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.title}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-4 md:flex">
          {/* Search */}
          <Link
            href="/search"
            aria-label="Search"
            className="text-[#514a40] transition-colors hover:text-black"
          >
            <Search size={17} strokeWidth={1.6} />
          </Link>

          {/* Wishlist */}
          <Link
            href="/wishlist"
            aria-label="Wishlist"
            className="relative text-[#514a40] transition-colors hover:text-black"
          >
            <Heart size={19} strokeWidth={1.6} />
            <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#63745b] text-[8px] text-white">
              0
            </span>
          </Link>

          {/* Cart */}
          <Link
            href="/cart"
            aria-label="Shopping cart"
            className="relative text-[#514a40] transition-colors hover:text-black"
          >
            <ShoppingBag size={18} strokeWidth={1.6} />
            <span className="absolute -right-1.5 -top-1.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[#63745b] text-[8px] text-white">
              0
            </span>
          </Link>

          {/* Account */}
          <Link
            href="/profile"
            aria-label="My account"
            className="text-[#514a40] transition-colors hover:text-black"
          >
            <UserRound size={17} strokeWidth={1.6} />
          </Link>

          {/* Theme */}
          <button
            type="button"
            aria-label="Theme"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8e2d8] bg-[#f3f0e9] text-[#514a40] transition-colors hover:bg-[#e9e3d8]"
          >
            <Sun size={17} strokeWidth={1.6} />
          </button>

          {/* Language */}
          <Link
            href="/"
            aria-label="Change language"
            className="text-[#514a40] transition-colors hover:text-black"
          >
            <Languages size={16} strokeWidth={1.6} />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-4 md:hidden">
          <Link href="/search" aria-label="Search">
            <Search size={19} strokeWidth={1.6} />
          </Link>

          <Link href="/cart" aria-label="Shopping cart">
            <ShoppingBag size={19} strokeWidth={1.6} />
          </Link>

          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X size={21} strokeWidth={1.6} />
            ) : (
              <Menu size={21} strokeWidth={1.6} />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`absolute left-0 top-[calc(100%+10px)] w-full overflow-hidden rounded-[18px] border border-white/60 bg-[#faf8f2]/95 shadow-lg backdrop-blur-xl transition-all duration-300 md:hidden ${
            isMobileMenuOpen
              ? "visible translate-y-0 opacity-100"
              : "invisible -translate-y-2 opacity-0"
          }`}
        >
          <div className="flex flex-col px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMobileMenu}
                className="border-b border-[#e9e3d9] py-3 text-sm text-[#514a40] transition-colors hover:text-black last:border-0"
              >
                {link.title}
              </Link>
            ))}

            <div className="mt-4 flex items-center justify-around border-t border-[#e9e3d9] pt-4">
              <Link href="/wishlist" aria-label="Wishlist">
                <Heart size={19} strokeWidth={1.6} />
              </Link>

              <Link href="/profile" aria-label="Account">
                <UserRound size={19} strokeWidth={1.6} />
              </Link>

              <Link href="/" aria-label="Change language">
                <Languages size={19} strokeWidth={1.6} />
              </Link>

              <button type="button" aria-label="Theme">
                <Sun size={19} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
