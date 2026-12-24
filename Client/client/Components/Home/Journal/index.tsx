import Image from "next/image";
import Link from "next/link";
import { journalArticles } from "./data";

export default function Journal() {
  const [featuredArticle, ...otherArticles] = journalArticles;

  return (
    <section className="bg-[#f5f0e7] px-5 py-20 md:px-8 lg:px-10 lg:py-28">
      <div className="mx-auto max-w-[1080px]">
        {/* Section Header */}
        <div className="mb-10 flex items-end justify-between gap-5">
          <div className="flex items-start gap-4">
            <span className="mt-2 text-[9px] text-[#aa9275]">03</span>

            <h2 className="font-serif text-[38px] leading-none tracking-[-1.5px] text-[#29231d] sm:text-[46px]">
              From the journal
            </h2>
          </div>

          <Link
            href="/journal"
            className="mb-1 hidden border-b border-[#a99c8b] pb-2 text-[10px] text-[#514638] transition-colors hover:text-[#aa9275] sm:inline-flex"
          >
            View all stories <span className="ml-2">→</span>
          </Link>
        </div>

        {/* Articles */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-[1.15fr_1.25fr]">
          {/* Featured Article */}
          <Link
            href={featuredArticle.href}
            className="group relative block min-h-[430px] overflow-hidden rounded-[12px] sm:min-h-[480px]"
          >
            <Image
              src={featuredArticle.image}
              alt={featuredArticle.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />

            <div className="absolute bottom-3 left-3 right-3 rounded-[10px] bg-[#f5f0e7]/95 p-5 backdrop-blur-sm transition-transform duration-500 group-hover:-translate-y-1 sm:p-6">
              <p className="text-[8px] tracking-[1.5px] text-[#928575]">
                {featuredArticle.category} · {featuredArticle.readTime} MIN READ
              </p>

              <h3 className="mt-4 max-w-[420px] font-serif text-[22px] leading-[1.3] text-[#302720] sm:text-[25px]">
                {featuredArticle.title}
              </h3>

              <span className="mt-5 inline-block text-[10px] text-[#6f6254]">
                Read story →
              </span>
            </div>
          </Link>

          {/* Other Articles */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {otherArticles.map((article) => (
              <Link
                key={article.id}
                href={article.href}
                className="group block"
              >
                <div className="relative aspect-[1/1] overflow-hidden rounded-[12px]">
                  <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, 25vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <p className="mt-5 text-[8px] tracking-[1.5px] text-[#928575]">
                  {article.category} · {article.readTime} MIN
                </p>

                <h3 className="mt-3 font-serif text-[18px] leading-[1.4] text-[#302720] transition-colors group-hover:text-[#92775a]">
                  {article.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>

        {/* Mobile View All */}
        <div className="mt-8 sm:hidden">
          <Link
            href="/journal"
            className="inline-flex items-center gap-2 border-b border-[#a99c8b] pb-2 text-[11px] text-[#514638]"
          >
            View all stories →
          </Link>
        </div>
      </div>
    </section>
  );
}
