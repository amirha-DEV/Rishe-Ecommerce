import Image from "next/image";
import Link from "next/link";

import { feelingCategories } from "./data";

export default function ShopByFeeling() {
  return (
    <section className="bg-[#f5f0e7] px-5 pb-24 pt-16 md:px-8 lg:px-10">
      <div className="mx-auto max-w-[1080px]">
        {/* Section Header */}
        <div className="mb-9 flex flex-col justify-between gap-5 md:mb-10 md:flex-row md:items-end">
          <div className="flex items-start gap-4">
            <span className="mt-3 text-[10px] tracking-wider text-[#a69a85]">
              01
            </span>

            <h2 className="font-serif text-[38px] leading-none tracking-[-1.8px] text-[#29231d] sm:text-[44px] md:text-[48px]">
              Shop by feeling
            </h2>
          </div>

          <p className="max-w-[360px] text-[12px] leading-6 text-[#898174] md:pb-1 md:text-right">
            Considered objects for the rituals and rooms that make a home.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-[1.55fr_0.92fr_0.92fr] md:gap-3">
          {feelingCategories.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative h-[390px] overflow-hidden rounded-[12px] rounded-tr-[40px] bg-[#ded4c5] md:h-[390px] lg:h-[440px]"
            >
              {/* Image */}
              <div className="absolute inset-0">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 40vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              {/* Bottom Information Panel */}
              <div className="absolute bottom-3 left-3 right-3 flex min-h-[67px] items-center gap-3 rounded-[12px] border border-white/50 bg-[#f8f5ed]/95 px-4 py-3 shadow-sm backdrop-blur-md transition-all duration-300 group-hover:bg-white/95 md:bottom-3 md:left-3 md:right-3">
                <span className="self-start pt-1 text-[9px] text-[#9b907e]">
                  {String(category.id).padStart(2, "0")}
                </span>

                <div className="min-w-0 flex-1">
                  <h3 className="font-serif text-[16px] leading-tight text-[#332b23] md:text-[15px] lg:text-[17px]">
                    {category.title}
                  </h3>

                  <p className="mt-1 text-[9px] text-[#958b7e]">
                    {category.productCount} pieces
                  </p>
                </div>

                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#ded7ca] text-[18px] text-[#62594d] transition-all duration-300 group-hover:border-[#514638] group-hover:bg-[#514638] group-hover:text-white">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
