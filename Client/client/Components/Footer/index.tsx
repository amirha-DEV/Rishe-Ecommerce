import Image from "next/image";
import Link from "next/link";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "Products", href: "/products" },
      { label: "Categories", href: "/categories" },
      { label: "Journal", href: "/journal" },
      { label: "Our story", href: "/our-story" },
    ],
  },
  {
    title: "Visit & help",
    links: [
      { label: "Contact", href: "/contact" },
      { label: "Shipping & returns", href: "/shipping-returns" },
      { label: "Care guide", href: "/care-guide" },
      { label: "My account", href: "/account" },
    ],
  },
];

const socialLinks = [
  { label: "IG", name: "Instagram", href: "#" },
  { label: "FB", name: "Facebook", href: "#" },
  { label: "IN", name: "LinkedIn", href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-[#faf7f1] px-5 pt-16 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1080px]">
        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 pb-14 sm:grid-cols-2 lg:grid-cols-[1.7fr_0.8fr_0.8fr_0.9fr] lg:gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2">
              <Image
                src="/images/logo/logo.png"
                alt="RISHE"
                width={34}
                height={34}
                className="h-[34px] w-[34px]"
              />

              <span className="text-[17px] font-semibold tracking-[3px] text-[#302720]">
                RISHE
              </span>
            </Link>

            <p className="mt-5 max-w-[260px] text-[11px] leading-[1.9] text-[#898174]">
              Contemporary objects, rooted in Iranian craft and made to stay.
            </p>

            {/* Social Media */}
            <div className="mt-6 flex items-center gap-2">
              {socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e8e1d7] text-[10px] font-medium tracking-wide text-[#514638] transition-all duration-300 hover:border-[#514638] hover:bg-[#514638] hover:text-[#f5f0e7]"
                >
                  {social.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {footerLinks.map((group) => (
            <div key={group.title}>
              <h3 className="mb-6 text-[10px] font-medium tracking-[1px] text-[#514638]">
                {group.title}
              </h3>

              <ul className="flex flex-col gap-4">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[11px] text-[#898174] transition-colors duration-300 hover:text-[#514638]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Studio */}
          <div>
            <h3 className="mb-6 text-[10px] font-medium tracking-[1px] text-[#514638]">
              Studio
            </h3>

            <div className="flex flex-col gap-4 text-[11px] leading-[1.8] text-[#898174]">
              <p>Jordan, Tehran</p>
              <p>Sat–Wed · 10:00–18:00</p>

              <a
                href="mailto:hello@rishe.studio"
                className="transition-colors hover:text-[#514638]"
              >
                hello@rishe.studio
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col gap-5 border-t border-[#e8e1d7] py-6 text-[9px] text-[#a1988c] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2025 RISHE Studio</p>

          <p className="sm:text-center">Made thoughtfully in Tehran</p>

          <div className="flex items-center gap-5">
            <Link
              href="/privacy"
              className="transition-colors hover:text-[#514638]"
            >
              PRIVACY
            </Link>

            <Link
              href="/terms"
              className="transition-colors hover:text-[#514638]"
            >
              TERMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
